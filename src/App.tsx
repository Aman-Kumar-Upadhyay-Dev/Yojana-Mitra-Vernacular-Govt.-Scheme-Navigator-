/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CategoriesSection } from './components/CategoriesSection';
import { DocumentChecklistSection } from './components/DocumentChecklistSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import {
  DEFAULT_SIDEBAR_WIDTH,
  LandingSidebar,
  clampSidebarWidth,
  type LandingSidebarTabId,
} from './components/LandingSidebar';
import { Navbar, type NavSectionId } from './components/Navbar';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { TrustAndFaqSection } from './components/TrustAndFaqSection';
import { VoiceAndFinderSection } from './components/VoiceAndFinderSection';
import {
  WorkspaceSectionView,
  type WorkspacePreferences,
} from './components/WorkspaceSectionView';
import {
  SAMPLE_PROFILES,
  WELFARE_SCHEMES,
  type CitizenProfile,
  type DocumentStatus,
  type SchemeCategory,
  type WelfareScheme,
} from './data/schemes';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { SidebarTabId } from './i18n/translations';

type AppRoute = '/' | '/scheme-navigator' | '/scheme-categories';
type ViewMode = 'landing' | 'workspace' | 'navigator' | 'categories';
type ScrollTargetId = NavSectionId | 'document-checklist';

const DEFAULT_DOCUMENT_STATUSES: Record<string, DocumentStatus> = {
  aadhaar: 'Available',
  'bank-passbook': 'Available',
  '7-12-extract': 'Missing',
  'pmkisan-reg': 'Required',
  'income-cert': 'Missing',
  domicile: 'Required',
};

const DEFAULT_SAVED_SCHEMES = ['namo-shetkari', 'mjpjay'];

const WORKSPACE_PREFS_STORAGE_KEY = 'yojanasetu_workspace_prefs';

const DEFAULT_PREFERENCES: WorkspacePreferences = {
  showEnglishNotes: true,
  prioritizeEligible: true,
  compactCards: false,
};

