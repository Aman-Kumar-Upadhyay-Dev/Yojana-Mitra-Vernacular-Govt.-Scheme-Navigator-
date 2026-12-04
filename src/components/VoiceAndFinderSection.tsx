import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ExternalLink,
  Loader2,
  Mic,
  MicOff,
  Send,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  OCCUPATION_OPTIONS,
  SCHEME_CATEGORIES,
  WELFARE_SCHEMES,
  evaluateAllSchemesForProfile,
  type CitizenProfile,
  type EligibilityStatus,
  type SchemeCategory,
  type SchemeLevel,
  type SupportedLanguage,
  type WelfareScheme,
} from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard3D } from './TiltCard3D';
import { VoiceCore3D, type VoiceState } from './VoiceCore3D';

interface VoiceAndFinderSectionProps {
  profile: CitizenProfile;
  onUpdateProfile: (profile: CitizenProfile) => void;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  selectedCategory: SchemeCategory | 'All';
  onChangeCategory: (category: SchemeCategory | 'All') => void;
  onViewScheme: (scheme: WelfareScheme) => void;
  onSelectForChecklist: (schemeId: string) => void;
  onJumpSection: (sectionId: 'ai-voice-assistant' | 'live-eligibility-matcher') => void;
  onBackHome: () => void;
}

interface ConversationMessage {
  id: string;
  sender: 'citizen' | 'assistant';
  text: string;
  englishNote?: string;
  isError?: boolean;
}

const SAMPLE_CONVERSATIONS: Record<SupportedLanguage, ConversationMessage[]> = {
  Marathi: [
    {
      id: 'm1',
      sender: 'citizen',
      text: 'मी पुणे जिल्ह्यातील ३८ वर्षांचा शेतकरी आहे. माझे वार्षिक उत्पन्न १.४ लाख रुपये आहे. माझ्यासाठी कोणत्या योजना आहेत?',
      englishNote:
        'I am a 38-year-old farmer from Pune district with ₹1.4 Lakh annual income. Which schemes fit me?',
    },
    {
      id: 'm2',
      sender: 'assistant',
      text: 'तुमच्या प्रोफाइलनुसार तुम्ही नमो शेतकरी महासन्मान निधी योजना (₹६,०००/वर्ष), PM-KISAN सन्मान निधी आणि महात्मा ज्योतिराव फुले जन आरोग्य योजनेसाठी पात्र आहात.',
      englishNote:
        'Based on your profile, you match Namo Shetkari Mahasanman Nidhi (₹6,000/yr), PM-KISAN, and Mahatma Jyotirao Phule Jan Arogya Yojana.',
    },
  ],
  Hindi: [
    {
      id: 'h1',
      sender: 'citizen',
      text: 'मैं नाशिक से २९ साल की स्व-रोजगार महिला हूँ और सालाना आय १.६५ लाख रुपये है। मेरे लिए कौन सी योजनाएँ उपलब्ध हैं?',
      englishNote:
        'I am a 29-year-old self-employed woman from Nashik with ₹1.65 Lakh annual income. What schemes are available?',
    },
    {
      id: 'h2',
      sender: 'assistant',
      text: 'आप मुख्यमंत्री माझी लाड़की बहिन योजना (₹१,५००/माह), PM विश्वकर्मा योजना और महात्मा ज्योतिराव फुले जन आरोग्य योजना के लिए पात्र हो सकती हैं।',
      englishNote:
        'You may qualify for Mukhyamantri Majhi Ladki Bahin (₹1,500/mo), PM Vishwakarma Yojana, and Jan Arogya health cover.',
    },
  ],
  English: [
    {
      id: 'e1',
      sender: 'citizen',
      text: 'I am a 24-year-old graduate job seeker from Nagpur with ₹1.8 Lakh annual family income. Which schemes can support me?',
    },
    {
      id: 'e2',
      sender: 'assistant',
      text: 'Based on your profile, you may qualify for the Mukhyamantri Yuva Karya Prashikshan Yojana (stipend up to ₹10,000/month) and Pradhan Mantri Kaushal Vikas Yojana (PMKVY).',
    },
  ],
};

function getSpeechLocale(lang: SupportedLanguage): string {
  if (lang === 'Marathi') return 'mr-IN';
  if (lang === 'Hindi') return 'hi-IN';
  return 'en-IN';
}

const STATE_STYLE_META: Record<
  VoiceState,
  { dotClass: string; textClass: string; borderClass: string }
