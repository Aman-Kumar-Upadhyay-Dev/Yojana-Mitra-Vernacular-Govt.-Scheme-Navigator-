import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  WELFARE_SCHEMES,
  matchSchemesForProfile,
  type CitizenProfile,
  type SchemeCategory,
  type SchemeLevel,
  type SupportedLanguage,
} from './src/data/schemes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, geminiConfigured: Boolean(getGeminiClient()) });
});

app.post('/api/schemes/match', (req, res) => {
  try {
    const body = req.body as {
      profile?: Partial<CitizenProfile>;
      category?: SchemeCategory | 'All';
      level?: SchemeLevel | 'All';
    };

    const profile: CitizenProfile = {
      name: typeof body.profile?.name === 'string' && body.profile.name.trim()
        ? body.profile.name.trim()
        : 'Citizen Profile',
      age: Number(body.profile?.age) || 30,
      occupation: typeof body.profile?.occupation === 'string' && body.profile.occupation.trim()
        ? body.profile.occupation.trim()
        : 'Farmer',
      annualIncome: Number(body.profile?.annualIncome) >= 0 ? Number(body.profile?.annualIncome) : 150000,
      district: typeof body.profile?.district === 'string' && body.profile.district.trim()
        ? body.profile.district.trim()
        : 'Pune',
      gender:
        body.profile?.gender === 'Female' || body.profile?.gender === 'Male' || body.profile?.gender === 'Other'
          ? body.profile.gender
          : 'Male',
      isSample: Boolean(body.profile?.isSample),
    };

    const matches = matchSchemesForProfile(profile, {
      category: body.category ?? 'All',
      level: body.level ?? 'All',
    });

    res.json({ profile, matches });
  } catch (err) {
    console.error('Scheme match error:', err);
    res.status(400).json({ error: 'Unable to process citizen profile.' });
  }
});

app.post('/api/assistant', async (req, res) => {
  const body = (req.body ?? {}) as {
    message?: string;
    language?: SupportedLanguage;
    profile?: Partial<CitizenProfile>;
  };

  const language: SupportedLanguage =
    body.language === 'Hindi'
      ? 'Hindi'
      : body.language === 'English'
        ? 'English'
        : 'Marathi';

  const ai = getGeminiClient();
  if (!ai) {
    const missingKeyMsg =
      language === 'Marathi'
        ? 'Gemini API की अद्याप कॉन्फिगर केलेली नाही. थेट AI उत्तरांसाठी Settings > Secrets मध्ये GEMINI_API_KEY जोडा.'
        : language === 'Hindi'
          ? 'Gemini API कुंजी अभी कॉन्फ़िगर नहीं है। लाइव AI उत्तरों के लिए Settings > Secrets में GEMINI_API_KEY जोड़ें।'
          : 'Gemini API key is not configured yet. Add GEMINI_API_KEY in Settings > Secrets to enable live AI responses.';
    res.status(503).json({
      error: missingKeyMsg,
    });
    return;
  }

  try {
    const message = (body.message ?? '').trim();
    if (!message) {
      const emptyMsg =
        language === 'Marathi'
          ? 'कृपया तुमचा प्रश्न टाइप करा किंवा बोला.'
          : language === 'Hindi'
            ? 'कृपया अपना प्रश्न लिखें या बोलें।'
            : 'Please enter or speak a question.';
      res.status(400).json({ error: emptyMsg });
      return;
    }

    const currentProfile = body.profile ?? {};

    const schemeSummaryList = WELFARE_SCHEMES.map(
      (s) =>
        `ID: ${s.id} | Name: ${s.name} | Level: ${s.level} | Category: ${s.category} | Benefit: ${s.benefit} | Rules: ${s.eligibilityExplanation}`
    ).join('\n');

    const languageGuidance =
      language === 'Marathi'
        ? 'मराठी Devanagari script'
        : language === 'Hindi'
          ? 'हिन्दी Devanagari script'
          : 'clear, everyday English';

    const systemInstruction = `You are Yojana Mitra, an empathetic, clear AI welfare scheme navigator for citizens in Maharashtra, India.
Respond primarily in ${language} (${languageGuidance}) using simple, everyday language a citizen can easily understand.
Also provide a short 1-sentence English summary for clarity.
Only reference verified schemes from the provided catalog below. Never invent scheme names or fake guarantees—remind citizens gently when needed that final approval rests with the government department.
If the user mentions their age, occupation (one of: Farmer, Student, Self-Employed, Job Seeker, Senior Citizen, Daily Wage), annualIncome (number in INR), district in Maharashtra, or gender (Female, Male, Other), extract those values.

Verified Scheme Catalog:
${schemeSummaryList}`;

    const prompt = `Current known citizen profile: ${JSON.stringify(currentProfile)}
Citizen message: "${message}"

Analyze the message, respond helpfully in ${language}, recommend matching scheme IDs from the catalog, extract any updated profile fields, and suggest one simple follow-up question in ${language}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: `Helpful, warm reply in ${languageGuidance}.`,
            },
            englishSummary: {
              type: Type.STRING,
              description: 'Concise 1-sentence English summary of the reply.',
            },
            recommendedSchemeIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Matching scheme IDs from the verified catalog.',
            },
            nextQuestion: {
              type: Type.STRING,
              description: `One simple follow-up question in ${language} to narrow down eligibility.`,
            },
            extractedAge: {
              type: Type.INTEGER,
              description: 'Citizen age if mentioned, otherwise 0.',
            },
            extractedAnnualIncome: {
              type: Type.INTEGER,
              description: 'Annual income in INR if mentioned, otherwise -1.',
            },
            extractedOccupation: {
              type: Type.STRING,
              description: 'Occupation if clearly identified (Farmer, Student, Self-Employed, Job Seeker, Senior Citizen, Daily Wage), else empty string.',
            },
            extractedDistrict: {
              type: Type.STRING,
              description: 'Maharashtra district if mentioned, else empty string.',
            },
          },
          required: ['reply', 'englishSummary', 'recommendedSchemeIds', 'nextQuestion'],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawText) as {
      reply: string;
      englishSummary: string;
      recommendedSchemeIds: string[];
      nextQuestion: string;
      extractedAge?: number;
      extractedAnnualIncome?: number;
      extractedOccupation?: string;
      extractedDistrict?: string;
    };

    const validIds = new Set(WELFARE_SCHEMES.map((s) => s.id));
    const recommendedSchemeIds = (parsed.recommendedSchemeIds ?? []).filter((id) =>
      validIds.has(id)
    );

    res.json({
      reply: parsed.reply,
      englishSummary: parsed.englishSummary,
      recommendedSchemeIds,
      nextQuestion: parsed.nextQuestion,
      extractedProfile: {
        age: parsed.extractedAge && parsed.extractedAge > 0 ? parsed.extractedAge : undefined,
        annualIncome:
          parsed.extractedAnnualIncome !== undefined && parsed.extractedAnnualIncome >= 0
            ? parsed.extractedAnnualIncome
            : undefined,
        occupation: parsed.extractedOccupation || undefined,
        district: parsed.extractedDistrict || undefined,
      },
    });
  } catch (err) {
    console.error('Gemini assistant error:', err);
    const failMsg =
      language === 'Marathi'
        ? 'सध्या Gemini AI मदतनीसाशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.'
        : language === 'Hindi'
          ? 'अभी Gemini AI सहायक से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।'
          : 'Unable to reach the Gemini AI assistant right now. Please try again.';
    res.status(500).json({
      error: failMsg,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Yojana Mitra server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
