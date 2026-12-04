import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { CtaConversationScene3D } from './CtaConversationScene3D';
import type { NavSectionId } from './Navbar';
import { ShieldLogo } from './ShieldLogo';

interface FinalCtaFooterProps {
  onDiscoverSchemes: () => void;
  onNavigate: (sectionId: NavSectionId) => void;
  showCtaBanner?: boolean;
  variant?: 'default' | 'peacock';
}

export const FinalCtaFooter: React.FC<FinalCtaFooterProps> = ({
  onDiscoverSchemes,
  showCtaBanner = true,
  variant = 'default',
}) => {
  const isPeacock = variant === 'peacock';
  const { t } = useLanguage();

  return (
    <>
      {showCtaBanner && (
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F3F6FF] to-[#EFEAFF]/80 py-16 text-[#07152E] sm:py-22">
          {/* Soft Blue, Cyan & Lavender Ambient Washes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/4 h-[340px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCEEFF]/80 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-1/4 h-[340px] w-[480px] -translate-y-1/2 rounded-full bg-[#EAE2FF]/85 blur-[120px]"
          />

          <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[32px] border border-white/90 bg-white/75 px-6 py-12 shadow-[0_26px_70px_rgba(23,105,255,0.11),0_8px_24px_rgba(7,21,46,0.05),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:px-12 lg:py-14"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* CTA Copy & Action Buttons */}
                <div className="text-center lg:col-span-7 lg:text-left">
                  <h2 className="mx-auto max-w-[680px] text-[30px] leading-[1.15] font-extrabold tracking-tight text-[#07152E] sm:text-[42px] lg:mx-0">
                    {t.footer.ctaHeadlineStart}
                    <span className="gradient-text-hero">
                      {t.footer.ctaHeadlineAccent}
                    </span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-[580px] text-[15.5px] leading-relaxed text-[#07152E]/78 sm:text-[17px] lg:mx-0">
                    {t.footer.ctaSubtitle}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                    <button
                      type="button"
                      onClick={onDiscoverSchemes}
                      className="btn-3d-primary inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 text-[15.5px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                    >
                      <span>{t.footer.ctaPrimary}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Lightweight Three.js 3D Conversation & Verification Visual */}
                <div className="relative lg:col-span-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(23,105,255,0.16),rgba(130,87,245,0.15)_52%,rgba(0,212,255,0.1)_78%,transparent_100%)] blur-2xl"
                  />
                  <CtaConversationScene3D />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer
        className={
          isPeacock
            ? 'border-t border-[#EAF3F2]/12 bg-[#0D273B] text-[#EAF3F2]/80'
            : 'border-t border-[#DCE7F7] bg-gradient-to-b from-[#F6F9FF] to-white text-[#07152E]/80'
        }
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-center px-4 py-8 text-[13px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
            <ShieldLogo
              className="h-6 w-6 shrink-0"
              accentColor={isPeacock ? '#EBA64B' : '#1769FF'}
              navyColor={isPeacock ? '#EAF3F2' : '#07152E'}
            />
            <span
              className={
                isPeacock ? 'font-bold text-[#EAF3F2]' : 'font-bold text-[#07152E]'
              }
            >
              Yojana Mitra
            </span>
            <span
              aria-hidden="true"
              className={isPeacock ? 'text-[#EAF3F2]/35' : 'text-[#07152E]/25'}
            >
              ·
            </span>
            <span className={isPeacock ? '' : 'text-[#07152E]/70'}>
              {t.footer.brandTagline}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
