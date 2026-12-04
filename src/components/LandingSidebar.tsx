import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronRight,
  Compass,
  FileCheck2,
  Landmark,
  LayoutDashboard,
  MoveHorizontal,
  Settings,
  User,
  X,
} from 'lucide-react';
import {
  SAMPLE_PROFILES,
  type CitizenProfile,
} from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';
import type { SidebarTabId } from '../i18n/translations';

export type LandingSidebarTabId = Exclude<SidebarTabId, 'Find Schemes'>;

export const DEFAULT_SIDEBAR_WIDTH = 228;
export const MIN_SIDEBAR_WIDTH = 188;
export const MAX_SIDEBAR_WIDTH = 380;

export function clampSidebarWidth(width: number, viewportWidth?: number): number {
  const maxForViewport =
    viewportWidth && viewportWidth > 0
      ? Math.max(MIN_SIDEBAR_WIDTH, Math.min(MAX_SIDEBAR_WIDTH, Math.floor(viewportWidth * 0.34)))
      : MAX_SIDEBAR_WIDTH;
  return Math.round(Math.min(maxForViewport, Math.max(MIN_SIDEBAR_WIDTH, width)));
}

const SIDEBAR_ITEMS: {
  id: LandingSidebarTabId;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'Dashboard', icon: LayoutDashboard },
  { id: 'My Profile', icon: User },
  { id: 'Maharashtra Schemes', icon: Landmark },
  { id: 'Central Schemes', icon: Compass },
  { id: 'Document Checklist', icon: FileCheck2 },
  { id: 'Saved Schemes', icon: Bookmark },
  { id: 'Settings', icon: Settings },
];

interface LandingSidebarProps {
  activeTab: SidebarTabId;
  onSelectTab: (tab: LandingSidebarTabId) => void;
  profile: CitizenProfile;
  onUpdateProfile: (profile: CitizenProfile) => void;
  savedSchemeIds: string[];
  isOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  width: number;
  onWidthChange: (nextWidth: number) => void;
  isResizing: boolean;
  onResizingChange: (resizing: boolean) => void;
  darkSurface?: boolean;
}

