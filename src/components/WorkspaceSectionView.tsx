import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileText,
  Globe2,
  Landmark,
  MapPin,
  Mic,
  RotateCcw,
  Search,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import {
  MAHARASHTRA_DISTRICTS,
  OCCUPATION_OPTIONS,
  SAMPLE_PROFILES,
  WELFARE_SCHEMES,
  evaluateAllSchemesForProfile,
  matchSchemesForProfile,
  type CitizenProfile,
  type DocumentStatus,
  type EligibilityStatus,
  type SchemeCategory,
  type SupportedLanguage,
  type WelfareScheme,
} from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import { DocumentChecklistSection } from './DocumentChecklistSection';
import type { LandingSidebarTabId } from './LandingSidebar';

export interface WorkspacePreferences {
  showEnglishNotes: boolean;
  prioritizeEligible: boolean;
  compactCards: boolean;
}

interface WorkspaceSectionViewProps {
  activeTab: LandingSidebarTabId;
  onSelectTab: (tab: LandingSidebarTabId) => void;
  profile: CitizenProfile;
  onUpdateProfile: (profile: CitizenProfile) => void;
  language: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  checklistSchemeId: string;
  onSelectChecklistSchemeId: (schemeId: string) => void;
  documentStatuses: Record<string, DocumentStatus>;
  onToggleDocument: (docId: string) => void;
  onResetDocuments: () => void;
  savedSchemeIds: string[];
  onToggleSaveScheme: (schemeId: string) => void;
  onRestoreSampleSaved: () => void;
  onOpenVoiceNavigator: () => void;
  onBackToHome: () => void;
  preferences: WorkspacePreferences;
  onUpdatePreferences: (next: WorkspacePreferences) => void;
}