> = {
  idle: {
    dotClass: 'bg-[#258A9A]',
    textClass: 'text-[#EAF3F2]',
    borderClass: 'border-[#258A9A]/50 bg-[#258A9A]/20',
  },
  listening: {
    dotClass: 'bg-[#38BDF8] animate-pulse',
    textClass: 'text-[#EAF3F2]',
    borderClass: 'border-[#38BDF8]/60 bg-[#258A9A]/30',
  },
  processing: {
    dotClass: 'bg-[#EBA64B] animate-pulse',
    textClass: 'text-[#EBA64B]',
    borderClass: 'border-[#EBA64B]/55 bg-[#EBA64B]/15',
  },
  speaking: {
    dotClass: 'bg-[#39A879] animate-pulse',
    textClass: 'text-[#39A879]',
    borderClass: 'border-[#39A879]/55 bg-[#39A879]/18',
  },
  error: {
    dotClass: 'bg-[#F08080]',
    textClass: 'text-[#FFD6D6]',
    borderClass: 'border-[#F08080]/55 bg-[#D95F6B]/20',
  },
};

const GatewayOfIndiaGraphic: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 280 120"
    fill="none"
    className="pointer-events-none mx-auto h-24 w-auto opacity-30 sm:h-28"
  >
    {/* Subtle Waterline */}
    <path
      d="M12 108 H268"
      stroke="#258A9A"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Left & Right Side Wings */}
    <rect
      x="34"
      y="62"
      width="46"
      height="46"
      rx="2"
      stroke="#EAF3F2"
      strokeWidth="1.5"
      fill="#164E68"
      fillOpacity="0.45"
    />
    <rect
      x="200"
      y="62"
      width="46"
      height="46"
      rx="2"
      stroke="#EAF3F2"
      strokeWidth="1.5"
      fill="#164E68"
      fillOpacity="0.45"
    />
    {/* Side Wing Arches */}
    <path
      d="M47 108 V84 A10 10 0 0 1 67 84 V108"
      stroke="#EBA64B"
      strokeWidth="1.5"
    />
    <path
      d="M213 108 V84 A10 10 0 0 1 233 84 V108"
      stroke="#EBA64B"
      strokeWidth="1.5"
    />
    {/* Left & Right Turrets + Finials */}
    <rect
      x="78"
      y="42"
      width="16"
      height="66"
      stroke="#EAF3F2"
      strokeWidth="1.5"
      fill="#164E68"
      fillOpacity="0.65"
    />
    <path d="M77 42 Q86 24 95 42 Z" fill="#EBA64B" fillOpacity="0.6" stroke="#EBA64B" strokeWidth="1.2" />
    <rect
      x="186"
      y="42"
      width="16"
      height="66"
      stroke="#EAF3F2"
      strokeWidth="1.5"
      fill="#164E68"
      fillOpacity="0.65"
    />
    <path d="M185 42 Q194 24 203 42 Z" fill="#EBA64B" fillOpacity="0.6" stroke="#EBA64B" strokeWidth="1.2" />
    {/* Central Triumphal Arch Structure */}
    <rect
      x="94"
      y="46"
      width="92"
      height="62"
      stroke="#EAF3F2"
      strokeWidth="1.75"
      fill="#164E68"
      fillOpacity="0.55"
    />
    {/* Central Dome */}
    <path
      d="M114 46 C114 20 166 20 166 46 Z"
      fill="#258A9A"
      fillOpacity="0.45"
      stroke="#EBA64B"
      strokeWidth="1.6"
    />
    <line x1="140" y1="14" x2="140" y2="26" stroke="#EBA64B" strokeWidth="1.8" strokeLinecap="round" />
    {/* Central Grand Arch */}
    <path
      d="M116 108 V72 A24 26 0 0 1 164 72 V108"
      stroke="#EBA64B"
      strokeWidth="2"
      fill="#102F46"
      fillOpacity="0.85"
    />
    {/* Decorative Cornice */}
    <path d="M90 54 H190" stroke="#EAF3F2" strokeWidth="1.2" strokeOpacity="0.7" />
  </svg>
);

const IndianTricolourGraphic: React.FC = () => (
  <span
    aria-hidden="true"
    className="inline-flex h-3 w-7 overflow-hidden rounded-[3px] border border-[#EAF3F2]/25 shadow-sm"
  >
    <span className="flex h-full w-full flex-col">
      <span className="h-1/3 w-full bg-[#EBA64B]" />
      <span className="flex h-1/3 w-full items-center justify-center bg-[#EAF3F2]">
        <span className="h-[3px] w-[3px] rounded-full bg-[#102F46]" />
      </span>
      <span className="h-1/3 w-full bg-[#39A879]" />
    </span>
  </span>
);