export const LandingSidebar: React.FC<LandingSidebarProps> = ({
  activeTab,
  onSelectTab,
  profile,
  onUpdateProfile,
  savedSchemeIds,
  isOpen,
  mobileOpen,
  onCloseMobile,
  width,
  onWidthChange,
  isResizing,
  onResizingChange,
  darkSurface = false,
}) => {
  const { t, formatOccupation, formatDistrict } = useLanguage();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );
  const resizeTrackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const activeDragCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      if (e.matches) {
        onCloseMobile();
      }
    };
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [onCloseMobile]);

  useEffect(() => {
    return () => {
      activeDragCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const updateHandleVerticalPosition = useCallback((clientY: number) => {
    const track = resizeTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const minY = 48;
    const maxY = Math.max(minY, rect.height - 48);
    const localY = Math.min(maxY, Math.max(minY, clientY - rect.top));
    track.style.setProperty('--handle-y', `${Math.round(localY)}px`);
  }, []);

  const handleResizePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 || !isDesktop || !isOpen) return;
      e.preventDefault();
      e.stopPropagation();

      activeDragCleanupRef.current?.();

      draggingRef.current = true;
      onResizingChange(true);
      updateHandleVerticalPosition(e.clientY);

      const startX = e.clientX;
      const startWidth = width;
      const prevCursor = document.body.style.cursor;
      const prevUserSelect = document.body.style.userSelect;
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';

      const handlePointerMove = (moveEvent: PointerEvent) => {
        if (!draggingRef.current) return;
        const deltaX = moveEvent.clientX - startX;
        const nextWidth = clampSidebarWidth(
          startWidth + deltaX,
          window.innerWidth
        );
        document.documentElement.style.setProperty(
          '--sidebar-width',
          `${nextWidth}px`
        );
        updateHandleVerticalPosition(moveEvent.clientY);
        onWidthChange(nextWidth);
      };

      const finishResize = () => {
        if (!draggingRef.current) return;
        draggingRef.current = false;
        onResizingChange(false);
        document.body.style.cursor = prevCursor;
        document.body.style.userSelect = prevUserSelect;
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', finishResize);
        window.removeEventListener('pointercancel', finishResize);
        activeDragCleanupRef.current = null;
      };

      activeDragCleanupRef.current = finishResize;
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', finishResize);
      window.addEventListener('pointercancel', finishResize);
    },
    [isDesktop, isOpen, onResizingChange, onWidthChange, updateHandleVerticalPosition, width]
  );

  const handleResizeKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onWidthChange(clampSidebarWidth(width + 16, window.innerWidth));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onWidthChange(clampSidebarWidth(width - 16, window.innerWidth));
      } else if (e.key === 'Home') {
        e.preventDefault();
        onWidthChange(DEFAULT_SIDEBAR_WIDTH);
      }
    },
    [onWidthChange, width]
  );

  const handleTabClick = (tab: LandingSidebarTabId) => {
    onSelectTab(tab);
    onCloseMobile();
  };

  const handleProfileClick = (sample: CitizenProfile) => {
    onUpdateProfile(sample);
    onCloseMobile();
  };

  const surfaceClass = darkSurface
    ? 'glass-sidebar glass-sidebar-on-dark'
    : 'glass-sidebar';

  const renderSidebarBody = (showCloseButton: boolean) => (
    <>
      {showCloseButton && (
        <div className="relative z-10 mb-2 flex justify-end">
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t.nav.closeMenuAria}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E3EAF8] bg-white/80 text-[#07152E]/75 transition-colors hover:bg-[#F5F8FF] hover:text-[#07152E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <nav
        aria-label={t.dashboard.sidebarNavAria}
        className="relative z-10 grid grid-cols-1 gap-1"
      >
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = !darkSurface && activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabClick(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[12.5px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF] ${
                isActive
                  ? 'bg-gradient-to-r from-[#1769FF]/14 to-[#8257F5]/14 font-semibold text-[#1769FF] shadow-[inset_0_0_0_1px_rgba(23,105,255,0.22)]'
                  : 'font-medium text-[#07152E]/90 hover:bg-white/70 hover:text-[#07152E]'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {t.dashboard.sidebarLabels[item.id]}
                </span>
              </span>
              {item.id === 'Saved Schemes' && (
                <span
                  className={`text-[11px] font-bold tabular-nums ${
                    savedSchemeIds.length > 0
                      ? 'text-[#8257F5]'
                      : 'text-[#07152E]/45'
                  }`}
                >
                  {savedSchemeIds.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sample Citizen Profile Switcher */}
      <div className="relative z-10 mt-5 flex min-h-0 flex-1 flex-col border-t border-[#07152E]/[0.08] pt-4">
        <div className="shrink-0 px-1.5 text-[11px] font-semibold text-[#07152E]/70">
          {t.dashboard.sampleProfilesHeading}
        </div>
        <div
          aria-label={t.dashboard.sampleProfilesHeading}
          className="sample-profiles-scroll mt-2 max-h-[212px] space-y-1.5 overflow-y-auto overscroll-contain rounded-2xl bg-white/45 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_18px_rgba(7,21,46,0.04)] backdrop-blur-md"
        >
          {SAMPLE_PROFILES.map((sample) => {
            const selected = profile.name === sample.name;
            const label = `${formatOccupation(sample.occupation)} (${formatDistrict(sample.district)})`;
            return (
              <button
                key={sample.name}
                type="button"
                title={label}
                onClick={() => handleProfileClick(sample)}
                aria-pressed={selected}
                className={`flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg px-2.5 py-1.5 text-left text-[11.5px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF] ${
                  selected
                    ? 'bg-gradient-to-r from-[#07152E] to-[#132B66] font-semibold text-white shadow-[0_6px_14px_rgba(7,21,46,0.2)]'
                    : 'text-[#07152E]/90 hover:bg-white/75 hover:text-[#07152E]'
                }`}
              >
                <span className="truncate">{label}</span>
                <ChevronRight className="h-3 w-3 shrink-0 opacity-70" />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Soft Pastel Light-Blue & Lavender Ambient Glow Behind the Liquid-Glass Sidebar */}
      {!darkSurface && (
        <div
          aria-hidden="true"
          className={`glass-sidebar-backdrop pointer-events-none fixed top-[64px] bottom-0 left-0 z-30 hidden w-[calc(var(--sidebar-width,228px)+32px)] lg:block ${
            isResizing
              ? 'transition-none'
              : 'transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
          } ${
            isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
          }`}
        />
      )}

      {/* Collapsible & Drag-Resizable Desktop Vertical Sidebar — seamlessly docked below the 64px top navbar */}
      <div
        className={`fixed top-[64px] bottom-0 left-0 z-40 hidden w-[var(--sidebar-width,228px)] shrink-0 lg:block ${
          isResizing
            ? 'transition-none'
            : 'transition-[transform,opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${
          isOpen
            ? 'visible translate-x-0 opacity-100'
            : 'pointer-events-none invisible -translate-x-full opacity-0'
        }`}
      >
        <aside
          id="dashboard-vertical-sidebar"
          aria-hidden={!isOpen}
          className={`${surfaceClass} flex h-full w-full flex-col overflow-y-auto px-4 pt-3 pb-4`}
        >
          {renderSidebarBody(false)}
        </aside>

        {/* Draggable Right-Edge Divider & Hover Circular Left-Right Arrow Handle */}
        {isOpen && (
          <div
            ref={resizeTrackRef}
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            aria-valuemin={MIN_SIDEBAR_WIDTH}
            aria-valuemax={MAX_SIDEBAR_WIDTH}
            aria-valuenow={width}
            tabIndex={0}
            title="Drag to resize sidebar (double-click to reset)"
            onPointerMove={(e) => updateHandleVerticalPosition(e.clientY)}
            onPointerDown={handleResizePointerDown}
            onDoubleClick={() => onWidthChange(DEFAULT_SIDEBAR_WIDTH)}
            onKeyDown={handleResizeKeyDown}
            className="group/resize absolute top-0 -right-[6px] bottom-0 z-20 w-[12px] cursor-col-resize select-none focus-visible:outline-none"
          >
            {/* Thin Vertical Divider Line */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 transition-all duration-150 ${
                isResizing
                  ? 'w-[2.5px] bg-gradient-to-b from-[#1769FF]/75 via-[#8257F5]/85 to-[#1769FF]/75 shadow-[0_0_10px_rgba(23,105,255,0.35)]'
                  : 'w-[1px] bg-[#07152E]/[0.07] group-hover/resize:w-[2px] group-hover/resize:bg-gradient-to-b group-hover/resize:from-[#1769FF]/55 group-hover/resize:via-[#8257F5]/70 group-hover/resize:to-[#1769FF]/55 group-focus-visible/resize:w-[2px] group-focus-visible/resize:bg-[#1769FF]'
              }`}
            />

            {/* Circular Drag Handle with Left-Right Arrow (Visible on Hover / Active Drag / Focus) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-[var(--handle-y,50%)] left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[opacity,transform,background-color,border-color,color,box-shadow] duration-150 ${
                isResizing
                  ? 'scale-105 border-[#1769FF] bg-[#1769FF] text-white opacity-100 shadow-[0_6px_18px_rgba(23,105,255,0.38)]'
                  : 'scale-90 border-[#DCE7F7] bg-white/95 text-[#1769FF] opacity-0 shadow-[0_4px_14px_rgba(7,21,46,0.14)] group-hover/resize:scale-100 group-hover/resize:opacity-100 group-focus-visible/resize:scale-100 group-focus-visible/resize:opacity-100'
              }`}
            >
              <MoveHorizontal className="h-3.5 w-3.5" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile / Tablet Slide-Over Sidebar Drawer docked cleanly below the 64px top navbar */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.dashboard.sidebarNavAria}
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-[64px] bottom-0 z-40 transition-[visibility] duration-300 lg:hidden ${
          mobileOpen ? 'visible' : 'pointer-events-none invisible'
        }`}
      >
        <div
          aria-hidden="true"
          onClick={onCloseMobile}
          className={`fixed inset-x-0 top-[64px] bottom-0 bg-[#07152E]/35 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`${surfaceClass} fixed top-[64px] bottom-0 left-0 z-10 flex w-[240px] max-w-[82vw] flex-col overflow-y-auto px-4 pt-3 pb-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {renderSidebarBody(true)}
        </aside>
      </div>
    </>
  );
};