function loadWorkspacePreferences(): WorkspacePreferences {
  try {
    const raw = window.localStorage.getItem(WORKSPACE_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<WorkspacePreferences>;
    return {
      showEnglishNotes:
        typeof parsed.showEnglishNotes === 'boolean'
          ? parsed.showEnglishNotes
          : DEFAULT_PREFERENCES.showEnglishNotes,
      prioritizeEligible:
        typeof parsed.prioritizeEligible === 'boolean'
          ? parsed.prioritizeEligible
          : DEFAULT_PREFERENCES.prioritizeEligible,
      compactCards:
        typeof parsed.compactCards === 'boolean'
          ? parsed.compactCards
          : DEFAULT_PREFERENCES.compactCards,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

const NEXT_STATUS: Record<DocumentStatus, DocumentStatus> = {
  Available: 'Missing',
  Missing: 'Required',
  Required: 'Available',
};

function parseRouteFromLocation(): {
  route: AppRoute;
  target: ScrollTargetId;
} {
  const path = window.location.pathname;
  const hash = window.location.hash.replace(/^#/, '');

  if (path === '/scheme-navigator') {
    const target: ScrollTargetId =
      hash === 'live-eligibility-matcher'
        ? 'live-eligibility-matcher'
        : 'ai-voice-assistant';
    return { route: '/scheme-navigator', target };
  }

  if (path === '/scheme-categories' || hash === 'scheme-categories') {
    return { route: '/scheme-categories', target: 'scheme-categories' };
  }

  if (
    hash === 'how-it-works' ||
    hash === 'document-checklist' ||
    hash === 'trust-and-transparency' ||
    hash === 'faqs'
  ) {
    return { route: '/', target: hash };
  }

  return { route: '/', target: 'home' };
}

function getRouteAndUrl(target: ScrollTargetId): {
  route: AppRoute;
  url: string;
  navActive: NavSectionId;
} {
  if (
    target === 'ai-voice-assistant' ||
    target === 'live-eligibility-matcher'
  ) {
    return {
      route: '/scheme-navigator',
      url: `/scheme-navigator#${target}`,
      navActive: target,
    };
  }

  if (target === 'scheme-categories') {
    return {
      route: '/scheme-categories',
      url: '/scheme-categories',
      navActive: 'scheme-categories',
    };
  }

  return {
    route: '/',
    url: target === 'home' ? '/' : `/#${target}`,
    navActive: target === 'document-checklist' ? 'home' : target,
  };
}

function getViewModeForRoute(route: AppRoute): ViewMode {
  if (route === '/scheme-navigator') return 'navigator';
  if (route === '/scheme-categories') return 'categories';
  return 'landing';
}

function scrollToSectionId(target: ScrollTargetId) {
  if (
    target === 'home' ||
    target === 'ai-voice-assistant' ||
    target === 'scheme-categories'
  ) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(target);
  if (el) {
    const offset =
      target === 'live-eligibility-matcher'
        ? 20
        : target === 'trust-and-transparency'
          ? 96
          : 84;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function AppContent() {
  const { language, setLanguage } = useLanguage();
  const initial = parseRouteFromLocation();
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [viewMode, setViewMode] = useState<ViewMode>(
    getViewModeForRoute(initial.route)
  );
  const [activeSection, setActiveSection] = useState<NavSectionId>(
    initial.target === 'document-checklist' ? 'home' : initial.target
  );
  const [pendingScrollTarget, setPendingScrollTarget] =
    useState<ScrollTargetId | null>(
      initial.target !== 'home' ? initial.target : null
    );

  const [activeDashboardTab, setActiveDashboardTab] =
    useState<SidebarTabId>('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );
  const [sidebarWidth, setSidebarWidth] = useState<number>(DEFAULT_SIDEBAR_WIDTH);
  const [isResizingSidebar, setIsResizingSidebar] = useState<boolean>(false);
  const [profile, setProfile] = useState<CitizenProfile>(SAMPLE_PROFILES[0]);
  const [selectedCategory, setSelectedCategory] = useState<SchemeCategory | 'All'>('All');
  const [checklistSchemeId, setChecklistSchemeId] = useState<string>(WELFARE_SCHEMES[0].id);
  const [savedSchemeIds, setSavedSchemeIds] = useState<string[]>(DEFAULT_SAVED_SCHEMES);
  const [activeSchemeModal, setActiveSchemeModal] = useState<WelfareScheme | null>(null);
  const [documentStatuses, setDocumentStatuses] = useState<Record<string, DocumentStatus>>(
    DEFAULT_DOCUMENT_STATUSES
  );
  const [preferences, setPreferences] = useState<WorkspacePreferences>(
    loadWorkspacePreferences
  );

  const handleUpdatePreferences = useCallback((next: WorkspacePreferences) => {
    setPreferences(next);
    try {
      window.localStorage.setItem(
        WORKSPACE_PREFS_STORAGE_KEY,
        JSON.stringify(next)
      );
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--sidebar-width',
      `${sidebarWidth}px`
    );
  }, [sidebarWidth]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      setIsDesktopViewport(e.matches);
      if (e.matches) {
        setIsMobileSidebarOpen(false);
      }
    };
    setIsDesktopViewport(mq.matches);
    mq.addEventListener('change', handleViewportChange);
    return () => mq.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    const handleWindowResize = () => {
      setSidebarWidth((prev) => clampSidebarWidth(prev, window.innerWidth));
    };
    window.addEventListener('resize', handleWindowResize);
    return () => window.removeEventListener('resize', handleWindowResize);
  }, []);

  useEffect(() => {
    if (!pendingScrollTarget) return;
    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToSectionId(pendingScrollTarget);
        setPendingScrollTarget(null);
      });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [route, viewMode, pendingScrollTarget]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromLocation();
      setRoute(parsed.route);
      setViewMode(getViewModeForRoute(parsed.route));
      setActiveSection(
        parsed.target === 'document-checklist' ? 'home' : parsed.target
      );
      setPendingScrollTarget(parsed.target);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback(
    (target: ScrollTargetId) => {
      const { route: nextRoute, url, navActive } = getRouteAndUrl(target);
      setActiveSection(navActive);

      const currentFull = `${window.location.pathname}${window.location.hash}`;
      if (currentFull !== url) {
        window.history.pushState({ route: nextRoute, target }, '', url);
      }

      const nextViewMode = getViewModeForRoute(nextRoute);

      if (route !== nextRoute || viewMode !== nextViewMode) {
        setRoute(nextRoute);
        setViewMode(nextViewMode);
        setPendingScrollTarget(target);
      } else {
        scrollToSectionId(target);
      }
    },
    [route, viewMode]
  );

  const handleToggleDocument = (docId: string) => {
    setDocumentStatuses((prev) => {
      const current = prev[docId] ?? 'Required';
      return {
        ...prev,
        [docId]: NEXT_STATUS[current],
      };
    });
  };

  const handleResetDocuments = useCallback(() => {
    setDocumentStatuses({ ...DEFAULT_DOCUMENT_STATUSES });
  }, []);

  const handleToggleSaveScheme = (schemeId: string) => {
    setSavedSchemeIds((prev) =>
      prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [...prev, schemeId]
    );
  };

  const handleRestoreSampleSaved = useCallback(() => {
    setSavedSchemeIds([...DEFAULT_SAVED_SCHEMES]);
  }, []);

  const handleSelectCategory = (category: SchemeCategory) => {
    setSelectedCategory(category);
    navigateTo('live-eligibility-matcher');
  };

  const handleSelectSidebarTab = useCallback(
    (tab: LandingSidebarTabId) => {
      setActiveDashboardTab(tab);
      setActiveSection('home');

      if (route !== '/') {
        setRoute('/');
        if (window.location.pathname !== '/' || window.location.hash) {
          window.history.pushState({ route: '/', target: 'home' }, '', '/');
        }
      }

      setViewMode('workspace');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route]
  );

  const handleSelectForChecklist = (schemeId: string) => {
    setChecklistSchemeId(schemeId);
    setActiveSchemeModal(null);
    handleSelectSidebarTab('Document Checklist');
  };

  const handleSelectSampleProfile = useCallback(
    (sample: CitizenProfile) => {
      setProfile(sample);
      if (viewMode === 'landing') {
        setActiveDashboardTab('Dashboard');
        setViewMode('workspace');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [viewMode]
  );

  const workspaceTab: LandingSidebarTabId =
    activeDashboardTab === 'Find Schemes' ? 'Dashboard' : activeDashboardTab;

  const isDarkNavigator = viewMode === 'navigator';
  const showDashboardSidebar = route === '/' && !isDarkNavigator;
  const isSidebarExpanded = isDesktopViewport
    ? isSidebarOpen
    : isMobileSidebarOpen;

  const handleToggleSidebar = useCallback(() => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setIsSidebarOpen((prev) => !prev);
    } else {
      setIsMobileSidebarOpen((prev) => !prev);
    }
  }, []);

  const handleCloseMobileSidebar = useCallback(() => {
    setIsMobileSidebarOpen(false);
  }, []);

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-clip ${
        isDarkNavigator
          ? 'bg-peacock-navy text-[#EAF3F2]'
          : 'bg-subtle-grid text-[#07152E]'
      }`}
    >
      {/* Full-Width Connected Top Navbar (YouTube Desktop Shell Alignment) */}
      {!isDarkNavigator && (
        <Navbar
          activeSection={activeSection}
          onNavigate={navigateTo}
          showSidebarToggle={showDashboardSidebar}
          isSidebarExpanded={isSidebarExpanded}
          onToggleSidebar={handleToggleSidebar}
        />
      )}

      {/* Mount Collapsible & Resizable Left Vertical Dashboard Sidebar ONLY on Dashboard/Home views, docked flush below the 64px top navbar */}
      {showDashboardSidebar && (
        <LandingSidebar
          activeTab={activeDashboardTab}
          onSelectTab={handleSelectSidebarTab}
          profile={profile}
          onUpdateProfile={handleSelectSampleProfile}
          savedSchemeIds={savedSchemeIds}
          isOpen={isSidebarOpen}
          mobileOpen={isMobileSidebarOpen}
          onCloseMobile={handleCloseMobileSidebar}
          width={sidebarWidth}
          onWidthChange={setSidebarWidth}
          isResizing={isResizingSidebar}
          onResizingChange={setIsResizingSidebar}
        />
      )}

      {/* Main Content Wrapper: starts cleanly below 64px top navbar, resizes live with sidebar drag, and expands to full width when collapsed */}
      <div
        className={`w-full ${!isDarkNavigator ? 'pt-[64px]' : ''} ${
          isResizingSidebar
            ? 'transition-none'
            : 'transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${
          showDashboardSidebar && isSidebarOpen
            ? 'lg:pl-[var(--sidebar-width,228px)]'
            : 'pl-0'
        }`}
      >
        {/* Top Light Ambient Electric-Blue, Violet & Cyan Atmosphere */}
        {!isDarkNavigator && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(ellipse_78%_55%_at_50%_0%,rgba(23,105,255,0.11),rgba(130,87,245,0.07)_42%,rgba(0,212,255,0.05)_70%,transparent_100%)]"
          />
        )}

        {isDarkNavigator && (
          <Navbar
            activeSection={activeSection}
            onNavigate={navigateTo}
            minimal
          />
        )}

        <main>
          {viewMode === 'workspace' ? (
            <>
              <WorkspaceSectionView
                key={workspaceTab}
                activeTab={workspaceTab}
                onSelectTab={handleSelectSidebarTab}
                profile={profile}
                onUpdateProfile={setProfile}
                language={language}
                onChangeLanguage={setLanguage}
                checklistSchemeId={checklistSchemeId}
                onSelectChecklistSchemeId={setChecklistSchemeId}
                documentStatuses={documentStatuses}
                onToggleDocument={handleToggleDocument}
                onResetDocuments={handleResetDocuments}
                savedSchemeIds={savedSchemeIds}
                onToggleSaveScheme={handleToggleSaveScheme}
                onRestoreSampleSaved={handleRestoreSampleSaved}
                onOpenVoiceNavigator={() => navigateTo('ai-voice-assistant')}
                onBackToHome={() => navigateTo('home')}
                preferences={preferences}
                onUpdatePreferences={handleUpdatePreferences}
              />

              <FinalCtaFooter
                showCtaBanner={false}
                onDiscoverSchemes={() => navigateTo('ai-voice-assistant')}
                onNavigate={navigateTo}
              />
            </>
          ) : viewMode === 'landing' ? (
            <>
              <HeroSection
                language={language}
                onSelectLanguage={setLanguage}
                onFindSchemes={() => navigateTo('ai-voice-assistant')}
                onExploreCategories={() => navigateTo('scheme-categories')}
              />

              <HowItWorksSection />

              <DocumentChecklistSection
                selectedSchemeId={checklistSchemeId}
                onSelectSchemeId={setChecklistSchemeId}
                documentStatuses={documentStatuses}
                onToggleDocument={handleToggleDocument}
              />

              <TrustAndFaqSection />

              <FinalCtaFooter
                onDiscoverSchemes={() => navigateTo('ai-voice-assistant')}
                onNavigate={navigateTo}
              />
            </>
          ) : viewMode === 'categories' ? (
            <>
              <CategoriesSection
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
                onBackHome={() => navigateTo('home')}
              />

              <FinalCtaFooter
                showCtaBanner={false}
                onDiscoverSchemes={() => navigateTo('ai-voice-assistant')}
                onNavigate={navigateTo}
              />
            </>
          ) : (
            <>
              <VoiceAndFinderSection
                profile={profile}
                onUpdateProfile={setProfile}
                language={language}
                onChangeLanguage={setLanguage}
                selectedCategory={selectedCategory}
                onChangeCategory={setSelectedCategory}
                onViewScheme={setActiveSchemeModal}
                onSelectForChecklist={handleSelectForChecklist}
                onJumpSection={(section) => navigateTo(section)}
                onBackHome={() => navigateTo('home')}
              />

              <FinalCtaFooter
                showCtaBanner={false}
                variant="peacock"
                onDiscoverSchemes={() => navigateTo('ai-voice-assistant')}
                onNavigate={navigateTo}
              />
            </>
          )}
        </main>
      </div>

      <SchemeDetailModal
        scheme={activeSchemeModal}
        documentStatuses={documentStatuses}
        onToggleDocument={handleToggleDocument}
        onClose={() => setActiveSchemeModal(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