export const WorkspaceSectionView: React.FC<WorkspaceSectionViewProps> = ({
  activeTab,
  onSelectTab,
  profile,
  onUpdateProfile,
  language,
  onChangeLanguage,
  checklistSchemeId,
  onSelectChecklistSchemeId,
  documentStatuses,
  onToggleDocument,
  onResetDocuments,
  savedSchemeIds,
  onToggleSaveScheme,
  onRestoreSampleSaved,
  onOpenVoiceNavigator,
  onBackToHome,
  preferences,
  onUpdatePreferences,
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
    formatGender,
    formatDistrict,
  } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<SchemeCategory | 'All'>('All');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [detailSchemeId, setDetailSchemeId] = useState<string | null>(null);
  const [settingsFeedback, setSettingsFeedback] = useState<string | null>(null);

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

  const evaluatedList = useMemo(
    () => evaluateAllSchemesForProfile(profile),
    [profile]
  );
  const matchedList = useMemo(() => matchSchemesForProfile(profile), [profile]);
  const evaluationMap = useMemo(() => {
    const map = new Map<string, EligibilityStatus>();
    evaluatedList.forEach((m) => map.set(m.scheme.id, m.status));
    return map;
  }, [evaluatedList]);
  const matchedMap = useMemo(() => {
    const map = new Map<string, 'Eligible' | 'Possibly Eligible'>();
    matchedList.forEach((m) => map.set(m.scheme.id, m.status));
    return map;
  }, [matchedList]);

  const maharashtraMatchedCount = useMemo(
    () => matchedList.filter((m) => m.scheme.level === 'Maharashtra').length,
    [matchedList]
  );
  const centralMatchedCount = useMemo(
    () => matchedList.filter((m) => m.scheme.level === 'Central').length,
    [matchedList]
  );

  const primaryScheme = matchedList[0]?.scheme ?? WELFARE_SCHEMES[0];
  const primaryDocs = primaryScheme.documents;
  const readyPrimaryDocs = useMemo(
    () =>
      primaryDocs.filter(
        (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Available'
      ).length,
    [primaryDocs, documentStatuses]
  );
  const docsPercent = primaryDocs.length
    ? Math.round((readyPrimaryDocs / primaryDocs.length) * 100)
    : 0;

  const profileCompletion = useMemo(() => {
    let filled = 0;
    if (profile.name.trim()) filled += 1;
    if (profile.age > 0) filled += 1;
    if (profile.occupation) filled += 1;
    if (profile.annualIncome >= 0) filled += 1;
    if (profile.district) filled += 1;
    if (profile.gender) filled += 1;
    return Math.round((filled / 6) * 100);
  }, [profile]);

  const detailScheme = useMemo(
    () => WELFARE_SCHEMES.find((s) => s.id === detailSchemeId) ?? null,
    [detailSchemeId]
  );

  const handleOpenChecklistForScheme = (schemeId: string) => {
    onSelectChecklistSchemeId(schemeId);
    setDetailSchemeId(null);
    onSelectTab('Document Checklist');
  };

  const triggerFeedback = (msg: string) => {
    setSettingsFeedback(msg);
    window.setTimeout(() => {
      setSettingsFeedback((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Filtered scheme list for Maharashtra Schemes or Central Schemes views
  const filteredLevelSchemes = useMemo(() => {
    if (activeTab !== 'Maharashtra Schemes' && activeTab !== 'Central Schemes') {
      return [];
    }
    const targetLevel =
      activeTab === 'Maharashtra Schemes' ? 'Maharashtra' : 'Central';
    const q = searchQuery.trim().toLowerCase();

    const list = WELFARE_SCHEMES.filter((scheme) => {
      if (scheme.level !== targetLevel) return false;
      if (categoryFilter !== 'All' && scheme.category !== categoryFilter) {
        return false;
      }
      if (eligibleOnly && !matchedMap.has(scheme.id)) {
        return false;
      }
      if (q) {
        const sText = getSchemeText(scheme);
        const haystack = [
          scheme.name,
          scheme.marathiName,
          scheme.hindiName,
          sText.displayName,
          sText.benefit,
          sText.summary,
          scheme.category,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    if (preferences.prioritizeEligible) {
      return [...list].sort((a, b) => {
        const aMatch = matchedMap.has(a.id) ? 1 : 0;
        const bMatch = matchedMap.has(b.id) ? 1 : 0;
        return bMatch - aMatch;
      });
    }
    return list;
  }, [
    activeTab,
    categoryFilter,
    eligibleOnly,
    matchedMap,
    searchQuery,
    preferences.prioritizeEligible,
    getSchemeText,
  ]);

  const availableCategoriesForLevel = useMemo(() => {
    if (activeTab !== 'Maharashtra Schemes' && activeTab !== 'Central Schemes') {
      return [] as SchemeCategory[];
    }
    const targetLevel =
      activeTab === 'Maharashtra Schemes' ? 'Maharashtra' : 'Central';
    const set = new Set<SchemeCategory>();
    WELFARE_SCHEMES.forEach((s) => {
      if (s.level === targetLevel) set.add(s.category);
    });
    return Array.from(set);
  }, [activeTab]);

  const savedSchemes = useMemo(
    () => WELFARE_SCHEMES.filter((s) => savedSchemeIds.includes(s.id)),
    [savedSchemeIds]
  );

  // Inline Scheme Detail View (stays strictly inside the same main content area, no popup/redirect)
  const renderInlineSchemeDetail = (scheme: WelfareScheme) => {
    const sText = getSchemeText(scheme);
    const isSaved = savedSchemeIds.includes(scheme.id);
    const matchStatus = matchedMap.get(scheme.id);
    const readyCount = scheme.documents.filter(
      (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Available'
    ).length;

    return (
      <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6 shadow-[0_12px_32px_rgba(7,21,46,0.05)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EFFB] pb-4">
          <button
            type="button"
            onClick={() => setDetailSchemeId(null)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-[#1769FF] transition-colors hover:bg-[#EAF3FF]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {t.dashboard.sidebarLabels[activeTab]}</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSaveScheme(scheme.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                isSaved
                  ? 'border-[#8257F5]/35 bg-[#F1EDFF] text-[#6B3FE8]'
                  : 'border-[#DCE7F7] bg-white text-[#07152E] hover:bg-[#F5F8FF]'
              }`}
            >
              {isSaved ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
              <span>{isSaved ? 'Saved' : 'Save Scheme'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleOpenChecklistForScheme(scheme.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1769FF] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1054D4]"
            >
              <FileCheck2 className="h-4 w-4" />
              <span>Open Document Checklist</span>
            </button>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold text-[#07152E]/65">
            <span className="text-[#1769FF]">{formatLevel(scheme.level)}</span>
            <span aria-hidden="true">·</span>
            <span>{getCategoryName(scheme.category)}</span>
            <span aria-hidden="true">·</span>
            <span>Verified {scheme.verifiedDate}</span>
            {matchStatus && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#0D8F5A]">
                  {formatMatchStatus(matchStatus)} for current profile
                </span>
              </>
            )}
          </div>

          <h2 className="mt-2 text-[24px] font-extrabold tracking-tight text-[#07152E] sm:text-[28px]">
            {sText.displayName}
          </h2>
          {language !== 'English' && preferences.showEnglishNotes && (
            <p className="mt-1 text-[13.5px] font-medium text-[#07152E]/60">
              {scheme.name}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-xl border border-[#DCE7F7] bg-[#F7FAFF] p-4">
                <div className="text-[12px] font-semibold text-[#07152E]/60">
                  Primary Financial / Welfare Benefit
                </div>
                <div className="mt-1 text-[16px] font-bold text-[#0D8F5A]">
                  {sText.benefit}
                </div>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-[#07152E]">
                  Scheme Overview
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#07152E]/78">
                  {sText.summary}
                </p>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-[#07152E]">
                  Eligibility Guidance
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#07152E]/78">
                  {sText.eligibilityExplanation}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#07152E]/70 tabular-nums">
                  {scheme.eligibilityRules.minAge !== undefined && (
                    <span>
                      Age: {scheme.eligibilityRules.minAge}
                      {scheme.eligibilityRules.maxAge
                        ? `–${scheme.eligibilityRules.maxAge} yrs`
                        : '+ yrs'}
                    </span>
                  )}
                  {scheme.eligibilityRules.maxIncome !== undefined && (
                    <span>
                      Max Annual Income: ₹
                      {scheme.eligibilityRules.maxIncome.toLocaleString('en-IN')}
                    </span>
                  )}
                  {scheme.eligibilityRules.occupations &&
                    scheme.eligibilityRules.occupations.length > 0 && (
                      <span>
                        Occupations:{' '}
                        {scheme.eligibilityRules.occupations
                          .map((occ) => formatOccupation(occ))
                          .join(', ')}
                      </span>
                    )}
                </div>
              </div>

              <div className="border-t border-[#E8EFFB] pt-4">
                <h3 className="text-[13.5px] font-bold text-[#07152E]">
                  Application Process
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#07152E]/78">
                  {scheme.applicationProcess}
                </p>
              </div>

              <div className="border-t border-[#E8EFFB] pt-4 text-[12.5px] text-[#07152E]/65">
                Official Government Source:{' '}
                <span className="font-semibold text-[#07152E]">
                  {scheme.officialPortalName}
                </span>{' '}
                <span className="text-[#07152E]/50">({scheme.officialUrl})</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[14px] font-bold text-[#07152E]">
                  Required Documents
                </h3>
                <span className="text-[12.5px] font-bold text-[#0D8F5A] tabular-nums">
                  {readyCount}/{scheme.documents.length} ready
                </span>
              </div>
              <p className="mt-1 text-[12px] text-[#07152E]/65">
                Click any document to update its status across your checklist.
              </p>

              <div className="mt-3.5 space-y-2">
                {scheme.documents.map((doc) => {
                  const status = documentStatuses[doc.id] ?? doc.defaultStatus;
                  const dText = getDocText(doc);
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => onToggleDocument(doc.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#E8EFFB] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#1769FF]/35"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#07152E]">
                          {dText.name}
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-[#07152E]/60">
                          {dText.whereToGet}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-[12px] font-bold ${
                          status === 'Available'
                            ? 'text-[#0D8F5A]'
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
          </div>
        </div>
      </div>
    );
  };

  const renderSchemeCard = (scheme: WelfareScheme) => {
    const sText = getSchemeText(scheme);
    const isSaved = savedSchemeIds.includes(scheme.id);
    const evalStatus = evaluationMap.get(scheme.id) ?? 'Possibly Eligible';
    const readyCount = scheme.documents.filter(
      (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Available'
    ).length;

    return (
      <article
        key={scheme.id}
        className={`flex flex-col justify-between rounded-2xl border border-[#DCE7F7] bg-white transition-colors hover:border-[#1769FF]/40 ${
          preferences.compactCards ? 'p-4' : 'p-5'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-[#07152E]/60">
              <span className="text-[#1769FF]">{formatLevel(scheme.level)}</span>
              <span aria-hidden="true">·</span>
              <span>{getCategoryName(scheme.category)}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  evalStatus === 'Eligible'
                    ? 'text-[#0D8F5A]'
                    : evalStatus === 'Possibly Eligible'
                      ? 'text-[#C46B11]'
                      : 'text-[#D63B5D]'
                }
              >
                {formatMatchStatus(evalStatus)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleSaveScheme(scheme.id)}
              aria-label={
                isSaved
                  ? t.dashboard.removeSavedAria
                  : t.dashboard.saveSchemeAria
              }
              className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                isSaved
                  ? 'border-[#8257F5]/35 bg-[#F1EDFF] text-[#6B3FE8]'
                  : 'border-[#DCE7F7] bg-white text-[#07152E]/55 hover:border-[#1769FF]/40 hover:text-[#1769FF]'
              }`}
            >
              {isSaved ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </button>
          </div>

          <h3 className="mt-2 text-[16px] font-bold leading-snug text-[#07152E]">
            {sText.displayName}
          </h3>
          <p className="mt-1 text-[13.5px] font-semibold text-[#0D8F5A]">
            {sText.benefit}
          </p>
          {!preferences.compactCards && (
            <p className="mt-2 text-[13px] leading-relaxed text-[#07152E]/72">
              {sText.summary}
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF3FB] pt-3.5">
          <span className="text-[12px] font-medium text-[#07152E]/60 tabular-nums">
            Documents: {readyCount}/{scheme.documents.length} ready
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleOpenChecklistForScheme(scheme.id)}
              className="cursor-pointer rounded-lg border border-[#DCE7F7] bg-[#F7FAFF] px-3 py-1.5 text-[12px] font-semibold text-[#07152E]/85 transition-colors hover:border-[#1769FF]/40 hover:text-[#1769FF]"
            >
              Checklist
            </button>
            <button
              type="button"
              onClick={() => setDetailSchemeId(scheme.id)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#1769FF] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#1054D4]"
            >
              <span>{t.dashboard.viewDetails}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      {/* Unified Workspace Header Bar */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE7F7] pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#07152E]/55">
            <button
              type="button"
              onClick={onBackToHome}
              className="cursor-pointer transition-colors hover:text-[#1769FF]"
            >
              Yojana Mitra
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1769FF]">
              {t.dashboard.sidebarLabels[activeTab]}
            </span>
          </div>
          <h1 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#07152E] sm:text-[32px]">
            {t.dashboard.sidebarLabels[activeTab]}
          </h1>
          <p className="mt-1 text-[13.5px] text-[#07152E]/68 tabular-nums">
            Active Profile:{' '}
            <span className="font-semibold text-[#07152E]">
              {t.dashboard.sampleProfileNames[profile.name] ?? profile.name}
            </span>{' '}
            · {formatOccupation(profile.occupation)} ·{' '}
            {formatDistrict(profile.district)} · ₹
            {profile.annualIncome.toLocaleString('en-IN')}/yr
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenVoiceNavigator}
            className="btn-3d-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-4.5 py-2.5 text-[12.5px] font-semibold text-white whitespace-nowrap"
          >
            <Mic className="h-4 w-4" />
            <span>{t.dashboard.openVoiceNavigator}</span>
          </button>
        </div>
      </div>

      {/* Inline Scheme Detail Overlay (strictly within the main content area) */}
      {detailScheme && activeTab !== 'Document Checklist' ? (
        renderInlineSchemeDetail(detailScheme)
      ) : (
        <>
          {/* ==============================================================
              1. DASHBOARD VIEW
             ============================================================== */}
          {activeTab === 'Dashboard' && (
            <div className="space-y-6">
              {/* 4-Column Quantitative KPI Strip (Tabular Numerals) */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => onSelectTab('Maharashtra Schemes')}
                  className="cursor-pointer rounded-2xl border border-[#DCE7F7] bg-white p-4 text-left transition-colors hover:border-[#1769FF]/45"
                >
                  <div className="text-[12px] font-semibold text-[#07152E]/60">
                    Eligible Schemes
                  </div>
                  <div className="mt-1.5 text-[28px] font-extrabold text-[#1769FF] tabular-nums">
                    {matchedList.length}
                  </div>
                  <div className="mt-1 text-[12px] text-[#07152E]/65 tabular-nums">
                    {maharashtraMatchedCount} Maharashtra · {centralMatchedCount}{' '}
                    Central
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('Document Checklist')}
                  className="cursor-pointer rounded-2xl border border-[#DCE7F7] bg-white p-4 text-left transition-colors hover:border-[#00A389]/45"
                >
                  <div className="text-[12px] font-semibold text-[#07152E]/60">
                    Document Readiness
                  </div>
                  <div className="mt-1.5 text-[28px] font-extrabold text-[#0D8F5A] tabular-nums">
                    {docsPercent}%
                  </div>
                  <div className="mt-1 text-[12px] text-[#07152E]/65 tabular-nums">
                    {readyPrimaryDocs} of {primaryDocs.length} docs available
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('Saved Schemes')}
                  className="cursor-pointer rounded-2xl border border-[#DCE7F7] bg-white p-4 text-left transition-colors hover:border-[#8257F5]/45"
                >
                  <div className="text-[12px] font-semibold text-[#07152E]/60">
                    Saved Schemes
                  </div>
                  <div className="mt-1.5 text-[28px] font-extrabold text-[#8257F5] tabular-nums">
                    {savedSchemeIds.length}
                  </div>
                  <div className="mt-1 text-[12px] text-[#07152E]/65">
                    Bookmarked for application
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('My Profile')}
                  className="cursor-pointer rounded-2xl border border-[#DCE7F7] bg-white p-4 text-left transition-colors hover:border-[#1769FF]/45"
                >
                  <div className="text-[12px] font-semibold text-[#07152E]/60">
                    Profile Completion
                  </div>
                  <div className="mt-1.5 text-[28px] font-extrabold text-[#07152E] tabular-nums">
                    {profileCompletion}%
                  </div>
                  <div className="mt-1 text-[12px] text-[#07152E]/65">
                    {formatDistrict(profile.district)} · {profile.age} yrs
                  </div>
                </button>
              </div>

              {/* Main 2-Column Dashboard Grid */}
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                {/* Left Column: Recommended Welfare Schemes for Current Profile */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#DCE7F7] bg-white p-5 sm:p-6 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF3FB] pb-3.5">
                      <div>
                        <h2 className="text-[17px] font-bold text-[#07152E]">
                          Recommended for Your Profile
                        </h2>
                        <p className="text-[12.5px] text-[#07152E]/65">
                          Matched live from age, occupation, income, and district
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[12.5px] font-semibold">
                        <button
                          type="button"
                          onClick={() => onSelectTab('Maharashtra Schemes')}
                          className="cursor-pointer text-[#1769FF] hover:underline"
                        >
                          Maharashtra ({maharashtraMatchedCount})
                        </button>
                        <span aria-hidden="true" className="text-[#07152E]/25">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectTab('Central Schemes')}
                          className="cursor-pointer text-[#8257F5] hover:underline"
                        >
                          Central ({centralMatchedCount})
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      {matchedList.length > 0 ? (
                        matchedList.slice(0, 4).map(({ scheme, status }) => {
                          const sText = getSchemeText(scheme);
                          const isSaved = savedSchemeIds.includes(scheme.id);
                          return (
                            <div
                              key={scheme.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8EFFB] bg-[#F9FBFF] p-3.5 transition-colors hover:border-[#1769FF]/35"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-semibold text-[#07152E]/60">
                                  <span className="text-[#0D8F5A]">
                                    {formatMatchStatus(status)}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#1769FF]">
                                    {formatLevel(scheme.level)}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{getCategoryName(scheme.category)}</span>
                                </div>
                                <div className="mt-0.5 text-[14.5px] font-bold text-[#07152E]">
                                  {sText.displayName}
                                </div>
                                <div className="mt-0.5 text-[12.5px] font-medium text-[#07152E]/72">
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
                                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                                    isSaved
                                      ? 'border-[#8257F5]/35 bg-[#F1EDFF] text-[#6B3FE8]'
                                      : 'border-[#DCE7F7] bg-white text-[#07152E]/55 hover:text-[#1769FF]'
                                  }`}
                                >
                                  {isSaved ? (
                                    <BookmarkCheck className="h-4 w-4" />
                                  ) : (
                                    <Bookmark className="h-4 w-4" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDetailSchemeId(scheme.id)}
                                  className="cursor-pointer rounded-lg bg-[#1769FF] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#1054D4]"
                                >
                                  {t.dashboard.viewDetails}
                                </button>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="rounded-xl border border-[#E8EFFB] bg-[#F9FBFF] p-6 text-center text-[13.5px] text-[#07152E]/70">
                          No exact scheme matches found for these profile filters.
                          Update your details in My Profile or explore all schemes.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF3FB] pt-4">
                    <span className="text-[12.5px] text-[#07152E]/65">
                      Need guided help in Marathi, Hindi, or English?
                    </span>
                    <button
                      type="button"
                      onClick={onOpenVoiceNavigator}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#1769FF] hover:underline"
                    >
                      <span>Ask AI Voice Assistant</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Column: Profile Snapshot + Quick Document Readiness */}
                <div className="flex flex-col gap-5 lg:col-span-5">
                  <div className="rounded-2xl border border-[#DCE7F7] bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1769FF] to-[#8257F5] text-white">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-[14.5px] font-bold text-[#07152E]">
                            {t.dashboard.citizenProfile}
                          </div>
                          <div className="text-[12px] font-medium text-[#8257F5]">
                            {t.dashboard.sampleProfileNames[profile.name] ??
                              profile.name}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectTab('My Profile')}
                        className="cursor-pointer rounded-lg border border-[#DCE7F7] px-3 py-1.5 text-[12px] font-semibold text-[#1769FF] transition-colors hover:bg-[#EAF3FF]"
                      >
                        {t.dashboard.edit}
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-[12.5px]">
                      <div className="rounded-xl bg-[#F4F7FF] px-3 py-2.5">
                        <div className="text-[11.5px] text-[#07152E]/60">
                          {t.dashboard.age}
                        </div>
                        <div className="mt-0.5 font-bold text-[#07152E] tabular-nums">
                          {profile.age} {t.dashboard.yearsSuffix}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F5F2FF] px-3 py-2.5">
                        <div className="text-[11.5px] text-[#07152E]/60">
                          {t.dashboard.occupation}
                        </div>
                        <div className="mt-0.5 truncate font-bold text-[#07152E]">
                          {formatOccupation(profile.occupation)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F5F2FF] px-3 py-2.5">
                        <div className="text-[11.5px] text-[#07152E]/60">
                          {t.dashboard.annualIncome}
                        </div>
                        <div className="mt-0.5 font-bold text-[#07152E] tabular-nums">
                          ₹{profile.annualIncome.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F4F7FF] px-3 py-2.5">
                        <div className="text-[11.5px] text-[#07152E]/60">
                          {t.dashboard.district}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 font-bold text-[#07152E]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8257F5]" />
                          <span className="truncate">
                            {formatDistrict(profile.district)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Document Readiness Checklist */}
                  <div className="flex-1 rounded-2xl border border-[#DCE7F7] bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="text-[14.5px] font-bold text-[#07152E]">
                          Priority Document Checklist
                        </h3>
                        <p className="text-[12px] text-[#07152E]/60">
                          For {getSchemeText(primaryScheme).displayName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenChecklistForScheme(primaryScheme.id)
                        }
                        className="cursor-pointer text-[12px] font-semibold text-[#1769FF] hover:underline"
                      >
                        Full View
                      </button>
                    </div>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF3FB]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1769FF] to-[#39C98A] transition-all duration-300"
                        style={{ width: `${docsPercent}%` }}
                      />
                    </div>

                    <div className="mt-3.5 space-y-2">
                      {primaryDocs.map((doc) => {
                        const status =
                          documentStatuses[doc.id] ?? doc.defaultStatus;
                        const dText = getDocText(doc);
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() => onToggleDocument(doc.id)}
                            className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#E8EFFB] bg-[#F9FBFF] px-3 py-2 text-left transition-colors hover:border-[#1769FF]/35"
                          >
                            <span className="flex min-w-0 items-center gap-2 text-[12.5px] font-medium text-[#07152E]">
                              {status === 'Available' ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D8F5A]" />
                              ) : status === 'Missing' ? (
                                <AlertCircle className="h-4 w-4 shrink-0 text-[#D63B5D]" />
                              ) : (
                                <FileText className="h-4 w-4 shrink-0 text-[#C46B11]" />
                              )}
                              <span className="truncate">{dText.name}</span>
                            </span>
                            <span
                              className={`shrink-0 text-[11.5px] font-bold ${
                                status === 'Available'
                                  ? 'text-[#0D8F5A]'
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
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              2. MY PROFILE VIEW
             ============================================================== */}
          {activeTab === 'My Profile' && (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF3FB] pb-4">
                  <div>
                    <h2 className="text-[18px] font-bold text-[#07152E]">
                      {t.dashboard.editProfileTitle}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#07152E]/65">
                      Changes immediately recalculate eligible Maharashtra and
                      Central schemes across the workspace.
                    </p>
                  </div>
                  <span className="text-[13px] font-bold text-[#8257F5] tabular-nums">
                    {profileCompletion}% Complete
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-[12.5px] font-semibold text-[#07152E]/85 sm:col-span-2">
                    Citizen Full Name
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...profile,
                          isSample: false,
                          name: e.target.value,
                        })
                      }
                      placeholder="Enter citizen name"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-3.5 py-2.5 text-[14px] text-[#07152E] outline-none focus:border-[#1769FF]"
                    />
                  </label>

                  <label className="text-[12.5px] font-semibold text-[#07152E]/85">
                    {t.dashboard.age}
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={ageInput}
                      onChange={(e) => handleAgeInputChange(e.target.value)}
                      placeholder="Enter age"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-3.5 py-2.5 text-[14px] text-[#07152E] tabular-nums outline-none focus:border-[#1769FF]"
                    />
                  </label>

                  <label className="text-[12.5px] font-semibold text-[#07152E]/85">
                    Gender
                    <select
                      value={profile.gender}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...profile,
                          isSample: false,
                          gender: e.target.value as CitizenProfile['gender'],
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#DCE7F7] bg-white px-3.5 py-2.5 text-[14px] text-[#07152E] outline-none focus:border-[#1769FF]"
                    >
                      <option value="Male">{formatGender('Male')}</option>
                      <option value="Female">{formatGender('Female')}</option>
                      <option value="Other">{formatGender('Other')}</option>
                    </select>
                  </label>

                  <label className="text-[12.5px] font-semibold text-[#07152E]/85">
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
                      className="mt-1.5 w-full rounded-xl border border-[#DCE7F7] bg-white px-3.5 py-2.5 text-[14px] text-[#07152E] outline-none focus:border-[#1769FF]"
                    >
                      {OCCUPATION_OPTIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {formatOccupation(occ)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="text-[12.5px] font-semibold text-[#07152E]/85">
                    {t.dashboard.annualIncome} (₹)
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={incomeInput}
                      onChange={(e) => handleIncomeInputChange(e.target.value)}
                      placeholder="Enter annual income"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-3.5 py-2.5 text-[14px] text-[#07152E] tabular-nums outline-none focus:border-[#1769FF]"
                    />
                  </label>

                  <label className="text-[12.5px] font-semibold text-[#07152E]/85 sm:col-span-2">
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
                      className="mt-1.5 w-full rounded-xl border border-[#DCE7F7] bg-white px-3.5 py-2.5 text-[14px] text-[#07152E] outline-none focus:border-[#1769FF]"
                    >
                      {MAHARASHTRA_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>
                          {formatDistrict(dist)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Quick Load Sample Profiles */}
                <div className="mt-6 border-t border-[#EEF3FB] pt-5">
                  <div className="text-[12.5px] font-semibold text-[#07152E]/70">
                    Quick-Load Sample Citizen Profiles
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SAMPLE_PROFILES.map((sample) => {
                      const isSelected = profile.name === sample.name;
                      return (
                        <button
                          key={sample.name}
                          type="button"
                          onClick={() => onUpdateProfile(sample)}
                          className={`cursor-pointer rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                            isSelected
                              ? 'bg-[#07152E] text-white'
                              : 'border border-[#DCE7F7] bg-[#F7FAFF] text-[#07152E] hover:border-[#1769FF]/45 hover:text-[#1769FF]'
                          }`}
                        >
                          {formatOccupation(sample.occupation)} (
                          {formatDistrict(sample.district)})
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Panel: Live Eligibility Summary */}
              <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6 lg:col-span-4">
                <h3 className="text-[16px] font-bold text-[#07152E]">
                  Live Eligibility Impact
                </h3>
                <p className="mt-1 text-[12.5px] text-[#07152E]/65">
                  Based on your current profile details
                </p>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-[#F4F8FF] px-4 py-3">
                    <span className="text-[13px] font-semibold text-[#07152E]">
                      Total Matched Schemes
                    </span>
                    <span className="text-[18px] font-extrabold text-[#1769FF] tabular-nums">
                      {matchedList.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[#F7FAFF] px-4 py-3">
                    <span className="text-[13px] font-medium text-[#07152E]/80">
                      Maharashtra Schemes
                    </span>
                    <span className="text-[15px] font-bold text-[#07152E] tabular-nums">
                      {maharashtraMatchedCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[#F7FAFF] px-4 py-3">
                    <span className="text-[13px] font-medium text-[#07152E]/80">
                      Central Schemes
                    </span>
                    <span className="text-[15px] font-bold text-[#07152E] tabular-nums">
                      {centralMatchedCount}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectTab('Dashboard')}
                    className="w-full cursor-pointer rounded-xl bg-[#1769FF] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1054D4]"
                  >
                    View Matched Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTab('Maharashtra Schemes')}
                    className="w-full cursor-pointer rounded-xl border border-[#DCE7F7] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#07152E] transition-colors hover:bg-[#F7FAFF]"
                  >
                    Browse Maharashtra Schemes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              3 & 4. MAHARASHTRA SCHEMES / CENTRAL SCHEMES VIEWS
             ============================================================== */}
          {(activeTab === 'Maharashtra Schemes' ||
            activeTab === 'Central Schemes') && (
            <div className="space-y-5">
              {/* Filter & Search Toolbar */}
              <div className="rounded-2xl border border-[#DCE7F7] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative min-w-[220px] flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#07152E]/45" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`Search ${activeTab.toLowerCase()} by name, benefit, or category...`}
                      className="w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] py-2.5 pr-4 pl-10 text-[13.5px] text-[#07152E] placeholder:text-[#07152E]/45 outline-none focus:border-[#1769FF]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setEligibleOnly((prev) => !prev)}
                    aria-pressed={eligibleOnly}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                      eligibleOnly
                        ? 'border-[#0D8F5A]/40 bg-[#EEFBF5] text-[#0D8F5A]'
                        : 'border-[#DCE7F7] bg-white text-[#07152E]/80 hover:bg-[#F7FAFF]'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Eligible for my profile only</span>
                  </button>
                </div>

                {/* Category Filter Tabs */}
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('All')}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                      categoryFilter === 'All'
                        ? 'bg-[#1769FF] text-white'
                        : 'bg-[#F4F7FF] text-[#07152E]/75 hover:bg-[#E8F0FF] hover:text-[#1769FF]'
                    }`}
                  >
                    All Categories
                  </button>
                  {availableCategoriesForLevel.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                        categoryFilter === cat
                          ? 'bg-[#1769FF] text-white'
                          : 'bg-[#F4F7FF] text-[#07152E]/75 hover:bg-[#E8F0FF] hover:text-[#1769FF]'
                      }`}
                    >
                      {getCategoryName(cat)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Result Count */}
              <div className="flex items-center justify-between text-[13px] font-medium text-[#07152E]/65 tabular-nums">
                <span>
                  Showing {filteredLevelSchemes.length}{' '}
                  {activeTab === 'Maharashtra Schemes'
                    ? 'Maharashtra State'
                    : 'Central Government'}{' '}
                  {filteredLevelSchemes.length === 1 ? 'scheme' : 'schemes'}
                </span>
                {(searchQuery || categoryFilter !== 'All' || eligibleOnly) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('All');
                      setEligibleOnly(false);
                    }}
                    className="cursor-pointer font-semibold text-[#1769FF] hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>

              {filteredLevelSchemes.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {filteredLevelSchemes.map(renderSchemeCard)}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#DCE7F7] bg-white p-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F7FF] text-[#1769FF]">
                    {activeTab === 'Maharashtra Schemes' ? (
                      <Landmark className="h-5 w-5" />
                    ) : (
                      <Compass className="h-5 w-5" />
                    )}
                  </div>
                  <h3 className="mt-3 text-[16px] font-bold text-[#07152E]">
                    No schemes match your current filter
                  </h3>
                  <p className="mt-1 text-[13px] text-[#07152E]/65">
                    Try clearing your search or turning off the profile-only
                    filter to browse all available schemes.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('All');
                      setEligibleOnly(false);
                    }}
                    className="mt-4 cursor-pointer rounded-xl bg-[#1769FF] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1054D4]"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==============================================================
              5. DOCUMENT CHECKLIST VIEW (Reuses existing interactive component)
             ============================================================== */}
          {activeTab === 'Document Checklist' && (
            <div className="overflow-hidden rounded-2xl border border-[#DCE7F7] bg-white">
              <DocumentChecklistSection
                selectedSchemeId={checklistSchemeId}
                onSelectSchemeId={onSelectChecklistSchemeId}
                documentStatuses={documentStatuses}
                onToggleDocument={onToggleDocument}
              />
            </div>
          )}

          {/* ==============================================================
              6. SAVED SCHEMES VIEW
             ============================================================== */}
          {activeTab === 'Saved Schemes' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE7F7] bg-white px-5 py-4">
                <div className="text-[14px] font-semibold text-[#07152E] tabular-nums">
                  {savedSchemes.length} bookmarked{' '}
                  {savedSchemes.length === 1 ? 'scheme' : 'schemes'} saved in
                  your workspace
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectTab('Maharashtra Schemes')}
                    className="cursor-pointer rounded-lg border border-[#DCE7F7] bg-[#F7FAFF] px-3 py-1.5 text-[12.5px] font-semibold text-[#1769FF] hover:bg-[#EAF3FF]"
                  >
                    + Browse Maharashtra
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTab('Central Schemes')}
                    className="cursor-pointer rounded-lg border border-[#DCE7F7] bg-[#F7FAFF] px-3 py-1.5 text-[12.5px] font-semibold text-[#8257F5] hover:bg-[#F1EDFF]"
                  >
                    + Browse Central
                  </button>
                </div>
              </div>

              {savedSchemes.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {savedSchemes.map(renderSchemeCard)}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#DCE7F7] bg-white p-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1EDFF] text-[#8257F5]">
                    <Bookmark className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-[16px] font-bold text-[#07152E]">
                    {t.dashboard.noSavedSchemes}
                  </h3>
                  <p className="mx-auto mt-1 max-w-[440px] text-[13px] text-[#07152E]/65">
                    Bookmark Maharashtra or Central government schemes to track
                    their required documents and eligibility here.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectTab('Maharashtra Schemes')}
                      className="cursor-pointer rounded-xl bg-[#1769FF] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1054D4]"
                    >
                      Explore Maharashtra Schemes
                    </button>
                    <button
                      type="button"
                      onClick={onRestoreSampleSaved}
                      className="cursor-pointer rounded-xl border border-[#DCE7F7] bg-white px-4 py-2 text-[13px] font-semibold text-[#07152E] hover:bg-[#F7FAFF]"
                    >
                      Restore Sample Bookmarks
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==============================================================
              7. SETTINGS VIEW
             ============================================================== */}
          {activeTab === 'Settings' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                {/* Language Preference */}
                <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6">
                  <div className="flex items-center gap-2.5">
                    <Globe2 className="h-5 w-5 text-[#1769FF]" />
                    <h2 className="text-[16.5px] font-bold text-[#07152E]">
                      {t.dashboard.preferredLanguage}
                    </h2>
                  </div>
                  <p className="mt-1 text-[13px] text-[#07152E]/68">
                    {t.dashboard.settingsDesc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {(
                      ['Marathi', 'Hindi', 'English'] as SupportedLanguage[]
                    ).map((lang) => {
                      const active = language === lang;
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => {
                            onChangeLanguage(lang);
                            triggerFeedback(`Language updated to ${lang}`);
                          }}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-all ${
                            active
                              ? 'bg-gradient-to-r from-[#1769FF] to-[#8257F5] text-white shadow-[0_8px_18px_rgba(23,105,255,0.22)]'
                              : 'border border-[#DCE7F7] bg-[#FBFDFF] text-[#07152E] hover:border-[#1769FF]/40'
                          }`}
                        >
                          {lang === 'Marathi'
                            ? 'मराठी (Marathi)'
                            : lang === 'Hindi'
                              ? 'हिन्दी (Hindi)'
                              : 'English'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Display & Eligibility Preferences */}
                <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6">
                  <h2 className="text-[16.5px] font-bold text-[#07152E]">
                    Workspace & Eligibility Preferences
                  </h2>
                  <p className="mt-1 text-[13px] text-[#07152E]/68">
                    Customize how schemes and bilingual summaries appear across
                    your session.
                  </p>

                  <div className="mt-4 divide-y divide-[#EEF3FB]">
                    {(
                      [
                        {
                          key: 'prioritizeEligible',
                          title: 'Prioritize eligible schemes first',
                          desc: 'Automatically sort schemes matching your active citizen profile to the top of scheme lists.',
                        },
                        {
                          key: 'showEnglishNotes',
                          title: 'Show English scheme titles alongside regional languages',
                          desc: 'Display the official English reference name beneath Marathi or Hindi scheme headings.',
                        },
                        {
                          key: 'compactCards',
                          title: 'Compact scheme cards',
                          desc: 'Use a denser card layout to scan more Maharashtra and Central schemes at once.',
                        },
                      ] as const
                    ).map((pref) => {
                      const checked = preferences[pref.key];
                      return (
                        <div
                          key={pref.key}
                          className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-0"
                        >
                          <div>
                            <div className="text-[13.5px] font-semibold text-[#07152E]">
                              {pref.title}
                            </div>
                            <div className="mt-0.5 text-[12px] text-[#07152E]/65">
                              {pref.desc}
                            </div>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={checked}
                            onClick={() => {
                              onUpdatePreferences({
                                ...preferences,
                                [pref.key]: !checked,
                              });
                              triggerFeedback('Workspace preference saved');
                            }}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                              checked ? 'bg-[#1769FF]' : 'bg-[#D5E0F5]'
                            }`}
                          >
                            <span
                              className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm transition-transform ${
                                checked ? 'translate-x-5.5' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Local Data & Reset Actions */}
              <div className="space-y-4 lg:col-span-4">
                <div className="rounded-2xl border border-[#DCE7F7] bg-white p-6">
                  <h3 className="text-[15.5px] font-bold text-[#07152E]">
                    Session Data & Defaults
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#07152E]/65">
                    Manage your local citizen profile, document statuses, and
                    bookmarked schemes.
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDocuments();
                        triggerFeedback('Document checklist reset to defaults');
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-3.5 py-2.5 text-[13px] font-semibold text-[#07152E] transition-colors hover:border-[#1769FF]/40 hover:text-[#1769FF]"
                    >
                      <span>Reset Document Checklist</span>
                      <RotateCcw className="h-4 w-4 opacity-70" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onRestoreSampleSaved();
                        triggerFeedback('Sample saved schemes restored');
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-3.5 py-2.5 text-[13px] font-semibold text-[#07152E] transition-colors hover:border-[#8257F5]/40 hover:text-[#8257F5]"
                    >
                      <span>Restore Sample Bookmarks</span>
                      <Bookmark className="h-4 w-4 opacity-70" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateProfile(SAMPLE_PROFILES[0]);
                        triggerFeedback('Profile reset to Farmer (Pune)');
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-3.5 py-2.5 text-[13px] font-semibold text-[#07152E] transition-colors hover:border-[#1769FF]/40 hover:text-[#1769FF]"
                    >
                      <span>Reset Profile to Default</span>
                      <User className="h-4 w-4 opacity-70" />
                    </button>
                  </div>

                  {settingsFeedback && (
                    <div
                      role="status"
                      className="mt-4 rounded-xl border border-[#39C98A]/40 bg-[#EEFBF5] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#0D8F5A]"
                    >
                      {settingsFeedback}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
