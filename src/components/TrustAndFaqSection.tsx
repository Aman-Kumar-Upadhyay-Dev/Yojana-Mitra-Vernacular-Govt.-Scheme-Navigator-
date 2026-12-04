import React, { useState } from 'react';
import {
  CalendarCheck2,
  ChevronDown,
  DatabaseZap,
  ExternalLink,
  FileSearch,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard3D } from './TiltCard3D';
import { TrustShieldScene3D } from './TrustShieldScene3D';

const PILLAR_STYLES = [
  {
    icon: ExternalLink,
    iconGradient: 'from-[#1769FF] to-[#00D4FF]',
    iconShadow: 'shadow-[0_12px_24px_rgba(23,105,255,0.24)]',
    cardSurface:
      'border-[#1769FF]/18 bg-gradient-to-br from-[#F2F7FF] via-white to-[#E8FAFF]/75 hover:border-[#1769FF]/45',
    glowColor: 'rgba(23, 105, 255, 0.2)',
  },
  {
    icon: FileSearch,
    iconGradient: 'from-[#8257F5] to-[#1769FF]',
    iconShadow: 'shadow-[0_12px_24px_rgba(130,87,245,0.24)]',
    cardSurface:
      'border-[#8257F5]/18 bg-gradient-to-br from-[#F7F4FF] via-white to-[#F1EDFF]/80 hover:border-[#8257F5]/45',
    glowColor: 'rgba(130, 87, 245, 0.22)',
  },
  {
    icon: CalendarCheck2,
    iconGradient: 'from-[#00C9B7] to-[#00D4FF]',
    iconShadow: 'shadow-[0_12px_24px_rgba(0,201,183,0.24)]',
    cardSurface:
      'border-[#00C9B7]/20 bg-gradient-to-br from-[#ECFCFA] via-white to-[#E8FAFF]/75 hover:border-[#00C9B7]/50',
    glowColor: 'rgba(0, 201, 183, 0.22)',
  },
  {
    icon: Lock,
    iconGradient: 'from-[#39C98A] to-[#00C9B7]',
    iconShadow: 'shadow-[0_12px_24px_rgba(57,201,138,0.24)]',
    cardSurface:
      'border-[#39C98A]/20 bg-gradient-to-br from-[#EFFCF6] via-white to-[#E6FAF7]/75 hover:border-[#39C98A]/50',
    glowColor: 'rgba(57, 201, 138, 0.22)',
  },
  {
    icon: DatabaseZap,
    iconGradient: 'from-[#FF9F43] to-[#FF7A2F]',
    iconShadow: 'shadow-[0_12px_24px_rgba(255,159,67,0.24)]',
    cardSurface:
      'border-[#FF9F43]/22 bg-gradient-to-br from-[#FFF6EE] via-white to-[#F7F4FF]/70 hover:border-[#FF9F43]/50',
    glowColor: 'rgba(255, 159, 67, 0.22)',
  },
];

