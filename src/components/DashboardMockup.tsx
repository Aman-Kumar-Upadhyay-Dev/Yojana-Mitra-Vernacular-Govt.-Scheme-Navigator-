import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FileText,
  MapPin,
  Mic,
  MicOff,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  WELFARE_SCHEMES,
  matchSchemesForProfile,
  type CitizenProfile,
  type DocumentStatus,
  type SupportedLanguage,
  type WelfareScheme,
} from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import type { SidebarTabId } from '../i18n/translations';
import { DashboardViz3D } from './DashboardViz3D';
import { TiltCard3D } from './TiltCard3D';

interface DashboardMockupProps {
  activeTab: SidebarTabId;
  onChangeActiveTab: (tab: SidebarTabId) => void;
  profile: CitizenProfile;
  onUpdateProfile: (profile: CitizenProfile) => void;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  documentStatuses: Record<string, DocumentStatus>;
  onToggleDocument: (docId: string) => void;
  savedSchemeIds: string[];
  onToggleSaveScheme: (schemeId: string) => void;
  onViewScheme: (scheme: WelfareScheme) => void;
  onJumpToNavigator: () => void;
}

export const DashboardMockup: React.FC<DashboardMockupProps> = ({
  activeTab,
  onChangeActiveTab,
  profile,
  onUpdateProfile,
  language,
  onChangeLanguage,
  documentStatuses,
  onToggleDocument,
  savedSchemeIds,
  onToggleSaveScheme,
  onViewScheme,
  onJumpToNavigator,
}) => {
  const {
    t,
    getSchemeText,
    getDocText,
    getCategoryName,
    formatLevel,
    formatMatchStatus,
    formatDocStatus,
    formatOccupation,
    formatDistrict,
  } = useLanguage();

  const [voiceInput, setVoiceInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [hasCustomReply, setHasCustomReply] = useState(false);
  const [stageTilt, setStageTilt] = useState({ rx: 2.0, ry: 0 });
  const [assistantReply, setAssistantReply] = useState<{
    text: string;
    englishSummary?: string;
    isError?: boolean;
  }>({
    text: t.dashboard.initialGreeting,
    englishSummary: t.dashboard.initialEnglishSummary,
  });

  useEffect(() => {
    if (!hasCustomReply) {
      setAssistantReply({
        text: t.dashboard.initialGreeting,
        englishSummary: t.dashboard.initialEnglishSummary,
      });
    }
  }, [language, hasCustomReply, t.dashboard.initialGreeting, t.dashboard.initialEnglishSummary]);

  const recognitionRef = useRef<unknown>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [ageInput, setAgeInput] = useState<string>(() =>
    profile.age > 0 ? String(profile.age) : ''
  );
  const [incomeInput, setIncomeInput] = useState<string>(() =>
    profile.annualIncome > 0 ? String(profile.annualIncome) : ''
  );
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

  const matched = useMemo(() => matchSchemesForProfile(profile), [profile]);
  const primaryDocs = useMemo(() => {
    const firstScheme = matched[0]?.scheme ?? WELFARE_SCHEMES[0];
    return firstScheme.documents;
  }, [matched]);

  const readyDocsCount = useMemo(
    () =>
      primaryDocs.filter(
        (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Available'
      ).length,
    [primaryDocs, documentStatuses]
  );

  const docsRatio = primaryDocs.length ? readyDocsCount / primaryDocs.length : 0;

  const profileCompletion = useMemo(() => {
    let filled = 0;
    if (profile.age > 0) filled += 1;
    if (profile.occupation) filled += 1;
    if (profile.annualIncome >= 0) filled += 1;
    if (profile.district) filled += 1;
    if (profile.gender) filled += 1;
    return Math.round((filled / 5) * 100);
  }, [profile]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({
      rx: Number((1.4 - py * 2.2).toFixed(2)),
      ry: Number((px * 2.6).toFixed(2)),
    });
  };

  const handleStageLeave = () => {
    setStageTilt({ rx: 2.0, ry: 0 });
  };

  const handleLanguageSwitch = (nextLang: SupportedLanguage) => {
    setHasCustomReply(false);
    onChangeLanguage(nextLang);
  };

  const sendAssistantQuery = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    setAssistantLoading(true);
    setHasCustomReply(true);
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          profile,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        englishSummary?: string;
        error?: string;
        extractedProfile?: Partial<CitizenProfile>;
      };
      if (!res.ok) {
        setAssistantReply({
          text: data.error ?? t.dashboard.assistantUnavailableMsg,
          isError: true,
        });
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
      setAssistantReply({
        text: data.reply ?? '',
        englishSummary: data.englishSummary,
      });
      setVoiceInput('');
    } catch {
      setAssistantReply({
        text: t.dashboard.networkErrorMsg,
        isError: true,
      });
    } finally {
      setAssistantLoading(false);
    }
  };

  const toggleMicrophone = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setHasCustomReply(true);
      setAssistantReply({
        text: t.dashboard.micUnavailableMsg,
        isError: true,
      });
      return;
    }

    if (isListening && recognitionRef.current) {
      (recognitionRef.current as { stop: () => void }).stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang =
      language === 'Marathi'
        ? 'mr-IN'
        : language === 'Hindi'
          ? 'hi-IN'
          : 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? '';
      if (transcript) {
        setVoiceInput(transcript);
        void sendAssistantQuery(transcript);
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const activePrimaryScheme = matched[0]?.scheme ?? WELFARE_SCHEMES[0];
  const activePrimarySchemeText = getSchemeText(activePrimaryScheme);
  const availableCountLabel = t.dashboard.availableCountTemplate
    .replace('{ready}', String(readyDocsCount))
    .replace('{total}', String(primaryDocs.length));

  return (
    <section
      id="dashboard-preview"
      aria-label={t.dashboard.sectionAria}
      className="relative w-full overflow-x-clip bg-gradient-to-b from-white via-[#F4F8FF] to-white py-10 sm:py-14"
    >
      {/* Colourful Ambient Glow behind 3D Glass Dashboard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-[380px] w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(23,105,255,0.16),rgba(130,87,245,0.14)_40%,rgba(0,201,183,0.1)_70%,transparent_100%)] blur-3xl"
      />

      <div
        ref={stageRef}
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8"
      >
        {/* Left Floating Glassmorphism Card — Violet & Cyan */}
        <TiltCard3D
          maxTilt={8}
          glowColor="rgba(130, 87, 245, 0.28)"
          className="glass-surface relative z-30 mb-4 rounded-[22px] border border-[#8257F5]/25 p-4 shadow-[0_22px_50px_rgba(7,21,46,0.12)] lg:absolute lg:bottom-14 lg:-left-6 lg:mb-0 lg:w-[258px]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8257F5] to-[#00D4FF] text-white shadow-[0_8px_18px_rgba(130,87,245,0.35)]">
              <Mic className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#07152E]">
                {t.dashboard.voiceAccessTitle}
              </div>
              <div className="text-[11.5px] font-semibold text-[#8257F5]">
                {t.dashboard.voiceAccessSub}
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-[12px] leading-relaxed text-[#07152E]/75">
            {t.dashboard.voiceAccessDesc}
          </p>
        </TiltCard3D>

        {/* Right Floating Glassmorphism Card — Mint Green & Turquoise */}
        <TiltCard3D
          maxTilt={8}
          glowColor="rgba(0, 201, 183, 0.28)"
          className="glass-surface relative z-30 mb-4 rounded-[22px] border border-[#00C9B7]/30 p-4 shadow-[0_22px_50px_rgba(7,21,46,0.12)] lg:absolute lg:top-16 lg:-right-6 lg:mb-0 lg:w-[260px]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#39C98A] to-[#00C9B7] text-white shadow-[0_8px_18px_rgba(0,201,183,0.35)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#07152E]">
                {t.dashboard.verifiedTitle}
              </div>
              <div className="text-[11.5px] font-semibold text-[#00A896]">
                {t.dashboard.verifiedSub}
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-[12px] leading-relaxed text-[#07152E]/75">
            {t.dashboard.verifiedDesc}
          </p>
        </TiltCard3D>

        {/* 3D Perspective Floating Glassmorphism Dashboard */}
        <div
          style={{
            transform: `perspective(1600px) rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="mx-auto max-w-[1040px]"
        >
          {/* Animated Coloured Edge Lighting Frame */}
          <div className="animated-gradient-ring rounded-t-[28px] p-[2px] shadow-[0_34px_80px_rgba(7,21,46,0.18)] sm:rounded-t-[32px]">
            <div className="relative rounded-t-[26px] border-[10px] border-[#07152E] bg-[#07152E] sm:rounded-t-[30px] sm:border-[12px]">
              <div
                aria-hidden="true"
                className="mx-auto mb-2 flex items-center justify-center"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]/65" />
              </div>

              {/* Inner White Glassmorphism Screen */}
              <div className="flex min-h-[560px] flex-col overflow-hidden rounded-[14px] bg-gradient-to-br from-white via-[#F9FBFF] to-[#F1EDFF]/45">
                {/* Main Colourful Dashboard Area */}
                <div className="flex-1 p-4 sm:p-5 lg:p-6">
                  {/* Top Bar Inside Screen + Mini 3D Readiness Viz */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E3EAF8] pb-3">
                    <div className="flex items-center gap-3">
                      <DashboardViz3D
                        completionRatio={docsRatio}
                        matchedCount={matched.length}
                      />
                      <div>
                        <h2 className="text-[16px] font-bold text-[#07152E]">
                          {t.dashboard.sidebarLabels[activeTab]}
                        </h2>
                        <p className="text-[11.5px] text-[#07152E]/65">
                          {t.dashboard.sampleBannerSubtitle}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onJumpToNavigator}
                      className="btn-3d-primary inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold text-white"
                    >
                      <span>{t.dashboard.openVoiceNavigator}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {activeTab === 'Dashboard' && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* A. CITIZEN PROFILE CARD — Blue + Violet Accents */}
                      <TiltCard3D
                        maxTilt={4}
                        glowColor="rgba(130, 87, 245, 0.2)"
                        className="rounded-2xl border border-[#8257F5]/25 bg-white/95 p-4 shadow-[0_14px_34px_rgba(130,87,245,0.08)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1769FF] to-[#8257F5] text-white shadow-[0_6px_14px_rgba(130,87,245,0.28)]">
                              <User className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-[13.5px] font-bold text-[#07152E]">
                                {t.dashboard.citizenProfile}
                              </div>
                              <div className="text-[11px] font-medium text-[#8257F5]">
                                {t.dashboard.sampleProfileNames[profile.name] ?? profile.name}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onChangeActiveTab('My Profile')}
                            className="cursor-pointer text-[11.5px] font-semibold text-[#1769FF] hover:underline"
                          >
                            {t.dashboard.edit}
                          </button>
                        </div>

                        <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-[12px]">
                          <div className="rounded-xl bg-[#F1EDFF]/70 px-3 py-2">
                            <div className="text-[#07152E]/60">{t.dashboard.age}</div>
                            <div className="mt-0.5 font-bold text-[#07152E] tabular-nums">
                              {profile.age} {t.dashboard.yearsSuffix}
                            </div>
                          </div>
                          <div className="rounded-xl bg-[#EAF3FF]/80 px-3 py-2">
                            <div className="text-[#07152E]/60">{t.dashboard.occupation}</div>
                            <div className="mt-0.5 truncate font-bold text-[#07152E]">
                              {formatOccupation(profile.occupation)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-[#EAF3FF]/80 px-3 py-2">
                            <div className="text-[#07152E]/60">{t.dashboard.annualIncome}</div>
                            <div className="mt-0.5 font-bold text-[#07152E] tabular-nums">
                              ₹{profile.annualIncome.toLocaleString('en-IN')}
                            </div>
                          </div>
                          <div className="rounded-xl bg-[#F1EDFF]/70 px-3 py-2">
                            <div className="text-[#07152E]/60">{t.dashboard.district}</div>
                            <div className="mt-0.5 flex items-center gap-1 font-bold text-[#07152E]">
                              <MapPin className="h-3 w-3 shrink-0 text-[#8257F5]" />
                              <span className="truncate">{formatDistrict(profile.district)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3.5">
                          <div className="flex items-center justify-between text-[11.5px]">
                            <span className="font-medium text-[#07152E]/75">
                              {t.dashboard.profileCompletion}
                            </span>
                            <span className="font-bold text-[#8257F5] tabular-nums">
                              {profileCompletion}%
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F1EDFF]">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#1769FF] to-[#8257F5] transition-all duration-300"
                              style={{ width: `${profileCompletion}%` }}
                            />
                          </div>
                        </div>
                      </TiltCard3D>

                      {/* D. AI VOICE ASSISTANT CARD — Violet + Cyan Accents */}
                      <TiltCard3D
                        maxTilt={4}
                        dark
                        glowColor="rgba(0, 212, 255, 0.24)"
                        className="flex flex-col justify-between rounded-2xl border border-[#8257F5]/35 bg-gradient-to-br from-[#080F20] via-[#0B1736] to-[#141744] p-4 text-white shadow-[0_18px_38px_rgba(7,21,46,0.24)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-[13.5px] font-bold text-white">
                            <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                            <span>{t.dashboard.aiVoiceAssistant}</span>
                          </div>
                          <div className="inline-flex rounded-lg border border-white/15 bg-white/10 p-0.5">
                            {(
                              ['Marathi', 'Hindi', 'English'] as SupportedLanguage[]
                            ).map((lang) => (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => handleLanguageSwitch(lang)}
                                className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                                  language === lang
                                    ? 'bg-gradient-to-r from-[#8257F5] to-[#00D4FF] text-white'
                                    : 'text-white/70 hover:text-white'
                                }`}
                              >
                                {lang === 'Marathi'
                                  ? 'मराठी'
                                  : lang === 'Hindi'
                                    ? 'हिन्दी'
                                    : 'EN'}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="my-3 flex items-center gap-3.5 rounded-xl border border-[#8257F5]/35 bg-white/5 p-3">
                          <button
                            type="button"
                            onClick={toggleMicrophone}
                            aria-label={
                              isListening
                                ? t.dashboard.stopListeningAria
                                : t.dashboard.speakInLangAria
                            }
                            className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all ${
                              isListening
                                ? 'bg-[#FF6685] text-white shadow-[0_0_0_6px_rgba(255,102,133,0.25)]'
                                : 'bg-gradient-to-br from-[#8257F5] to-[#00D4FF] text-white shadow-[0_0_24px_rgba(0,212,255,0.4)] hover:scale-105'
                            }`}
                          >
                            {isListening ? (
                              <MicOff className="h-5 w-5" />
                            ) : (
                              <Mic className="h-5 w-5" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 text-[11.5px] font-semibold text-[#00D4FF]">
                              <span>
                                {isListening
                                  ? t.dashboard.listeningStatus
                                  : assistantLoading
                                    ? t.dashboard.processingStatus
                                    : t.dashboard.voiceReadyStatus}
                              </span>
                              <span
                                className="flex h-4 items-center gap-0.5"
                                aria-hidden="true"
                              >
                                {[8, 14, 10, 16, 9, 13].map((h, i) => (
                                  <span
                                    key={i}
                                    className={`w-0.5 rounded-full ${
                                      i % 2 === 0 ? 'bg-[#00D4FF]' : 'bg-[#8257F5]'
                                    } ${
                                      isListening || assistantLoading
                                        ? 'animate-pulse'
                                        : 'opacity-65'
                                    }`}
                                    style={{ height: `${h}px` }}
                                  />
                                ))}
                              </span>
                            </div>
                            <p
                              className={`mt-1 line-clamp-2 text-[12px] leading-snug ${
                                assistantReply.isError
                                  ? 'text-[#FF8FA3]'
                                  : 'text-white/85'
                              }`}
                            >
                              {assistantReply.text}
                            </p>
                          </div>
                        </div>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            void sendAssistantQuery(voiceInput);
                          }}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="text"
                            value={voiceInput}
                            onChange={(e) => setVoiceInput(e.target.value)}
                            placeholder={t.dashboard.inputPlaceholder}
                            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[12px] text-white placeholder:text-white/45 outline-none focus:border-[#00D4FF]"
                          />
                          <button
                            type="submit"
                            disabled={assistantLoading}
                            aria-label={t.dashboard.sendAria}
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#8257F5] to-[#00D4FF] text-white transition-transform hover:scale-105 disabled:opacity-50"
                          >
                            <Send className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </TiltCard3D>

                      {/* B. ELIGIBLE SCHEMES CARD — Mint Green + Turquoise Accents */}
                      <TiltCard3D
                        maxTilt={4}
                        glowColor="rgba(57, 201, 138, 0.22)"
                        className="rounded-2xl border border-[#00C9B7]/30 bg-white/95 p-4 shadow-[0_14px_34px_rgba(0,201,183,0.08)]"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#39C98A]" />
                            <div className="text-[13.5px] font-bold text-[#07152E]">
                              {t.dashboard.eligibleSchemes}
                            </div>
                          </div>
                          <span className="rounded-full bg-[#E8FAF3] px-2.5 py-0.5 text-[11px] font-bold text-[#148A5A] tabular-nums">
                            {matched.length} {t.dashboard.matchedSuffix}
                          </span>
                        </div>

                        <div className="mt-3 space-y-2.5">
                          {matched.slice(0, 3).map(({ scheme, status }) => {
                            const sText = getSchemeText(scheme);
                            return (
                              <div
                                key={scheme.id}
                                className="flex items-center justify-between gap-3 rounded-xl border border-[#00C9B7]/20 bg-[#F2FCF9] p-2.5 transition-colors hover:border-[#00C9B7]/55"
                              >
                                <div className="min-w-0">
                                  <div className="truncate text-[12.5px] font-bold text-[#07152E]">
                                    {sText.displayName}
                                  </div>
                                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#07152E]/70">
                                    <span className="font-bold text-[#00A389]">
                                      {formatMatchStatus(status)}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">
                                      {getCategoryName(scheme.category)}
                                    </span>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onViewScheme(scheme)}
                                  className="shrink-0 cursor-pointer rounded-full border border-[#00C9B7]/40 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#008C7A] transition-colors hover:bg-[#00C9B7] hover:text-white"
                                >
                                  {t.dashboard.viewDetails}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </TiltCard3D>

                      {/* C. DOCUMENT CHECKLIST CARD — Mint Green (Available), Coral Pink (Missing), Amber (Required) */}
                      <TiltCard3D
                        maxTilt={4}
                        glowColor="rgba(255, 159, 67, 0.2)"
                        className="rounded-2xl border border-[#FF9F43]/30 bg-white/95 p-4 shadow-[0_14px_34px_rgba(255,159,67,0.08)]"
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-[13.5px] font-bold text-[#07152E]">
                            {t.dashboard.documentChecklist}
                          </div>
                          <span className="text-[11.5px] font-bold text-[#148A5A] tabular-nums">
                            {availableCountLabel}
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E8]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#39C98A] to-[#00C9B7] transition-all duration-300"
                            style={{
                              width: `${Math.round(docsRatio * 100)}%`,
                            }}
                          />
                        </div>

                        <div className="mt-3 space-y-2">
                          {primaryDocs.slice(0, 4).map((doc) => {
                            const status =
                              documentStatuses[doc.id] ?? doc.defaultStatus;
                            const dText = getDocText(doc);
                            return (
                              <button
                                key={doc.id}
                                type="button"
                                onClick={() => onToggleDocument(doc.id)}
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors ${
                                  status === 'Available'
                                    ? 'bg-[#EEFBF5] hover:bg-[#E1F7EC]'
                                    : status === 'Missing'
                                      ? 'bg-[#FFF0F3] hover:bg-[#FFE3E9]'
                                      : 'bg-[#FFF6EC] hover:bg-[#FFECD8]'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2 text-[12px] font-medium text-[#07152E]">
                                  {status === 'Available' ? (
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#39C98A]" />
                                  ) : status === 'Missing' ? (
                                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#FF6685]" />
                                  ) : (
                                    <FileText className="h-3.5 w-3.5 shrink-0 text-[#FF9F43]" />
                                  )}
                                  <span className="truncate">{dText.name}</span>
                                </span>
                                <span
                                  className={`shrink-0 text-[11px] font-bold ${
                                    status === 'Available'
                                      ? 'text-[#188F5C]'
                                      : status === 'Missing'
                                        ? 'text-[#D63B5D]'
                                        : 'text-[#C46B11]'
                                  }`}
                                >
                                  {formatDocStatus(status)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </TiltCard3D>
                    </div>
                  )}

                  {activeTab === 'My Profile' && (
                    <div className="rounded-2xl border border-[#DCE7F7] bg-white p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[15px] font-bold text-[#07152E]">
                          {t.dashboard.editProfileTitle}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onChangeActiveTab('Dashboard')}
                          className="cursor-pointer text-[12.5px] font-semibold text-[#1769FF]"
                        >
                          {t.dashboard.backToDashboard}
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="text-[12px] font-semibold text-[#07152E]/80">
                          {t.dashboard.age}
                          <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            value={ageInput}
                            onChange={(e) => handleAgeInputChange(e.target.value)}
                            placeholder="Enter age"
                            className="mt-1 w-full rounded-xl border border-[#DCE7F7] px-3 py-2 text-[13px] text-[#07152E]"
                          />
                        </label>
                        <label className="text-[12px] font-semibold text-[#07152E]/80">
                          {t.dashboard.occupation}
                          <select
                            value={profile.occupation}
                            onChange={(e) =>
                              onUpdateProfile({
                                ...profile,
                                isSample: false,
                                occupation: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-[#DCE7F7] bg-white px-3 py-2 text-[13px] text-[#07152E]"
                          >
                            <option value="Farmer">{formatOccupation('Farmer')}</option>
                            <option value="Student">{formatOccupation('Student')}</option>
                            <option value="Self-Employed">{formatOccupation('Self-Employed')}</option>
                            <option value="Job Seeker">{formatOccupation('Job Seeker')}</option>
                            <option value="Senior Citizen">{formatOccupation('Senior Citizen')}</option>
                            <option value="Daily Wage">{formatOccupation('Daily Wage')}</option>
                          </select>
                        </label>
                        <label className="text-[12px] font-semibold text-[#07152E]/80">
                          {t.dashboard.annualIncome} (₹)
                          <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            value={incomeInput}
                            onChange={(e) => handleIncomeInputChange(e.target.value)}
                            placeholder="Enter annual income"
                            className="mt-1 w-full rounded-xl border border-[#DCE7F7] px-3 py-2 text-[13px] text-[#07152E]"
                          />
                        </label>
                        <label className="text-[12px] font-semibold text-[#07152E]/80">
                          {t.dashboard.maharashtraDistrict}
                          <select
                            value={profile.district}
                            onChange={(e) =>
                              onUpdateProfile({
                                ...profile,
                                isSample: false,
                                district: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-[#DCE7F7] bg-white px-3 py-2 text-[13px] text-[#07152E]"
                          >
                            {MAHARASHTRA_DISTRICTS.map((dist) => (
                              <option key={dist} value={dist}>
                                {formatDistrict(dist)}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  )}

                  {(activeTab === 'Find Schemes' ||
                    activeTab === 'Maharashtra Schemes' ||
                    activeTab === 'Central Schemes' ||
                    activeTab === 'Saved Schemes') && (
                    <div className="space-y-2.5">
                      {WELFARE_SCHEMES.filter((s) => {
                        if (activeTab === 'Maharashtra Schemes')
                          return s.level === 'Maharashtra';
                        if (activeTab === 'Central Schemes')
                          return s.level === 'Central';
                        if (activeTab === 'Saved Schemes')
                          return savedSchemeIds.includes(s.id);
                        return true;
                      }).map((scheme) => {
                        const isSaved = savedSchemeIds.includes(scheme.id);
                        const sText = getSchemeText(scheme);
                        return (
                          <div
                            key={scheme.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE7F7] bg-white p-3.5"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#00A389]">
                                <span>{formatLevel(scheme.level)}</span>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#8257F5]">
                                  {getCategoryName(scheme.category)}
                                </span>
                              </div>
                              <div className="mt-0.5 text-[13.5px] font-bold text-[#07152E]">
                                {sText.displayName}
                              </div>
                              <div className="mt-0.5 text-[12px] text-[#07152E]/70">
                                {sText.benefit}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onToggleSaveScheme(scheme.id)}
                                aria-label={
                                  isSaved
                                    ? t.dashboard.removeSavedAria
                                    : t.dashboard.saveSchemeAria
                                }
                                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                                  isSaved
                                    ? 'border-[#8257F5] bg-[#F1EDFF] text-[#8257F5]'
                                    : 'border-[#DCE7F7] text-[#07152E]/60 hover:text-[#1769FF]'
                                }`}
                              >
                                <Bookmark className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onViewScheme(scheme)}
                                className="btn-3d-primary cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-white"
                              >
                                {t.dashboard.viewDetails}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                      {activeTab === 'Saved Schemes' &&
                        savedSchemeIds.length === 0 && (
                          <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6 text-center text-[13px] text-[#07152E]/70">
                            {t.dashboard.noSavedSchemes}
                          </div>
                        )}
                    </div>
                  )}

                  {activeTab === 'Document Checklist' && (
                    <div className="rounded-2xl border border-[#DCE7F7] bg-white p-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[13.5px] font-bold text-[#07152E]">
                          {t.dashboard.activeSchemeDocsPrefix} (
                          {activePrimarySchemeText.displayName})
                        </span>
                        <span className="text-[12px] font-semibold text-[#188F5C] tabular-nums">
                          {availableCountLabel}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {primaryDocs.map((doc) => {
                          const status =
                            documentStatuses[doc.id] ?? doc.defaultStatus;
                          const dText = getDocText(doc);
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => onToggleDocument(doc.id)}
                              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#E8EFFB] bg-[#F7FAFF] px-3.5 py-2.5 text-left"
                            >
                              <div>
                                <div className="text-[13px] font-semibold text-[#07152E]">
                                  {dText.name}
                                </div>
                                <div className="text-[11.5px] text-[#07152E]/65">
                                  {dText.whereToGet}
                                </div>
                              </div>
                              <span
                                className={`shrink-0 text-[12px] font-bold ${
                                  status === 'Available'
                                    ? 'text-[#188F5C]'
                                    : status === 'Missing'
                                      ? 'text-[#D63B5D]'
                                      : 'text-[#C46B11]'
                                }`}
                              >
                                {formatDocStatus(status)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === 'Settings' && (
                    <div className="rounded-2xl border border-[#DCE7F7] bg-white p-5">
                      <h3 className="text-[15px] font-bold text-[#07152E]">
                        {t.dashboard.settingsTitle}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#07152E]/75">
                        {t.dashboard.settingsDesc}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="text-[13px] font-semibold text-[#07152E]">
                          {t.dashboard.preferredLanguage}
                        </span>
                        {(
                          ['Marathi', 'Hindi', 'English'] as SupportedLanguage[]
                        ).map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => handleLanguageSwitch(lang)}
                            className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold ${
                              language === lang
                                ? 'bg-[#8257F5] text-white'
                                : 'border border-[#DCE7F7] bg-white text-[#07152E]'
                            }`}
                          >
                            {lang === 'Marathi'
                              ? 'मराठी (Marathi)'
                              : lang === 'Hindi'
                                ? 'हिन्दी (Hindi)'
                                : 'English'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto h-4 w-[94%] rounded-b-[20px] bg-gradient-to-b from-[#162C59] to-[#07152E] shadow-[0_18px_36px_rgba(7,21,46,0.28)]"
          >
            <div className="mx-auto h-1 w-28 rounded-b-full bg-[#00D4FF]/35" />
          </div>
        </div>
      </div>
    </section>
  );
};