export const VoiceAndFinderSection: React.FC<VoiceAndFinderSectionProps> = ({
  profile,
  onUpdateProfile,
  language,
  onChangeLanguage,
  selectedCategory,
  onChangeCategory,
  onViewScheme,
  onSelectForChecklist,
  onJumpSection,
  onBackHome,
}) => {
  const {
    t,
    getSchemeText,
    getCategoryName,
    formatLevel,
    formatMatchStatus,
    formatOccupation,
    formatGender,
    formatDistrict,
  } = useLanguage();

  const [levelFilter, setLevelFilter] = useState<SchemeLevel | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<
    'All' | 'Matched' | EligibilityStatus
  >('All');
  const [hasCustomChat, setHasCustomChat] = useState(false);
  const [messages, setMessages] = useState<ConversationMessage[]>(
    SAMPLE_CONVERSATIONS[language]
  );
  const [inputText, setInputText] = useState('');
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [voiceDetail, setVoiceDetail] = useState<string>(
    t.navigator.readyDefaultDetail
  );
  const [speakReplies, setSpeakReplies] = useState<boolean>(true);
  const [ageInput, setAgeInput] = useState<string>(() =>
    profile.age > 0 ? String(profile.age) : ''
  );
  const [incomeInput, setIncomeInput] = useState<string>(() =>
    profile.annualIncome > 0 ? String(profile.annualIncome) : ''
  );

  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const syncedAgeRef = useRef<number>(profile.age);
  const syncedIncomeRef = useRef<number>(profile.annualIncome);
  const syncedSampleKeyRef = useRef<string>(
    profile.isSample ? profile.name : ''
  );

  useEffect(() => {
    const sampleKey = profile.isSample ? profile.name : '';
    const isSampleSwitched =
      Boolean(profile.isSample) && sampleKey !== syncedSampleKeyRef.current;

    if (isSampleSwitched || profile.age !== syncedAgeRef.current) {
      syncedAgeRef.current = profile.age;
      setAgeInput(profile.age > 0 ? String(profile.age) : '');
    }
    if (isSampleSwitched || profile.annualIncome !== syncedIncomeRef.current) {
      syncedIncomeRef.current = profile.annualIncome;
      setIncomeInput(
        profile.annualIncome > 0 ? String(profile.annualIncome) : ''
      );
    }
    syncedSampleKeyRef.current = sampleKey;
  }, [profile.age, profile.annualIncome, profile.name, profile.isSample]);

  const handleAgeInputChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    setAgeInput(cleaned);
    if (cleaned === '') return;
    const parsed = Math.min(110, Number(cleaned));
    syncedAgeRef.current = parsed;
    syncedSampleKeyRef.current = '';
    onUpdateProfile({
      ...profile,
      isSample: false,
      age: parsed,
    });
  };

  const handleIncomeInputChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    setIncomeInput(cleaned);
    if (cleaned === '') return;
    const parsed = Number(cleaned);
    syncedIncomeRef.current = parsed;
    syncedSampleKeyRef.current = '';
    onUpdateProfile({
      ...profile,
      isSample: false,
      annualIncome: parsed,
    });
  };

  useEffect(() => {
    if (!hasCustomChat) {
      setMessages(SAMPLE_CONVERSATIONS[language]);
    }
    if (voiceState === 'idle') {
      setVoiceDetail(t.navigator.readyDefaultDetail);
    }
  }, [language, hasCustomChat, voiceState, t.navigator.readyDefaultDetail]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const evaluatedSchemes = useMemo(
    () =>
      evaluateAllSchemesForProfile(profile, {
        category: selectedCategory,
        level: levelFilter,
      }),
    [profile, selectedCategory, levelFilter]
  );

  const statusCounts = useMemo(() => {
    let eligible = 0;
    let possibly = 0;
    let notEligible = 0;
    for (const item of evaluatedSchemes) {
      if (item.status === 'Eligible') eligible += 1;
      else if (item.status === 'Possibly Eligible') possibly += 1;
      else notEligible += 1;
    }
    return {
      all: evaluatedSchemes.length,
      matched: eligible + possibly,
      eligible,
      possibly,
      notEligible,
    };
  }, [evaluatedSchemes]);

  const displayedSchemes = useMemo(() => {
    if (statusFilter === 'All') return evaluatedSchemes;
    if (statusFilter === 'Matched') {
      return evaluatedSchemes.filter((item) => item.status !== 'Not Eligible');
    }
    return evaluatedSchemes.filter((item) => item.status === statusFilter);
  }, [evaluatedSchemes, statusFilter]);

  const stopSpeechPlayback = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (voiceState === 'speaking') {
      setVoiceState('idle');
      setVoiceDetail(t.navigator.readyDefaultDetail);
    }
  };

  const speakResponse = (text: string, lang: SupportedLanguage) => {
    if (
      !speakReplies ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !text.trim()
    ) {
      setVoiceState('idle');
      setVoiceDetail(t.navigator.readyDefaultDetail);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = getSpeechLocale(lang);
      utterance.onstart = () => {
        setVoiceState('speaking');
        setVoiceDetail(t.navigator.speakingDetail);
      };
      utterance.onend = () => {
        setVoiceState('idle');
        setVoiceDetail(t.navigator.readyDefaultDetail);
      };
      utterance.onerror = () => {
        setVoiceState('idle');
        setVoiceDetail(t.navigator.readyDefaultDetail);
      };
      setVoiceState('speaking');
      setVoiceDetail(t.navigator.speakingDetail);
      window.speechSynthesis.speak(utterance);
    } catch {
      setVoiceState('idle');
      setVoiceDetail(t.navigator.readyDefaultDetail);
    }
  };

  const handleLanguageChange = (nextLang: SupportedLanguage) => {
    stopSpeechPlayback();
    setHasCustomChat(false);
    onChangeLanguage(nextLang);
    setMessages(SAMPLE_CONVERSATIONS[nextLang]);
    setVoiceState('idle');
  };

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    stopSpeechPlayback();
    setHasCustomChat(true);

    const userMsg: ConversationMessage = {
      id: `u-${Date.now()}`,
      sender: 'citizen',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setVoiceState('processing');
    setVoiceDetail(t.navigator.geminiAnalyzingDetail);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          profile,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        englishSummary?: string;
        nextQuestion?: string;
        recommendedSchemeIds?: string[];
        extractedProfile?: Partial<CitizenProfile>;
        error?: string;
      };

      if (!response.ok) {
        const errorText = data.error ?? t.navigator.geminiConnectError;
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'assistant',
            text: errorText,
            isError: true,
          },
        ]);
        setVoiceState('error');
        setVoiceDetail(errorText);
        return;
      }

      if (data.extractedProfile) {
        onUpdateProfile({
          ...profile,
          isSample: false,
          age: data.extractedProfile.age ?? profile.age,
          annualIncome: data.extractedProfile.annualIncome ?? profile.annualIncome,
          occupation: data.extractedProfile.occupation ?? profile.occupation,
          district: data.extractedProfile.district ?? profile.district,
        });
      }

      const combinedReply = data.nextQuestion
        ? `${data.reply ?? ''} ${data.nextQuestion}`
        : data.reply ?? '';

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          text: combinedReply.trim(),
          englishNote: data.englishSummary,
        },
      ]);

      if (data.recommendedSchemeIds && data.recommendedSchemeIds.length > 0) {
        onSelectForChecklist(data.recommendedSchemeIds[0]);
      }

      speakResponse(combinedReply.trim(), language);
    } catch {
      const netErr = t.navigator.networkError;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: netErr,
          isError: true,
        },
      ]);
      setVoiceState('error');
      setVoiceDetail(netErr);
    }
  };

  const handleMicToggle = () => {
    if (voiceState === 'processing') return;

    if (voiceState === 'speaking') {
      stopSpeechPlayback();
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: (e: { error?: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: (e: { error?: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceState('error');
      setVoiceDetail(t.navigator.speechUnavailableError);
      return;
    }

    if (voiceState === 'listening' && recognitionRef.current) {
      recognitionRef.current.stop();
      setVoiceState('idle');
      setVoiceDetail(t.navigator.micStoppedDetail);
      return;
    }

    try {
      let receivedTranscript = false;
      const recognition = new SpeechRec();
      recognition.lang = getSpeechLocale(language);
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? '';
        if (transcript.trim()) {
          receivedTranscript = true;
          void handleSend(transcript);
        }
      };

      recognition.onerror = (event) => {
        setVoiceState('error');
        setVoiceDetail(
          event?.error === 'not-allowed'
            ? t.navigator.micDeniedError
            : t.navigator.voiceCaptureError
        );
      };

      recognition.onend = () => {
        if (!receivedTranscript) {
          setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
        }
      };

      recognitionRef.current = recognition;
      setVoiceState('listening');
      setVoiceDetail(t.navigator.listeningDetail);
      recognition.start();
    } catch {
      setVoiceState('error');
      setVoiceDetail(t.navigator.micStartError);
    }
  };

  const statusMeta = STATE_STYLE_META[voiceState];
  const statusLabel = t.navigator.statusBadges[voiceState];
  const isListening = voiceState === 'listening';
  const isProcessing = voiceState === 'processing';
  const isSpeaking = voiceState === 'speaking';
  const isError = voiceState === 'error';

  const resetFiltersLabel = t.navigator.resetFiltersTemplate.replace(
    '{count}',
    String(WELFARE_SCHEMES.length)
  );

  return (
    <div className="bg-peacock-navy relative w-full overflow-hidden text-[#EAF3F2]">
      {/* Page Top Bar: Back to Home + Quick Section Navigation */}
      <div className="relative border-b border-[#EAF3F2]/12 bg-[#164E68]/55">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#EAF3F2]/20 bg-[#164E68] px-4 py-1.5 text-[12.5px] font-semibold text-[#EAF3F2] shadow-sm transition-colors hover:border-[#EBA64B] hover:text-[#EBA64B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.navigator.backToHome}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onJumpSection('ai-voice-assistant')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#258A9A] px-3.5 py-1.5 text-[12px] font-semibold text-[#EAF3F2] shadow-sm transition-colors hover:bg-[#2C9DAE]"
            >
              <Mic className="h-3.5 w-3.5 text-[#EBA64B]" />
              <span>{t.navigator.navStep1}</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpSection('live-eligibility-matcher')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EAF3F2]/20 bg-[#164E68] px-3.5 py-1.5 text-[12px] font-semibold text-[#EAF3F2] transition-colors hover:border-[#EBA64B] hover:text-[#EBA64B]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#EBA64B]" />
              <span>{t.navigator.navStep2}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================
          SECTION 1: FIND MY SCHEME — AI VOICE ASSISTANT (FIRST)
          ============================================================ */}
      <section
        id="ai-voice-assistant"
        className="relative mx-auto max-w-[1240px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8"
      >
        {/* Gateway of India & Tricolour Header Visual */}
        <div className="relative mx-auto max-w-[820px] text-center">
          <div className="mb-1 flex justify-center">
            <GatewayOfIndiaGraphic />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#EBA64B]/30 bg-[#164E68]/90 px-4 py-1 text-[12.5px] font-bold tracking-wide text-[#EBA64B] shadow-sm">
            <IndianTricolourGraphic />
            <Sparkles className="h-3.5 w-3.5 text-[#EBA64B]" />
            <span>{t.navigator.heroBadge}</span>
          </span>

          <h1 className="mt-3 text-[34px] leading-[1.14] font-extrabold tracking-tight text-[#EAF3F2] sm:text-[46px]">
            {t.navigator.heroTitleStart}
            <span className="text-[#EBA64B]">{t.navigator.heroTitleAccent}</span>
          </h1>
          <p className="mx-auto mt-3.5 max-w-[680px] text-[15.5px] leading-relaxed text-[#EAF3F2]/80 sm:text-[17px]">
            {t.navigator.heroSubtitle}
          </p>
        </div>

        {/* Full-Width Section 1 Interactive AI Voice Core + Conversation */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Left: 3D Voice Core & Language Controls */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#EAF3F2]/16 bg-[#164E68] p-6 shadow-[0_20px_50px_rgba(7,24,38,0.34)] lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-[14px] font-bold text-[#EAF3F2]">
                  <Volume2 className="h-4 w-4 text-[#EBA64B]" />
                  <span>{t.navigator.voiceCoreTitle}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) stopSpeechPlayback();
                      setSpeakReplies((prev) => !prev);
                    }}
                    title={
                      speakReplies
                        ? t.navigator.muteOutputTitle
                        : t.navigator.enableOutputTitle
                    }
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#EAF3F2]/20 bg-[#102F46] text-[#EAF3F2]/85 transition-colors hover:border-[#EBA64B]"
                    aria-label={
                      speakReplies
                        ? t.navigator.muteOutputTitle
                        : t.navigator.enableOutputTitle
                    }
                  >
                    {speakReplies ? (
                      <Volume2 className="h-3.5 w-3.5 text-[#39A879]" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5 text-[#EAF3F2]/50" />
                    )}
                  </button>

                  {/* Marathi, Hindi, and English Language Selector */}
                  <div className="inline-flex items-center rounded-full border border-[#EAF3F2]/18 bg-[#102F46] p-1">
                    {(['Marathi', 'Hindi', 'English'] as SupportedLanguage[]).map(
                      (lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => handleLanguageChange(lang)}
                          aria-pressed={language === lang}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-all ${
                            language === lang
                              ? 'bg-[#258A9A] text-[#EAF3F2] shadow-sm'
                              : 'text-[#EAF3F2]/75 hover:text-[#EBA64B]'
                          }`}
                        >
                          {lang === 'Marathi'
                            ? 'मराठी'
                            : lang === 'Hindi'
                              ? 'हिन्दी'
                              : 'English'}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Real Three.js 5-State Glowing Blue Microphone & Colourful Sound Waves */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-[#EAF3F2]/15 bg-[#102F46]">
                <VoiceCore3D
                  voiceState={voiceState}
                  onToggleMic={handleMicToggle}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAF3F2]/12 px-4 py-3">
                  <button
                    type="button"
                    onClick={handleMicToggle}
                    disabled={isProcessing}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4.5 py-2 text-[12.5px] font-semibold transition-all disabled:cursor-wait disabled:opacity-70 ${
                      isListening
                        ? 'bg-[#38BDF8] text-[#102F46]'
                        : isSpeaking
                          ? 'bg-[#39A879] text-white'
                          : isError
                            ? 'bg-[#D95F6B] text-white'
                            : 'bg-[#EBA64B] text-[#102F46] shadow-sm hover:bg-[#F1B462]'
                    }`}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="h-3.5 w-3.5" />
                        <span>{t.navigator.stopListeningLabel}</span>
                      </>
                    ) : isProcessing ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>{t.navigator.processingLabel}</span>
                      </>
                    ) : isSpeaking ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>{t.navigator.stopSpeakingLabel}</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5" />
                        <span>{t.navigator.speakButtonLabel}</span>
                      </>
                    )}
                  </button>

                  {/* Actual Interface State Pill */}
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${statusMeta.borderClass} ${statusMeta.textClass}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                    />
                    <span>{statusLabel}</span>
                  </div>
                </div>

                <div className="border-t border-[#EAF3F2]/10 bg-[#0D273B] px-4 py-2 text-[12px] text-[#EAF3F2]/75">
                  {isError ? (
                    <span className="inline-flex items-center gap-1.5 text-[#FFD6D6]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{voiceDetail}</span>
                    </span>
                  ) : (
                    <span>{voiceDetail}</span>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-relaxed text-[#EAF3F2]/70">
              {t.navigator.activeLanguagesPrefix}{' '}
              <span className="font-semibold text-[#EBA64B]">
                {t.navigator.activeLanguageList}
              </span>
            </p>
          </div>

          {/* Right: Live Conversation Interface + Text Input */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#EAF3F2]/16 bg-[#164E68] p-6 shadow-[0_20px_50px_rgba(7,24,38,0.34)] lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF3F2]/14 pb-4">
                <div>
                  <h2 className="text-[19px] font-bold text-[#EAF3F2]">
                    {t.navigator.convTitle}
                  </h2>
                  <p className="text-[12.5px] text-[#EAF3F2]/75">
                    {t.navigator.convSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpSection('live-eligibility-matcher')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EBA64B]/40 bg-[#102F46] px-3.5 py-1.5 text-[12px] font-semibold text-[#EBA64B] transition-colors hover:bg-[#EBA64B] hover:text-[#102F46]"
                >
                  <span>
                    {t.navigator.jumpToMatcher} ({statusCounts.matched})
                  </span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Conversation Bubbles */}
              <div className="mt-4 max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-4 text-[13.5px] leading-relaxed ${
                      msg.sender === 'citizen'
                        ? 'ml-6 border border-[#258A9A]/60 bg-[#258A9A]/25 text-[#EAF3F2] sm:ml-12'
                        : msg.isError
                          ? 'mr-6 border border-[#F08080]/50 bg-[#D95F6B]/20 text-[#FFD6D6] sm:mr-12'
                          : 'mr-6 border border-[#EAF3F2]/14 bg-[#102F46]/90 text-[#EAF3F2] sm:mr-12'
                    }`}
                  >
                    <div
                      className={`mb-1 text-[11px] font-semibold ${
                        msg.isError
                          ? 'text-[#FFD6D6]'
                          : msg.sender === 'citizen'
                            ? 'text-[#EBA64B]'
                            : 'text-[#39A879]'
                      }`}
                    >
                      {msg.sender === 'citizen'
                        ? t.navigator.citizenLabel
                        : t.navigator.assistantLabel}
                    </div>
                    <p className="font-medium">{msg.text}</p>
                    {msg.englishNote && language !== 'English' && (
                      <p className="mt-2 border-t border-[#EAF3F2]/12 pt-2 text-[12px] text-[#EAF3F2]/75">
                        {msg.englishNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Typed Input Fallback */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend(inputText);
              }}
              className="mt-5 flex items-center gap-2.5 border-t border-[#EAF3F2]/14 pt-4"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.navigator.inputPlaceholder}
                className="min-w-0 flex-1 rounded-full border border-[#EAF3F2]/20 bg-[#102F46] px-4 py-3 text-[13.5px] text-[#EAF3F2] placeholder:text-[#EAF3F2]/50 outline-none focus:border-[#EBA64B]"
              />
              <button
                type="submit"
                disabled={isProcessing || !inputText.trim()}
                aria-label={t.navigator.sendAria}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#258A9A] text-[#EAF3F2] shadow-md transition-colors hover:bg-[#2DA1B3] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Subtle Divider Between Section 1 & Section 2 */}
      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-[1240px] bg-gradient-to-r from-transparent via-[#EBA64B]/40 to-transparent"
      />

      {/* ============================================================
          SECTION 2: LIVE ELIGIBILITY MATCHER (DIRECTLY BELOW)
          ============================================================ */}
      <section
        id="live-eligibility-matcher"
        className="relative mx-auto max-w-[1240px] px-4 pt-14 pb-20 sm:px-6 sm:pt-18 sm:pb-24 lg:px-8"
      >
        <div className="rounded-[30px] border border-[#EAF3F2]/16 bg-[#164E68] p-6 shadow-[0_22px_54px_rgba(7,24,38,0.34)] sm:p-8">
          {/* Header & Level Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAF3F2]/14 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-[12.5px] font-bold tracking-wide text-[#EBA64B]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{t.navigator.matcherEyebrow}</span>
              </div>
              <h2 className="mt-1 text-[24px] font-extrabold tracking-tight text-[#EAF3F2] sm:text-[30px]">
                {t.navigator.matcherHeading}
              </h2>
              <p className="mt-1 text-[13.5px] text-[#EAF3F2]/75">
                {t.navigator.matcherSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full border border-[#EAF3F2]/18 bg-[#102F46] p-1">
                {(['All', 'Maharashtra', 'Central'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      levelFilter === lvl
                        ? 'bg-[#258A9A] text-[#EAF3F2]'
                        : 'text-[#EAF3F2]/75 hover:text-[#EBA64B]'
                    }`}
                  >
                    {formatLevel(lvl)}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onJumpSection('ai-voice-assistant')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EAF3F2]/20 bg-[#102F46] px-3.5 py-1.5 text-[12px] font-semibold text-[#EAF3F2] transition-colors hover:border-[#EBA64B] hover:text-[#EBA64B]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>{t.navigator.voiceAssistantBtn}</span>
              </button>
            </div>
          </div>

          {/* 5 Quick Inputs */}
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-5">
            <label className="text-[12px] font-semibold text-[#EAF3F2]/85">
              {t.navigator.ageLabel}
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={ageInput}
                onChange={(e) => handleAgeInputChange(e.target.value)}
                placeholder="Enter age"
                className="mt-1.5 w-full rounded-xl border border-[#EAF3F2]/20 bg-[#102F46] px-3 py-2.5 text-[13.5px] font-semibold text-[#EAF3F2] tabular-nums outline-none focus:border-[#EBA64B]"
              />
            </label>

            <label className="text-[12px] font-semibold text-[#EAF3F2]/85">
              {t.navigator.occupationLabel}
              <select
                value={profile.occupation}
                onChange={(e) =>
                  onUpdateProfile({
                    ...profile,
                    isSample: false,
                    occupation: e.target.value,
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#EAF3F2]/20 bg-[#102F46] px-2.5 py-2.5 text-[13.5px] font-semibold text-[#EAF3F2] outline-none focus:border-[#EBA64B]"
              >
                {OCCUPATION_OPTIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {formatOccupation(occ)}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-[12px] font-semibold text-[#EAF3F2]/85">
              {t.navigator.incomeLabel}
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={incomeInput}
                onChange={(e) => handleIncomeInputChange(e.target.value)}
                placeholder="Enter income"
                className="mt-1.5 w-full rounded-xl border border-[#EAF3F2]/20 bg-[#102F46] px-3 py-2.5 text-[13.5px] font-semibold text-[#EAF3F2] tabular-nums outline-none focus:border-[#EBA64B]"
              />
            </label>

            <label className="text-[12px] font-semibold text-[#EAF3F2]/85">
              {t.navigator.districtLabel}
              <select
                value={profile.district}
                onChange={(e) =>
                  onUpdateProfile({
                    ...profile,
                    isSample: false,
                    district: e.target.value,
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#EAF3F2]/20 bg-[#102F46] px-2.5 py-2.5 text-[13.5px] font-semibold text-[#EAF3F2] outline-none focus:border-[#EBA64B]"
              >
                {MAHARASHTRA_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {formatDistrict(dist)}
                  </option>
                ))}
              </select>
            </label>

            <label className="col-span-2 text-[12px] font-semibold text-[#EAF3F2]/85 sm:col-span-1">
              {t.navigator.genderLabel}
              <select
                value={profile.gender}
                onChange={(e) =>
                  onUpdateProfile({
                    ...profile,
                    isSample: false,
                    gender: e.target.value as CitizenProfile['gender'],
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#EAF3F2]/20 bg-[#102F46] px-2.5 py-2.5 text-[13.5px] font-semibold text-[#EAF3F2] outline-none focus:border-[#EBA64B]"
              >
                <option value="Male">{formatGender('Male')}</option>
                <option value="Female">{formatGender('Female')}</option>
                <option value="Other">{formatGender('Other')}</option>
              </select>
            </label>
          </div>

          {/* Category Filter Strip */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => onChangeCategory('All')}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-[#258A9A] text-[#EAF3F2]'
                  : 'bg-[#102F46] text-[#EAF3F2]/80 hover:text-[#EBA64B]'
              }`}
            >
              {t.navigator.allCategories} ({WELFARE_SCHEMES.length})
            </button>
            {SCHEME_CATEGORIES.map((cat) => {
              const catCount = WELFARE_SCHEMES.filter(
                (s) =>
                  s.category === cat.name &&
                  (levelFilter === 'All' || s.level === levelFilter)
              ).length;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => onChangeCategory(cat.name)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    selectedCategory === cat.name
                      ? 'bg-[#258A9A] text-[#EAF3F2]'
                      : 'bg-[#102F46] text-[#EAF3F2]/80 hover:text-[#EBA64B]'
                  }`}
                >
                  {getCategoryName(cat.name)} ({catCount})
                </button>
              );
            })}
          </div>

          {/* Eligibility Status Filter & Informational Disclaimer Bar */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#EAF3F2]/12 pb-3.5">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  {
                    id: 'All' as const,
                    label: `${formatLevel('All')} (${statusCounts.all})`,
                    activeClass: 'bg-[#258A9A] text-[#EAF3F2]',
                  },
                  {
                    id: 'Eligible' as const,
                    label: `${formatMatchStatus('Eligible')} (${statusCounts.eligible})`,
                    activeClass: 'bg-[#217A5A] text-[#EAF3F2]',
                  },
                  {
                    id: 'Possibly Eligible' as const,
                    label: `${formatMatchStatus('Possibly Eligible')} (${statusCounts.possibly})`,
                    activeClass: 'bg-[#B9781E] text-[#EAF3F2]',
                  },
                  {
                    id: 'Not Eligible' as const,
                    label: `${formatMatchStatus('Not Eligible')} (${statusCounts.notEligible})`,
                    activeClass: 'bg-[#7A3548] text-[#EAF3F2]',
                  },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setStatusFilter(pill.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                    statusFilter === pill.id
                      ? pill.activeClass
                      : 'border border-[#EAF3F2]/16 bg-[#102F46]/80 text-[#EAF3F2]/78 hover:border-[#EBA64B]/50 hover:text-[#EAF3F2]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
            <span className="text-[11.5px] text-[#EAF3F2]/65">
              Informational eligibility guide only — final approval rests with the official department.
            </span>
          </div>

          {/* Evaluated Schemes with Refined Peacock Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {displayedSchemes.length > 0 ? (
              displayedSchemes.map(({ scheme, status, reason }) => {
                const sText = getSchemeText(scheme);
                const isNotEligible = status === 'Not Eligible';
                return (
                  <TiltCard3D
                    key={scheme.id}
                    dark
                    maxTilt={2.5}
                    glowColor="rgba(37, 138, 154, 0.22)"
                    className={`rounded-2xl border p-5 shadow-md transition-colors ${
                      isNotEligible
                        ? 'border-[#EAF3F2]/10 bg-[#102F46]/65 hover:border-[#EAF3F2]/28'
                        : 'border-[#EAF3F2]/16 bg-[#102F46] hover:border-[#EBA64B]/55'
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-semibold">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              status === 'Eligible'
                                ? 'bg-[#39A879]/18 text-[#5CE0A8]'
                                : status === 'Possibly Eligible'
                                  ? 'bg-[#EBA64B]/18 text-[#F5C06B]'
                                  : 'bg-[#F48C9B]/16 text-[#F7A3B0]'
                            }`}
                          >
                            {formatMatchStatus(status)}
                          </span>
                          <span aria-hidden="true" className="text-[#EAF3F2]/30">
                            ·
                          </span>
                          <span className="text-[#EBA64B]">
                            {formatLevel(scheme.level)}
                          </span>
                          <span aria-hidden="true" className="text-[#EAF3F2]/30">
                            ·
                          </span>
                          <span className="text-[#EAF3F2]/75">
                            {getCategoryName(scheme.category)}
                          </span>
                        </div>
                        <h3 className="mt-2 text-[16px] font-bold text-[#EAF3F2]">
                          {sText.displayName}
                        </h3>
                        <p className="mt-1 text-[13.5px] font-semibold text-[#39A879]">
                          {sText.benefit}
                        </p>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#EAF3F2]/75">
                          {status === 'Eligible' ? sText.eligibilityExplanation : reason}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                        <button
                          type="button"
                          onClick={() => onViewScheme(scheme)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#258A9A] px-4 py-2 text-[12.5px] font-semibold text-[#EAF3F2] shadow-sm transition-colors hover:bg-[#2DA1B3]"
                        >
                          <span>{t.navigator.viewDetails}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <div className="flex items-center gap-3 text-[12px]">
                          <button
                            type="button"
                            onClick={() => onSelectForChecklist(scheme.id)}
                            className="cursor-pointer font-semibold text-[#EBA64B] hover:underline"
                          >
                            {t.navigator.checkDocuments}
                          </button>
                          <a
                            href={scheme.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#EAF3F2]/70 hover:text-[#EAF3F2]"
                          >
                            <span>{t.navigator.sourceLabel}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-[#EAF3F2]/16 bg-[#102F46] p-8 text-center">
                <p className="text-[14.5px] font-semibold text-[#EAF3F2]">
                  {t.navigator.emptyTitle}
                </p>
                <p className="mt-1 text-[13px] text-[#EAF3F2]/70">
                  {t.navigator.emptySubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onChangeCategory('All');
                    setLevelFilter('All');
                    setStatusFilter('All');
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-[#258A9A] px-5 py-2 text-[12.5px] font-semibold text-[#EAF3F2] transition-colors hover:bg-[#2DA1B3]"
                >
                  {resetFiltersLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