export const TrustAndFaqSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <>
      {/* Trust & Transparency — Light Blue, White & Lavender Theme with Three.js 3D Shield */}
      <section
        id="trust-and-transparency"
        aria-labelledby="trust-heading"
        className="trust-gradient-flow relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-[#F3EFFF]/75 to-[#EAF6FF] py-18 text-[#07152E] sm:py-22"
      >
        {/* Softly Animated Light-Blue, Cyan & Lavender Ambient Glows */}
        <div
          aria-hidden="true"
          className="trust-orb-drift pointer-events-none absolute -top-16 -left-24 h-[420px] w-[420px] rounded-full bg-[#DCEEFF]/75 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="trust-orb-drift pointer-events-none absolute top-24 -right-20 h-[440px] w-[440px] rounded-full bg-[#EAE2FF]/80 blur-[120px]"
          style={{ animationDelay: '-4.5s' }}
        />
        <div
          aria-hidden="true"
          className="trust-orb-drift pointer-events-none absolute bottom-10 left-1/3 h-[340px] w-[380px] rounded-full bg-[#E3FAFF]/70 blur-[110px]"
          style={{ animationDelay: '-8s' }}
        />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Smooth Reveal Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[720px] text-center"
          >
            <span className="text-[13px] font-bold tracking-wide text-[#8257F5]">
              {t.trustAndFaq.trustEyebrow}
            </span>
            <h2
              id="trust-heading"
              className="mt-2 text-[30px] leading-[1.18] font-extrabold tracking-tight text-[#07152E] sm:text-[38px]"
            >
              {t.trustAndFaq.trustHeading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#07152E]/75">
              {t.trustAndFaq.trustSubtitle}
            </p>
          </motion.div>

          {/* Interactive Three.js 3D Trust & Verification Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.58, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-6 bottom-6 mx-auto max-w-[440px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(23,105,255,0.16),rgba(130,87,245,0.14)_48%,rgba(0,212,255,0.1)_74%,transparent_100%)] blur-2xl"
            />
            <TrustShieldScene3D />
          </motion.div>

          {/* Six Information Cards with Staggered Entrance, 3D Tilt & Hover Lift */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.trustAndFaq.pillars.map((pillar, idx) => {
              const style = PILLAR_STYLES[idx] ?? PILLAR_STYLES[0];
              const Icon = style.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="h-full"
                >
                  <TiltCard3D
                    maxTilt={6.5}
                    glowColor={style.glowColor}
                    className={`group h-full rounded-[24px] border p-6 shadow-[0_14px_34px_rgba(7,21,46,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(23,105,255,0.13)] ${style.cardSurface}`}
                  >
                    <div
                      className={`trust-icon-float flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${style.iconGradient} text-white ${style.iconShadow} shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-110`}
                      style={{ animationDelay: `${idx * 0.25}s` }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-[16.5px] font-bold text-[#07152E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#07152E]/75">
                      {pillar.description}
                    </p>
                  </TiltCard3D>
                </motion.div>
              );
            })}

            {/* 6th Card: Official Government Links Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: 5 * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <TiltCard3D
                maxTilt={6.5}
                glowColor="rgba(130, 87, 245, 0.22)"
                className="group h-full rounded-[24px] border border-[#8257F5]/22 bg-gradient-to-br from-[#F3F0FF] via-white to-[#EAF4FF]/80 p-6 shadow-[0_14px_34px_rgba(7,21,46,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8257F5]/50 hover:shadow-[0_24px_48px_rgba(130,87,245,0.14)]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="trust-icon-float flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#39C98A] to-[#00C9B7] text-white shadow-[0_10px_22px_rgba(57,201,138,0.25)] transition-transform duration-300 group-hover:scale-110"
                    style={{ animationDelay: '1.25s' }}
                  >
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-[15px] font-bold text-[#07152E]">
                    {t.trustAndFaq.portalsTitle}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#07152E]/75">
                  {t.trustAndFaq.portalsSubtitle}
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2">
                  {t.trustAndFaq.portals.map((portal) => (
                    <a
                      key={portal.label}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#DCE7F7] bg-[#F5F8FF]/85 px-3.5 py-2 text-[12.5px] font-semibold text-[#07152E] transition-colors hover:border-[#1769FF]/50 hover:bg-[#EAF3FF] hover:text-[#1769FF]"
                    >
                      <span>{portal.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#1769FF]" />
                    </a>
                  ))}
                </div>
              </TiltCard3D>
            </motion.div>
          </div>

          {/* Clear Authority Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group mt-7 flex items-start gap-4 rounded-2xl border-[1.5px] border-[#8257F5]/45 bg-gradient-to-r from-[#EEE9FF]/95 via-[#EEF3FF]/95 to-[#E6F1FF]/95 p-5 shadow-[0_14px_34px_rgba(130,87,245,0.12),0_4px_14px_rgba(23,105,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8257F5]/70 hover:shadow-[0_20px_44px_rgba(130,87,245,0.18),0_6px_18px_rgba(23,105,255,0.1)]"
          >
            <div className="relative mt-0.5 flex shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#F59E0B]/28 blur-[7px] transition-all duration-300 group-hover:bg-[#F59E0B]/40"
              />
              <ShieldAlert className="relative h-[25px] w-[25px] text-[#E07A00] drop-shadow-[0_0_8px_rgba(245,158,11,0.52)] transition-transform duration-300 group-hover:scale-105" />
            </div>
            <p className="text-[14.5px] leading-[1.72] text-[#07152E]/85 sm:text-[15px]">
              <strong className="font-extrabold tracking-[0.01em] text-[#4E2CC7]">
                {t.trustAndFaq.disclaimerLabel}
              </strong>{' '}
              {t.trustAndFaq.disclaimerBody}
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs — Light Blue, White & Lavender Glass Theme */}
      <section
        id="faqs"
        aria-labelledby="faqs-heading"
        className="relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#F7FAFF] via-[#F4F0FF]/55 to-white py-18 text-[#07152E] sm:py-22"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -left-24 h-[360px] w-[360px] rounded-full bg-[#E8FAFF]/85 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-12 h-[380px] w-[380px] rounded-full bg-[#F1EDFF]/90 blur-[115px]"
        />

        <div className="relative mx-auto max-w-[880px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <span className="text-[13px] font-bold tracking-wide text-[#8257F5]">
              {t.trustAndFaq.faqEyebrow}
            </span>
            <h2
              id="faqs-heading"
              className="mt-2 text-[30px] leading-[1.18] font-extrabold tracking-tight text-[#07152E] sm:text-[38px]"
            >
              {t.trustAndFaq.faqHeading}
            </h2>
          </motion.div>

          <div className="mt-9 space-y-3.5">
            {t.trustAndFaq.faqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-2xl border backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 ${
                    isOpen
                      ? 'border-[#8257F5]/40 bg-white/95 shadow-[0_18px_40px_rgba(23,105,255,0.1)]'
                      : 'border-[#DCE7F7] bg-white/85 shadow-[0_10px_28px_rgba(7,21,46,0.05)] hover:border-[#1769FF]/40 hover:shadow-[0_16px_36px_rgba(23,105,255,0.09)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                  >
                    <span className="text-[15.5px] font-bold text-[#07152E]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                        isOpen
                          ? 'bg-gradient-to-br from-[#1769FF] to-[#8257F5] text-white shadow-[0_4px_12px_rgba(23,105,255,0.28)]'
                          : 'bg-[#F2F6FF] text-[#1769FF]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#DCE7F7]/80 px-5 pt-3.5 pb-4.5 text-[14.5px] leading-relaxed text-[#334155]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
