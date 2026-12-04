import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  CheckCircle2,
  FileCheck2,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SCHEME_CATEGORIES,
  WELFARE_SCHEMES,
  type DocumentStatus,
  type SchemeDocument,
  type SupportedLanguage,
} from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import { DocumentVerifyScene3D } from './DocumentVerifyScene3D';
import { TiltCard3D } from './TiltCard3D';

const NEXT_STEPS_COPY: Record<
  SupportedLanguage,
  {
    heading: string;
    ctaLabel: string;
    availablePrefix: string;
    availableEmpty: string;
    missingPrefix: string;
    missingEmpty: string;
    requiredPrefix: string;
    requiredAllReady: string;
    requiredEmpty: string;
  }
> = {
  English: {
    heading: 'Your Next Steps',
    ctaLabel: 'Review Document Checklist',
    availablePrefix: 'Ready to submit:',
    availableEmpty: 'Mark documents you already have as Available in the checklist above.',
    missingPrefix: 'Arrange next:',
    missingEmpty: 'No missing documents for this scheme right now.',
    requiredPrefix: 'Obtain or complete:',
    requiredAllReady: 'All listed documents are marked available for this scheme.',
    requiredEmpty: 'No additional required documents pending right now.',
  },
  Marathi: {
    heading: 'तुमची पुढील पावले',
    ctaLabel: 'कागदपत्र यादी तपासा',
    availablePrefix: 'तयार कागदपत्रे:',
    availableEmpty: 'तुमच्याकडे असलेली कागदपत्रे वरील यादीत उपलब्ध म्हणून नोंदवा.',
    missingPrefix: 'प्रथम मिळवा:',
    missingEmpty: 'या योजनेसाठी सध्या कोणतेही कागदपत्र गहाळ नाही.',
    requiredPrefix: 'पूर्ण किंवा प्राप्त करा:',
    requiredAllReady: 'या योजनेसाठी सूचीतील सर्व कागदपत्रे उपलब्ध आहेत.',
    requiredEmpty: 'सध्या कोणतेही अतिरिक्त आवश्यक कागदपत्र प्रलंबित नाही.',
  },
  Hindi: {
    heading: 'आपके अगले कदम',
    ctaLabel: 'दस्तावेज़ सूची देखें',
    availablePrefix: 'तैयार दस्तावेज़:',
    availableEmpty: 'ऊपर दी गई सूची में अपने पास मौजूद दस्तावेज़ों को उपलब्ध चिह्नित करें।',
    missingPrefix: 'पहले व्यवस्था करें:',
    missingEmpty: 'इस योजना के लिए अभी कोई अनुपलब्ध दस्तावेज़ नहीं है।',
    requiredPrefix: 'प्राप्त या पूर्ण करें:',
    requiredAllReady: 'इस योजना के सभी सूचीबद्ध दस्तावेज़ उपलब्ध चिह्नित हैं।',
    requiredEmpty: 'अभी कोई अतिरिक्त आवश्यक दस्तावेज़ लंबित नहीं है।',
  },
};

interface DocumentChecklistSectionProps {
  selectedSchemeId: string;
  onSelectSchemeId: (id: string) => void;
  documentStatuses: Record<string, DocumentStatus>;
  onToggleDocument: (docId: string) => void;
}

interface ChecklistDocumentCardProps {
  doc: SchemeDocument;
  docIndex: number;
  status: DocumentStatus;
  statusLabel: string;
  name: string;
  note: string;
  obtainLabel: string;
  whereToGet: string;
  isJustUpdated: boolean;
  onToggle: (docId: string) => void;
}

