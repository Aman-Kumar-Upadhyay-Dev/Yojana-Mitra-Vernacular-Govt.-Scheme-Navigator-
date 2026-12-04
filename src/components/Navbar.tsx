import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ShieldLogo } from './ShieldLogo';

export type NavSectionId =
  | 'home'
  | 'how-it-works'
  | 'ai-voice-assistant'
  | 'live-eligibility-matcher'
  | 'scheme-categories'
  | 'trust-and-transparency'
  | 'faqs';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  minimal?: boolean;
  showSidebarToggle?: boolean;
  isSidebarExpanded?: boolean;
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  minimal = false,
  showSidebarToggle = false,
  isSidebarExpanded = false,
  onToggleSidebar,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks: { id: NavSectionId; label: string; href: string }[] = [
    { id: 'home', label: t.nav.home, href: '/' },
    { id: 'how-it-works', label: t.nav.howItWorks, href: '/#how-it-works' },
    {
      id: 'trust-and-transparency',
      label: t.nav.trustAndTransparency,
      href: '/#trust-and-transparency',
    },
    { id: 'faqs', label: t.nav.faqs, href: '/#faqs' },
  ];

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  if (minimal) {
    return (
      <header className="relative z-40 mx-auto w-full max-w-[1240px] px-4 pt-6 pb-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="inline-flex shrink-0 items-center gap-3 rounded-lg py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EBA64B]"
          >
            <ShieldLogo
              className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
              accentColor="#EBA64B"
              navyColor="#EAF3F2"
            />
            <span className="whitespace-nowrap text-[22px] font-bold tracking-tight text-[#EAF3F2] sm:text-[24px]">
              Yojana Mitra
            </span>
          </a>
        </div>
      </header>
    );
  }

  return (
    <header className="liquid-glass-topbar fixed top-0 right-0 left-0 z-50 h-[64px] w-full">
      <div className="relative flex h-full w-full items-center justify-between gap-4 px-4 sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Zone 1: Extreme Top-Left Hamburger Control + Yojana Mitra Brand Lockup (YouTube alignment) */}
        <div className="relative z-10 flex shrink-0 items-center justify-self-start gap-3">
          {showSidebarToggle && onToggleSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label={
                isSidebarExpanded
                  ? t.nav.closeMenuAria
                  : t.dashboard.sidebarNavAria
              }
              aria-expanded={isSidebarExpanded}
              aria-controls="dashboard-vertical-sidebar"
              title={
                isSidebarExpanded
                  ? t.nav.closeMenuAria
                  : t.dashboard.sidebarNavAria
              }
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#07152E]/90 transition-colors duration-150 hover:bg-white/75 hover:text-[#1769FF] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex shrink-0 items-center gap-2.5 rounded-full py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769FF]"
          >
            <ShieldLogo
              className="h-7 w-7 shrink-0"
              accentColor="#1769FF"
              navyColor="#07152E"
            />
            <span className="whitespace-nowrap text-[19px] font-bold tracking-tight text-[#07152E]">
              Yojana Mitra
            </span>
          </a>
        </div>

        {/* Zone 2: Centered Navigation Links */}
        <nav
          aria-label={t.nav.primaryNavAria}
          className="relative z-10 hidden items-center justify-self-center gap-1 rounded-full border border-white/70 bg-[#EAF3FF]/45 p-1 shadow-[inset_0_1px_2px_rgba(7,21,46,0.05)] backdrop-blur-md md:flex lg:gap-1.5"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF] lg:px-3.5 lg:text-[12.5px] xl:px-4 xl:text-[13px] ${
                  isActive
                    ? 'border border-[#DCE7F7]/90 bg-white/92 font-semibold text-[#1769FF] shadow-[0_3px_12px_rgba(23,105,255,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]'
                    : 'border border-white/55 bg-white/40 font-semibold text-[#07152E]/90 shadow-[0_1px_4px_rgba(7,21,46,0.04)] hover:border-[#DCE7F7] hover:bg-white/80 hover:text-[#1769FF] hover:shadow-[0_3px_10px_rgba(23,105,255,0.12)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Symmetric Right Spacer (Desktop/Tablet) & Mobile Nav Links Toggle */}
        <div className="relative z-10 flex shrink-0 items-center justify-self-end">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/75 bg-white/55 text-[#07152E] shadow-[0_4px_12px_rgba(7,21,46,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-colors hover:bg-white/80 md:hidden"
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="liquid-glass-nav relative mx-4 mt-2 overflow-hidden rounded-3xl p-4 md:hidden">
          <nav aria-label={t.nav.mobileNavAria} className="relative z-10 flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-[14.5px] transition-colors ${
                    isActive
                      ? 'border border-[#DCE7F7]/90 bg-white/90 font-semibold text-[#1769FF] shadow-[0_2px_10px_rgba(23,105,255,0.12)]'
                      : 'border border-white/50 bg-white/40 font-semibold text-[#07152E]/90 hover:bg-white/80 hover:text-[#1769FF]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
