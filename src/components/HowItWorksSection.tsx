import React from 'react';
import { ClipboardCheck, Cpu, MessageSquareText } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard3D } from './TiltCard3D';

const STEP_STYLES = [
  {
    icon: MessageSquareText,
    nodeGradient: 'from-[#1769FF] to-[#00D4FF]',
    nodeShadow: 'shadow-[0_14px_30px_rgba(23,105,255,0.28)]',
    badgeText: 'text-[#00D4FF]',
    cardSurface:
      'border-[#1769FF]/20 bg-gradient-to-br from-[#F4F8FF] via-white to-[#E8FAFF]/60 hover:border-[#1769FF]/45',
    glowColor: 'rgba(23, 105, 255, 0.2)',
    accentText: 'text-[#1769FF]',
  },
  {
    icon: Cpu,
    nodeGradient: 'from-[#8257F5] to-[#1769FF]',
    nodeShadow: 'shadow-[0_14px_30px_rgba(130,87,245,0.28)]',
    badgeText: 'text-[#A88BFF]',
    cardSurface:
      'border-[#8257F5]/20 bg-gradient-to-br from-[#F8F5FF] via-white to-[#F1EDFF]/70 hover:border-[#8257F5]/45',
    glowColor: 'rgba(130, 87, 245, 0.22)',
    accentText: 'text-[#8257F5]',
  },
  {
    icon: ClipboardCheck,
    nodeGradient: 'from-[#39C98A] to-[#00C9B7]',
    nodeShadow: 'shadow-[0_14px_30px_rgba(57,201,138,0.28)]',
    badgeText: 'text-[#39C98A]',
    cardSurface:
      'border-[#39C98A]/22 bg-gradient-to-br from-[#F2FCF7] via-white to-[#E6FAF7]/70 hover:border-[#39C98A]/45',
    glowColor: 'rgba(57, 201, 138, 0.22)',
    accentText: 'text-[#0D8F5A]',
  },
];

export const HowItWorksSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="relative w-full bg-white pt-12 pb-18 sm:pt-14 sm:pb-22"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <span className="text-[13px] font-bold tracking-wide text-[#8257F5]">
            {t.howItWorks.eyebrow}
          </span>
          <h2 className="mt-2 text-[32px] leading-[1.18] font-extrabold tracking-tight text-[#07152E] sm:text-[40px]">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#07152E]/75">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 3D Visual Timeline */}
        <div className="relative mt-14">
          {/* Colourful Glowing Connecting Progress Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-[16%] left-[16%] hidden h-[4px] overflow-hidden rounded-full bg-[#EAF3FF] md:block"
          >
            <motion.div
              initial={{ x: '-100%' }}
              whileInView={{ x: '0%' }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#1769FF] via-[#8257F5] to-[#39C98A] shadow-[0_0_16px_rgba(130,87,245,0.45)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {t.howItWorks.steps.map((step, index) => {
              const style = STEP_STYLES[index] ?? STEP_STYLES[0];
              const Icon = style.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  {/* Connected Colourful 3D Node */}
                  <div
                    className={`relative z-10 mb-6 flex h-[74px] w-[74px] items-center justify-center rounded-2xl border border-white/90 bg-white p-1.5 ${style.nodeShadow}`}
                  >
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br ${style.nodeGradient} text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.35)]`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`absolute -top-2.5 -right-2.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#07152E] text-[11px] font-bold ${style.badgeText} tabular-nums shadow-md`}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* 3D Tilt Step Card */}
                  <TiltCard3D
                    maxTilt={6}
                    glowColor={style.glowColor}
                    className={`h-full w-full rounded-[24px] border p-6 text-center shadow-[0_14px_36px_rgba(7,21,46,0.055)] transition-colors ${style.cardSurface}`}
                  >
                    <div
                      className={`text-[11.5px] font-bold tracking-wide uppercase ${style.accentText}`}
                    >
                      {t.howItWorks.stepPrefix} {step.number}
                    </div>
                    <h3 className="mt-1.5 text-[18.5px] leading-[1.3] font-bold text-[#07152E]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#07152E]/75">
                      {step.description}
                    </p>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
