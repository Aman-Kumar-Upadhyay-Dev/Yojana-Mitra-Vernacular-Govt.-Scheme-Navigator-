import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Baby,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Home,
  IndianRupee,
  Sprout,
  Users,
} from 'lucide-react';
import { SCHEME_CATEGORIES, type SchemeCategory } from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard3D } from './TiltCard3D';

interface CategoriesSectionProps {
  selectedCategory: SchemeCategory | 'All';
  onSelectCategory: (category: SchemeCategory) => void;
  onBackHome?: () => void;
}

interface CategoryVisualConfig {
  icon: React.ComponentType<{ className?: string }>;
  iconGradient: string;
  iconShadow: string;
  cardGradient: string;
  borderDefault: string;
  borderHover: string;
  selectedBorder: string;
  selectedRing: string;
  accentText: string;
  glowColor: string;
}

const CATEGORY_CONFIG: Record<SchemeCategory, CategoryVisualConfig> = {
  Education: {
    icon: GraduationCap,
    iconGradient: 'from-[#1769FF] to-[#8257F5]',
    iconShadow: 'shadow-[0_12px_24px_rgba(23,105,255,0.28)]',
    cardGradient: 'from-[#F2F6FF] via-white to-[#F1EDFF]',
    borderDefault: 'border-[#1769FF]/18',
    borderHover: 'hover:border-[#8257F5]/55',
    selectedBorder: 'border-[#1769FF]',
    selectedRing: 'ring-[#8257F5]/35',
    accentText: 'text-[#1769FF]',
    glowColor: 'rgba(130, 87, 245, 0.22)',
  },
  Agriculture: {
    icon: Sprout,
    iconGradient: 'from-[#39C98A] to-[#00C9B7]',
    iconShadow: 'shadow-[0_12px_24px_rgba(57,201,138,0.28)]',
    cardGradient: 'from-[#EFFCF6] via-white to-[#E6FAF7]',
    borderDefault: 'border-[#39C98A]/22',
    borderHover: 'hover:border-[#00C9B7]/60',
    selectedBorder: 'border-[#39C98A]',
    selectedRing: 'ring-[#00C9B7]/35',
    accentText: 'text-[#0D8F5A]',
    glowColor: 'rgba(57, 201, 138, 0.24)',
  },
  Healthcare: {
    icon: HeartPulse,
    iconGradient: 'from-[#00C9B7] to-[#00D4FF]',
    iconShadow: 'shadow-[0_12px_24px_rgba(0,201,183,0.28)]',
    cardGradient: 'from-[#E8FAFF] via-white to-[#EBFDFB]',
    borderDefault: 'border-[#00C9B7]/22',
    borderHover: 'hover:border-[#00D4FF]/65',
    selectedBorder: 'border-[#00C9B7]',
    selectedRing: 'ring-[#00D4FF]/35',
    accentText: 'text-[#008C80]',
    glowColor: 'rgba(0, 212, 255, 0.24)',
  },
  'Women and Child Welfare': {
    icon: Baby,
    iconGradient: 'from-[#FF6685] to-[#FF8FA3]',
    iconShadow: 'shadow-[0_12px_24px_rgba(255,102,133,0.28)]',
    cardGradient: 'from-[#FFF1F4] via-white to-[#FFF0E8]',
    borderDefault: 'border-[#FF6685]/22',
    borderHover: 'hover:border-[#FF6685]/60',
    selectedBorder: 'border-[#FF6685]',
    selectedRing: 'ring-[#FF6685]/35',
    accentText: 'text-[#D6335C]',
    glowColor: 'rgba(255, 102, 133, 0.24)',
  },
  Employment: {
    icon: Briefcase,
    iconGradient: 'from-[#8257F5] to-[#1769FF]',
    iconShadow: 'shadow-[0_12px_24px_rgba(130,87,245,0.28)]',
    cardGradient: 'from-[#F1EDFF] via-white to-[#EEF4FF]',
    borderDefault: 'border-[#8257F5]/20',
    borderHover: 'hover:border-[#8257F5]/60',
    selectedBorder: 'border-[#8257F5]',
    selectedRing: 'ring-[#8257F5]/35',
    accentText: 'text-[#673DE6]',
    glowColor: 'rgba(130, 87, 245, 0.24)',
  },
  Housing: {
    icon: Home,
    iconGradient: 'from-[#FF9F43] to-[#FF7A2F]',
    iconShadow: 'shadow-[0_12px_24px_rgba(255,159,67,0.28)]',
    cardGradient: 'from-[#FFF4EB] via-white to-[#FFF0E8]',
    borderDefault: 'border-[#FF9F43]/24',
    borderHover: 'hover:border-[#FF9F43]/65',
    selectedBorder: 'border-[#FF9F43]',
    selectedRing: 'ring-[#FF9F43]/35',
    accentText: 'text-[#C8640A]',
    glowColor: 'rgba(255, 159, 67, 0.24)',
  },
  'Financial Assistance': {
    icon: IndianRupee,
    iconGradient: 'from-[#39C98A] to-[#00C9B7]',
    iconShadow: 'shadow-[0_12px_24px_rgba(0,201,183,0.26)]',
    cardGradient: 'from-[#ECFDF6] via-white to-[#E8FAFF]',
    borderDefault: 'border-[#39C98A]/22',
    borderHover: 'hover:border-[#00C9B7]/60',
    selectedBorder: 'border-[#39C98A]',
    selectedRing: 'ring-[#39C98A]/35',
    accentText: 'text-[#0E8759]',
    glowColor: 'rgba(0, 201, 183, 0.24)',
  },
  'Social Welfare': {
    icon: Users,
    iconGradient: 'from-[#1769FF] to-[#8257F5]',
    iconShadow: 'shadow-[0_12px_24px_rgba(23,105,255,0.26)]',
    cardGradient: 'from-[#EEF5FF] via-white to-[#F1EDFF]',
    borderDefault: 'border-[#1769FF]/20',
    borderHover: 'hover:border-[#1769FF]/55',
    selectedBorder: 'border-[#1769FF]',
    selectedRing: 'ring-[#1769FF]/30',
    accentText: 'text-[#1769FF]',
    glowColor: 'rgba(23, 105, 255, 0.22)',
  },
};

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onBackHome,
}) => {
  const { t, getCategoryName, getCategoryDetail } = useLanguage();

  return (
    <section
      id="scheme-categories"
      className={
        onBackHome
          ? 'relative min-h-[calc(100vh-160px)] w-full bg-[#F7FAFF] pt-8 pb-20 sm:pt-10 sm:pb-24'
          : 'relative w-full bg-[#F7FAFF] py-18 sm:py-22'
      }
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {onBackHome && (
          <div className="mb-6">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE7F7] bg-white/85 px-4 py-2 text-[13px] font-semibold text-[#07152E] shadow-[0_6px_18px_rgba(7,21,46,0.05)] backdrop-blur-md transition-all duration-150 hover:border-[#1769FF]/40 hover:bg-white hover:text-[#1769FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t.navigator.backToHome}</span>
            </button>
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <span className="text-[13px] font-bold tracking-wide text-[#1769FF]">
              {t.categories.eyebrow}
            </span>
            <h1 className="mt-2 text-[32px] leading-[1.18] font-extrabold tracking-tight text-[#07152E] sm:text-[40px]">
              {t.categories.heading}
            </h1>
          </div>
          <p className="max-w-[400px] text-[14.5px] leading-relaxed text-[#07152E]/75">
            {t.categories.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SCHEME_CATEGORIES.map((category) => {
            const cfg = CATEGORY_CONFIG[category.name];
            const Icon = cfg.icon;
            const isSelected = selectedCategory === category.name;
            const detail = getCategoryDetail(category.name);

            return (
              <TiltCard3D
                key={category.name}
                maxTilt={8}
                glowColor={cfg.glowColor}
                className={`group rounded-[24px] border bg-gradient-to-br ${cfg.cardGradient} transition-all duration-200 ${
                  isSelected
                    ? `${cfg.selectedBorder} shadow-[0_22px_48px_rgba(23,105,255,0.16)] ring-2 ${cfg.selectedRing}`
                    : `${cfg.borderDefault} ${cfg.borderHover} shadow-[0_14px_34px_rgba(7,21,46,0.06)]`
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectCategory(category.name)}
                  className="flex h-full w-full cursor-pointer flex-col justify-between p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      {/* Sculpted 3D-Style Category Icon Badge with Hover Rotation */}
                      <div className="relative">
                        <div
                          className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${cfg.iconGradient} text-white ${cfg.iconShadow} shadow-[inset_0_2px_0_rgba(255,255,255,0.38)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                        >
                          <Icon className="h-5.5 w-5.5" />
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 text-[#07152E]/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${cfg.accentText}`}
                      />
                    </div>

                    <h3 className="mt-5 text-[17.5px] font-bold text-[#07152E]">
                      {getCategoryName(category.name)}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#07152E]/75">
                      {detail.description}
                    </p>
                  </div>

                  <div
                    className={`mt-4 flex items-center justify-between border-t border-[#07152E]/8 pt-3 text-[12px] font-bold ${cfg.accentText}`}
                  >
                    <span className="truncate pr-2">{detail.examples}</span>
                    <span className="shrink-0">{t.categories.exploreCta}</span>
                  </div>
                </button>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
};