const ChecklistDocumentCard: React.FC<ChecklistDocumentCardProps> = ({
  doc,
  docIndex,
  status,
  statusLabel,
  name,
  note,
  obtainLabel,
  whereToGet,
  isJustUpdated,
  onToggle,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [hoverState, setHoverState] = useState({
    active: false,
    pressed: false,
    rx: 0,
    ry: 0,
    sx: 50,
    sy: 50,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHoverState((prev) => ({ ...prev, active: true }));
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const maxTilt = 5.5;
    const ry = Number(((px - 0.5) * (maxTilt * 2)).toFixed(2));
    const rx = Number(((0.5 - py) * (maxTilt * 2)).toFixed(2));

    setHoverState((prev) => ({
      ...prev,
      active: true,
      rx,
      ry,
      sx: Math.round(px * 100),
      sy: Math.round(py * 100),
    }));
  };

  const handleMouseLeave = () => {
    setHoverState({
      active: false,
      pressed: false,
      rx: 0,
      ry: 0,
      sx: 50,
      sy: 50,
    });
  };

  const transformStyle = hoverState.active
    ? `perspective(960px) rotateX(${hoverState.rx}deg) rotateY(${hoverState.ry}deg) translateY(-5px) translateZ(14px) scale(${hoverState.pressed ? 0.985 : 1})`
    : `perspective(960px) rotateX(0deg) rotateY(0deg) translateY(0px) translateZ(0px) scale(${hoverState.pressed ? 0.985 : 1})`;

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onToggle(doc.id)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={() => setHoverState((prev) => ({ ...prev, pressed: true }))}
      onPointerUp={() => setHoverState((prev) => ({ ...prev, pressed: false }))}
      onPointerCancel={() =>
        setHoverState((prev) => ({ ...prev, pressed: false }))
      }
      style={{
        transform: transformStyle,
        transformStyle: 'preserve-3d',
        transition: hoverState.active
          ? 'transform 95ms ease-out, box-shadow 220ms ease, border-color 220ms ease'
          : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 240ms ease, border-color 240ms ease',
      }}
      className={`relative flex w-full cursor-pointer flex-col justify-between gap-3 overflow-hidden rounded-2xl border bg-white/90 p-4 text-left backdrop-blur-md sm:flex-row sm:items-center ${
        isJustUpdated
          ? 'border-[#39C98A] ring-2 ring-[#39C98A]/35 shadow-[0_14px_32px_rgba(57,201,138,0.18)]'
          : hoverState.active
            ? 'border-[#8257F5]/45 shadow-[0_20px_40px_rgba(23,105,255,0.13),0_8px_18px_rgba(7,21,46,0.06)]'
            : 'border-[#DCE7F7] shadow-[0_8px_22px_rgba(7,21,46,0.05),inset_0_1px_0_rgba(255,255,255,0.9)]'
      }`}
    >
      {/* Subtle 3D Blue-Lavender Surface Spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        style={{
          opacity: hoverState.active ? 1 : 0,
          background: `radial-gradient(300px circle at ${hoverState.sx}% ${hoverState.sy}%, rgba(23, 105, 255, 0.1), rgba(130, 87, 245, 0.06) 50%, transparent 75%)`,
        }}
      />

      <div className="relative z-10 flex items-start gap-3">
        <span
          className="checklist-icon-float mt-0.5 shrink-0"
          style={{ animationDelay: `${docIndex * 260}ms` }}
        >
          <span key={status} className="checklist-status-pop inline-flex">
            {status === 'Available' ? (
              <CheckCircle2 className="h-5 w-5 text-[#39C98A]" />
            ) : status === 'Missing' ? (
              <AlertCircle className="h-5 w-5 text-[#FF6685]" />
            ) : (
              <FileText className="h-5 w-5 text-[#FF9F43]" />
            )}
          </span>
        </span>

        <div>
          <div className="text-[14.5px] font-bold text-[#07152E]">{name}</div>
          <div className="mt-0.5 text-[12.5px] text-[#07152E]/70">{note}</div>
          <div className="mt-1 text-[11.5px] font-semibold text-[#1769FF]">
            {obtainLabel} {whereToGet}
          </div>
        </div>
      </div>

      <span
        key={status}
        className={`checklist-status-pop relative z-10 shrink-0 self-start rounded-full px-3.5 py-1 text-[12px] font-bold shadow-[0_2px_8px_rgba(7,21,46,0.06)] transition-colors duration-300 sm:self-center ${
          status === 'Available'
            ? 'bg-[#EAFBF3] text-[#0D8F5A]'
            : status === 'Missing'
              ? 'bg-[#FFF0F3] text-[#D6335C]'
              : 'bg-[#FFF5EB] text-[#C8640A]'
        }`}
      >
        {statusLabel}
      </span>
    </button>
  );
};

export const DocumentChecklistSection: React.FC<
  DocumentChecklistSectionProps
> = ({
  selectedSchemeId,
  onSelectSchemeId,
  documentStatuses,
  onToggleDocument,
}) => {
  const {
    language,
    t,
    getSchemeText,
    getDocText,
    getCategoryName,
    formatLevel,
    formatDocStatus,
  } = useLanguage();
  const nextStepsCopy = NEXT_STEPS_COPY[language] ?? NEXT_STEPS_COPY.English;
  const sectionRef = useRef<HTMLElement>(null);
  const checklistListRef = useRef<HTMLDivElement>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const reviewHighlightTimerRef = useRef<number | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [lastUpdatedDocId, setLastUpdatedDocId] = useState<string | null>(null);
  const [highlightChecklist, setHighlightChecklist] = useState(false);
  const [animatedPercent, setAnimatedPercent] = useState(0);

  const activeScheme =
    WELFARE_SCHEMES.find((s) => s.id === selectedSchemeId) ?? WELFARE_SCHEMES[0];
  const schemeText = getSchemeText(activeScheme);

  const totalCount = activeScheme.documents.length || 1;
  const availableDocs = activeScheme.documents.filter(
    (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Available'
  );
  const missingDocs = activeScheme.documents.filter(
    (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Missing'
  );
  const requiredDocs = activeScheme.documents.filter(
    (d) => (documentStatuses[d.id] ?? d.defaultStatus) === 'Required'
  );
  const availableCount = availableDocs.length;
  const missingCount = missingDocs.length;
  const requiredCount = requiredDocs.length;

  const readinessPercent = Math.round((availableCount / totalCount) * 100);

  const availableNames = availableDocs.map((d) => getDocText(d).name).join(', ');
  const missingNames = missingDocs.map((d) => getDocText(d).name).join(', ');
  const requiredNames = requiredDocs.map((d) => getDocText(d).name).join(', ');

  const nextStepItems = [
    {
      stepNumber: '01',
      statusKey: 'available' as const,
      title: t.checklist.available,
      count: availableCount,
      detail:
        availableCount > 0
          ? `${nextStepsCopy.availablePrefix} ${availableNames}`
          : nextStepsCopy.availableEmpty,
      icon: CheckCircle2,
      badgeClass:
        'border-[#39C98A]/40 bg-[#EAFBF3] text-[#0D8F5A] shadow-[0_6px_14px_rgba(57,201,138,0.16)]',
      countClass: 'text-[#0D8F5A]',
      rowClass: 'border-[#39C98A]/20 bg-[#F4FDF9]/90 hover:border-[#39C98A]/45',
    },
    {
      stepNumber: '02',
      statusKey: 'missing' as const,
      title: t.checklist.missing,
      count: missingCount,
      detail:
        missingCount > 0
          ? `${nextStepsCopy.missingPrefix} ${missingNames}`
          : nextStepsCopy.missingEmpty,
      icon: AlertCircle,
      badgeClass:
        'border-[#FF6685]/35 bg-[#FFF0F3] text-[#D6335C] shadow-[0_6px_14px_rgba(255,102,133,0.14)]',
      countClass: 'text-[#D6335C]',
      rowClass: 'border-[#DCE7F7] bg-white/85 hover:border-[#8257F5]/35',
    },
    {
      stepNumber: '03',
      statusKey: 'required' as const,
      title: t.checklist.required,
      count: requiredCount,
      detail:
        requiredCount > 0
          ? `${nextStepsCopy.requiredPrefix} ${requiredNames}`
          : availableCount === totalCount
            ? nextStepsCopy.requiredAllReady
            : nextStepsCopy.requiredEmpty,
      icon: FileText,
      badgeClass:
        'border-[#8257F5]/30 bg-[#F3EEFF] text-[#6D42E5] shadow-[0_6px_14px_rgba(130,87,245,0.15)]',
      countClass: 'text-[#C8640A]',
      rowClass: 'border-[#DCE7F7] bg-white/85 hover:border-[#1769FF]/35',
    },
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;
    const timer = window.setTimeout(() => {
      setAnimatedPercent(readinessPercent);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hasEntered, readinessPercent]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      if (reviewHighlightTimerRef.current !== null) {
        window.clearTimeout(reviewHighlightTimerRef.current);
      }
    };
  }, []);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Number((nx * 18).toFixed(2)),
      y: Number((ny * 14).toFixed(2)),
    });
  };

  const handleSectionMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleDocumentClick = (docId: string) => {
    onToggleDocument(docId);
    setLastUpdatedDocId(docId);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setLastUpdatedDocId((prev) => (prev === docId ? null : prev));
    }, 520);
  };

  const handleReviewChecklist = () => {
    const targetEl = checklistListRef.current;
    if (targetEl) {
      const top = Math.max(
        0,
        targetEl.getBoundingClientRect().top + window.scrollY - 96
      );
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setHighlightChecklist(true);
    if (reviewHighlightTimerRef.current !== null) {
      window.clearTimeout(reviewHighlightTimerRef.current);
    }
    reviewHighlightTimerRef.current = window.setTimeout(() => {
      setHighlightChecklist(false);
    }, 1100);
  };

  return (
    <section
      ref={sectionRef}
      id="document-checklist"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F4F7FF] to-[#F3F0FF]/65 py-18 sm:py-22"
    >
      {/* Subtle Decorative Parallax Light-Blue & Lavender Ambient Layers */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="pointer-events-none absolute -top-12 -left-16 h-[340px] w-[340px] rounded-full bg-[#E8FAFF]/90 blur-3xl"
      />
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${-parallax.x * 1.15}px, ${-parallax.y * 1.15}px, 0)`,
          transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="pointer-events-none absolute -right-16 -bottom-12 h-[360px] w-[360px] rounded-full bg-[#EFEAFF]/90 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Main Checklist Container with Fade-In + Upward Entrance & Layered 3D Depth */}
        <div
          className={`relative transition-all duration-700 ${
            hasEntered
              ? 'checklist-panel-enter opacity-100'
              : 'translate-y-7 opacity-0'
          }`}
        >
          {/* Back Layered Depth Plates */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-5 -bottom-4 hidden rounded-[32px] border border-[#8257F5]/14 bg-[#F1EDFF]/55 shadow-[0_14px_32px_rgba(7,21,46,0.04)] sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 top-2.5 -bottom-2 hidden rounded-[30px] border border-[#1769FF]/16 bg-[#F4F8FF]/90 shadow-[0_16px_38px_rgba(23,105,255,0.06)] sm:block"
          />

          <div className="relative rounded-[30px] border border-[#DCE7F7] bg-white/95 p-6 shadow-[0_24px_64px_rgba(23,105,255,0.09),0_8px_24px_rgba(7,21,46,0.05),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:p-10">
            {/* Row 1: Controls & Readiness Summary (Left) + Interactive Document Cards (Right) */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-[13px] font-bold tracking-wide text-[#1769FF]">
                  {t.checklist.eyebrow}
                </span>
                <h2 className="mt-2 text-[28px] leading-[1.2] font-extrabold tracking-tight text-[#07152E] sm:text-[34px]">
                  {t.checklist.heading}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#07152E]/75">
                  {t.checklist.description}
                </p>

                <div className="mt-6">
                  <label className="block text-[12.5px] font-semibold text-[#07152E]/75">
                    {t.checklist.selectLabel}
                    <select
                      value={activeScheme.id}
                      onChange={(e) => onSelectSchemeId(e.target.value)}
                      className="mt-1.5 w-full cursor-pointer rounded-xl border border-[#DCE7F7] bg-[#F5F8FF] px-3.5 py-2.5 text-[14px] font-semibold text-[#07152E] shadow-[0_2px_8px_rgba(7,21,46,0.03)] transition-all duration-200 outline-none hover:border-[#1769FF]/55 focus:border-[#1769FF] focus:shadow-[0_0_0_3px_rgba(23,105,255,0.16)]"
                    >
                      {SCHEME_CATEGORIES.map((cat) => {
                        const catSchemes = WELFARE_SCHEMES.filter(
                          (s) => s.category === cat.name
                        );
                        if (catSchemes.length === 0) return null;
                        return (
                          <optgroup
                            key={cat.name}
                            label={`${getCategoryName(cat.name)} (${catSchemes.length})`}
                          >
                            {catSchemes.map((s) => {
                              const sText = getSchemeText(s);
                              return (
                                <option key={s.id} value={s.id}>
                                  {sText.displayName} ({formatLevel(s.level)})
                                </option>
                              );
                            })}
                          </optgroup>
                        );
                      })}
                    </select>
                  </label>
                </div>

                {/* Animated Document Readiness Progress Bar (0 -> readinessPercent%) */}
                <div className="mt-5 rounded-2xl border border-[#DCE7F7] bg-gradient-to-br from-[#F4F8FF] via-white to-[#F2EEFF]/70 p-4 shadow-[0_10px_24px_rgba(23,105,255,0.07)]">
                  <div className="flex items-center justify-between text-[12.5px] font-bold">
                    <span className="text-[#07152E]">
                      {t.checklist.readinessLabel}
                    </span>
                    <span
                      key={`${activeScheme.id}-${readinessPercent}`}
                      className="checklist-status-pop text-[#1769FF] tabular-nums"
                    >
                      {animatedPercent}% {t.checklist.readySuffix} (
                      {availableCount}/{totalCount})
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E5EDFA] shadow-inner">
                    <div
                      style={{
                        width: `${animatedPercent}%`,
                        transition:
                          'width 850ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#1769FF] via-[#6067FA] to-[#39C98A] shadow-[0_0_12px_rgba(23,105,255,0.35)]"
                    >
                      <span
                        aria-hidden="true"
                        className="checklist-bar-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* 3 Semantic Status Tiles with Entrance Animation, Lift & Shadow Transition */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="checklist-stat-card checklist-stat-available rounded-2xl border border-[#39C98A]/35 bg-[#EAFBF3] p-3.5 text-center shadow-[0_10px_22px_rgba(57,201,138,0.14),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  >
                    <div
                      key={`avail-${availableCount}`}
                      className="checklist-status-pop text-[22px] font-extrabold text-[#0D8F5A] tabular-nums"
                    >
                      {availableCount}
                    </div>
                    <div className="text-[11.5px] font-bold text-[#07152E]">
                      {t.checklist.available}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="checklist-stat-card checklist-stat-missing rounded-2xl border border-[#FF6685]/35 bg-[#FFF0F3] p-3.5 text-center shadow-[0_10px_22px_rgba(255,102,133,0.14),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  >
                    <div
                      key={`miss-${missingCount}`}
                      className="checklist-status-pop text-[22px] font-extrabold text-[#D6335C] tabular-nums"
                    >
                      {missingCount}
                    </div>
                    <div className="text-[11.5px] font-bold text-[#07152E]">
                      {t.checklist.missing}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="checklist-stat-card checklist-stat-required rounded-2xl border border-[#FF9F43]/35 bg-[#FFF5EB] p-3.5 text-center shadow-[0_10px_22px_rgba(255,159,67,0.14),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  >
                    <div
                      key={`req-${requiredCount}`}
                      className="checklist-status-pop text-[22px] font-extrabold text-[#C8640A] tabular-nums"
                    >
                      {requiredCount}
                    </div>
                    <div className="text-[11.5px] font-bold text-[#07152E]">
                      {t.checklist.required}
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Right Interactive Glassmorphic 3D Document Cards */}
              <div
                ref={checklistListRef}
                className={`rounded-2xl border bg-gradient-to-br from-[#F7FAFF] via-white to-[#F5F2FF]/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_22px_rgba(7,21,46,0.03)] transition-all duration-300 sm:p-6 lg:col-span-7 ${
                  highlightChecklist
                    ? 'border-[#1769FF]/55 ring-2 ring-[#1769FF]/25'
                    : 'border-[#DCE7F7]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE7F7] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="checklist-icon-float shrink-0">
                      <FileCheck2 className="h-5 w-5 text-[#1769FF]" />
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.h3
                        key={activeScheme.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24 }}
                        className="text-[16px] font-bold text-[#07152E]"
                      >
                        {schemeText.displayName}
                      </motion.h3>
                    </AnimatePresence>
                  </div>
                  <span className="text-[12px] font-medium text-[#07152E]/65">
                    {t.checklist.clickToUpdate}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScheme.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-4 space-y-3"
                  >
                    {activeScheme.documents.map((doc, idx) => {
                      const status =
                        documentStatuses[doc.id] ?? doc.defaultStatus;
                      const docText = getDocText(doc);
                      return (
                        <ChecklistDocumentCard
                          key={doc.id}
                          doc={doc}
                          docIndex={idx}
                          status={status}
                          statusLabel={formatDocStatus(status)}
                          name={docText.name}
                          note={docText.note}
                          obtainLabel={t.checklist.obtainAt}
                          whereToGet={docText.whereToGet}
                          isJustUpdated={lastUpdatedDocId === doc.id}
                          onToggle={handleDocumentClick}
                        />
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Row 2: Existing 3D Document Illustration (Left) & Dynamic "Your Next Steps" Panel (Right) */}
            <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Left: Existing Interactive Three.js Document Verification Scene */}
              <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#DCE7F7]/85 bg-gradient-to-br from-[#F4F8FF]/90 via-white/85 to-[#F1EDFF]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_26px_rgba(23,105,255,0.06)] lg:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(23,105,255,0.12),rgba(130,87,245,0.1)_55%,transparent_80%)] blur-xl"
                />
                <DocumentVerifyScene3D className="h-[220px] sm:h-[245px] lg:h-full lg:min-h-[268px]" />
              </div>

              {/* Right: Dynamic "Your Next Steps" Panel matching height on desktop */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <TiltCard3D
                  maxTilt={2.5}
                  glowColor="rgba(130, 87, 245, 0.16)"
                  className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7F7] bg-gradient-to-br from-white via-[#F6F9FF] to-[#F2EEFF]/80 p-5 shadow-[0_14px_34px_rgba(23,105,255,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] sm:p-6"
                >
                  {/* Subtle Top Depth Reflection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(130,87,245,0.14),rgba(57,201,138,0.06)_55%,transparent_75%)] blur-2xl"
                  />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE7F7]/80 pb-3.5">
                    <div className="min-w-0">
                      <h3 className="text-[16.5px] font-extrabold tracking-tight text-[#07152E]">
                        {nextStepsCopy.heading}
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12px] font-medium text-[#07152E]/65">
                        <span className="truncate">{schemeText.displayName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#0D8F5A] tabular-nums">
                          {availableCount}/{totalCount} {t.checklist.readySuffix}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReviewChecklist}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1769FF]/25 bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#1769FF] shadow-[0_4px_12px_rgba(23,105,255,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8257F5]/45 hover:bg-[#F4F8FF] hover:shadow-[0_8px_18px_rgba(23,105,255,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                    >
                      <span>{nextStepsCopy.ctaLabel}</span>
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Three Compact Numbered Steps with Icons & Connecting Line */}
                  <div className="relative z-10 mt-4 flex-1">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 bottom-5 left-[19px] w-px bg-gradient-to-b from-[#39C98A]/60 via-[#8257F5]/40 to-[#1769FF]/45"
                    />
                    <div className="space-y-3">
                      {nextStepItems.map((step, index) => {
                        const StepIcon = step.icon;
                        return (
                          <motion.div
                            key={`${activeScheme.id}-${step.statusKey}`}
                            initial={{ opacity: 0, x: 8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{
                              duration: 0.34,
                              delay: index * 0.07,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="relative flex items-start gap-3.5"
                          >
                            {/* Numbered Step Node */}
                            <div
                              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${step.badgeClass}`}
                            >
                              <StepIcon className="h-4.5 w-4.5" />
                              <span className="absolute -right-1.5 -bottom-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white bg-[#07152E] text-[9.5px] font-bold text-white tabular-nums shadow-sm">
                                {step.stepNumber}
                              </span>
                            </div>

                            {/* Step Content */}
                            <div
                              className={`min-w-0 flex-1 rounded-xl border px-3.5 py-2.5 transition-colors duration-200 ${step.rowClass}`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[13px] font-bold text-[#07152E]">
                                  {step.title}
                                </span>
                                <span
                                  className={`text-[12px] font-extrabold tabular-nums ${step.countClass}`}
                                >
                                  {step.count}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#07152E]/72">
                                {step.detail}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
