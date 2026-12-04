import React from 'react';
import { ArrowRight, Globe2, Mic, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import type { SupportedLanguage } from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import { HeroAiScene3D } from './HeroAiScene3D';
import { TiltCard3D } from './TiltCard3D';

const HERO_LANGUAGE_OPTIONS: {
  id: SupportedLanguage;
  primaryLabel: string;
  secondaryLabel?: string;
}[] = [
  { id: 'Marathi', primaryLabel: 'मराठी', secondaryLabel: 'Marathi' },
  { id: 'Hindi', primaryLabel: 'हिन्दी', secondaryLabel: 'Hindi' },
  { id: 'English', primaryLabel: 'English' },
];

interface HeroSectionProps {
  language: SupportedLanguage;
  onSelectLanguage: (lang: SupportedLanguage) => void;
  onFindSchemes: () => void;
  onExploreCategories: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onSelectLanguage,
  onFindSchemes,
  onExploreCategories,
}) => {
  const { t } = useLanguage();

  const handleSelectOption = (lang: SupportedLanguage) => {
    onSelectLanguage(lang);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F7FAFF] via-[#F5F3FF]/50 to-white pt-8 pb-10 sm:pt-12 sm:pb-14"
    >
      {/* Layered Pastel Gradient Washes (Light Cyan, Soft Lavender, Electric Blue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-32 h-[440px] w-[440px] rounded-full bg-[#E8FAFF] opacity-80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-[480px] w-[520px] rounded-full bg-[#F1EDFF] opacity-85 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Composition: Bold Headline, Subtitle, 3D CTAs */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-medium text-[#07152E]/80 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-[#1769FF]" />
                <span>{t.hero.badgeLanguages}</span>
              </span>
              <span aria-hidden="true" className="text-[#07152E]/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mic className="h-4 w-4 text-[#8257F5]" />
                <span>{t.hero.badgeVoice}</span>
              </span>
              <span aria-hidden="true" className="text-[#07152E]/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#00C9B7]" />
                <span>{t.hero.badgeVerified}</span>
              </span>
            </motion.div>

            {/* Main Headline with Electric-Blue-to-Violet Gradient */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-[36px] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#07152E] sm:text-[48px] lg:text-[56px]"
            >
              <span className="block [text-wrap:balance]">
                {t.hero.headlineTop}
              </span>
              <span className="gradient-text-hero mt-2 block pb-1">
                {t.hero.headlineAccent}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mx-auto mt-5 max-w-[630px] text-[16px] leading-[1.65] font-normal text-[#07152E]/80 sm:text-[17.5px] lg:mx-0"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* 3D Raised Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <button
                type="button"
                onClick={onFindSchemes}
                className="btn-3d-primary inline-flex min-w-[204px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
              >
                <span>{t.hero.ctaFindSchemes}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreCategories}
                className="btn-3d-secondary inline-flex min-w-[196px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#DCE7F7] px-7 py-3.5 text-[15px] font-semibold text-[#07152E] hover:border-[#8257F5]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
              >
                {t.hero.ctaSchemeCategories}
              </button>
            </motion.div>

            {/* Compact Highlights & Language Switcher Cards */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
            >
              <div className="flex items-center gap-5 text-left">
                <div>
                  <div className="text-[19px] font-extrabold text-[#1769FF] tabular-nums">
                    4–5
                  </div>
                  <div className="text-[12.5px] font-medium text-[#07152E]/75">
                    {t.hero.statQuestionsLabel}
                  </div>
                </div>

                <div className="h-9 w-px bg-[#07152E]/15" aria-hidden="true" />

                <div>
                  <div className="text-[19px] font-extrabold text-[#8257F5] tabular-nums">
                    3
                  </div>
                  <div className="text-[12.5px] font-medium text-[#07152E]/75">
                    {t.hero.statLanguagesLabel}
                  </div>
                </div>
              </div>

              <div
                className="hidden h-9 w-px bg-[#07152E]/15 sm:block"
                aria-hidden="true"
              />

              <div className="flex flex-nowrap items-center gap-2.5">
                {HERO_LANGUAGE_OPTIONS.map((option) => {
                  const isSelected = language === option.id;
                  return (
                    <TiltCard3D
                      key={option.id}
                      maxTilt={10}
                      glowColor="rgba(130, 87, 245, 0.28)"
                      className={`rounded-2xl border transition-colors ${
                        isSelected
                          ? 'border-[#8257F5] bg-white shadow-[0_10px_26px_rgba(130,87,245,0.18)]'
                          : 'border-[#DCE7F7] bg-white/90 hover:border-[#1769FF]/50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectOption(option.id)}
                        aria-pressed={isSelected}
                        className="flex cursor-pointer items-center gap-2 whitespace-nowrap px-3.5 py-2 text-left"
                      >
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            isSelected ? 'bg-[#8257F5]' : 'bg-[#07152E]/25'
                          }`}
                        />
                        <span className="text-[12.5px] font-bold text-[#07152E]">
                          {option.primaryLabel}
                        </span>
                        {option.secondaryLabel && (
                          <span className="text-[11.5px] text-[#07152E]/60">
                            {option.secondaryLabel}
                          </span>
                        )}
                      </button>
                    </TiltCard3D>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Composition: Interactive Three.js 3D Shield & Network */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-[radial-gradient(circle_at_45%_45%,rgba(23,105,255,0.22),rgba(130,87,245,0.2)_48%,rgba(0,212,255,0.14)_75%,transparent_100%)] blur-2xl"
            />
            <HeroAiScene3D />
          </div>
        </div>
      </div>
    </section>
  );
};
