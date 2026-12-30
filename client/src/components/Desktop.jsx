import React, { useEffect, useRef, useState } from 'react';
import { Monitor, RefreshCw, Sparkles, Sun, Moon, XSquare } from 'lucide-react';
import { DesktopIcon } from './DesktopIcon';
import { WALLPAPERS } from '../data/apps';

export function Desktop({
  apps,
  wallpaper,
  isDark,
  selectedIconId,
  hasOpenWindows,
  isMobile,
  onSelectIcon,
  onOpenApp,
  onCycleWallpaper,
  onToggleTheme,
  onCloseAll,
  onDesktopBackgroundClick,
  onRefresh,
  children,
}) {
  const [contextMenu, setContextMenu] = useState(null);
  const [refreshPulse, setRefreshPulse] = useState(false);
  const refreshTimerRef = useRef(null);

  useEffect(() => () => {
    if (refreshTimerRef.current) {
      window.clearTimeout(refreshTimerRef.current);
    }
  }, []);

  useEffect(() => {
    if (!contextMenu) return undefined;

    const handleOutside = (e) => {
      if (e.target.closest?.('[role="menu"]')) return;
      setContextMenu(null);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setContextMenu(null);
    };

    window.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [contextMenu]);

  const handleContextMenu = (e) => {
    if (isMobile) return;
    if (e.target.closest('button, [role="dialog"], [role="menu"]')) {
      return;
    }
    if (e.target !== e.currentTarget && !e.target.closest('[data-desktop-surface]')) {
      return;
    }
    e.preventDefault();
    onDesktopBackgroundClick();
    const menuWidth = 212;
    const menuHeight = 204;
    const x = Math.min(e.clientX, window.innerWidth - menuWidth - 8);
    const y = Math.min(e.clientY, window.innerHeight - menuHeight - 56);
    setContextMenu({ x, y });
  };

  const handleBackgroundClick = () => {
    setContextMenu(null);
    onDesktopBackgroundClick();
  };

  const handleRefresh = () => {
    setContextMenu(null);
    setRefreshPulse(true);
    onRefresh?.();
    if (refreshTimerRef.current) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => setRefreshPulse(false), 320);
  };

  const activeRibbonColors = isDark ? wallpaper.ribbonColors : wallpaper.lightRibbonColors;

  return (
    <main
      onClick={handleBackgroundClick}
      onContextMenu={handleContextMenu}
      className="relative h-[100dvh] w-screen overflow-hidden select-none bg-[#dbeafe] dark:bg-[#061126]"
    >
      {/* Crossfading base wallpaper gradients for silky Dark/Light transition */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundImage: wallpaper.base }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ backgroundImage: wallpaper.lightBase }}
      />

      {/* Far parallax layer: soft bloom gradient orbs */}
      <div aria-hidden="true" className="parallax-layer-far pointer-events-none absolute inset-0">
        <div
          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: wallpaper.orbs.join(', ') }}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ backgroundImage: wallpaper.lightOrbs.join(', ') }}
        />
      </div>

      {/* Mid parallax layer: sculpted Windows 11-inspired translucent bloom petals & ribbons */}
      <div aria-hidden="true" className="parallax-layer-mid pointer-events-none absolute inset-0">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className={`h-full w-full transition-opacity duration-500 ${
            isDark ? 'opacity-55 mix-blend-screen' : 'opacity-50 mix-blend-normal'
          }`}
        >
          <defs>
            <radialGradient id="bloom-petal-1" cx="50%" cy="50%" r="55%">
              <stop
                offset="0%"
                stopColor={activeRibbonColors[0]}
                stopOpacity={isDark ? '0.6' : '0.45'}
              />
              <stop
                offset="65%"
                stopColor={activeRibbonColors[1]}
                stopOpacity={isDark ? '0.22' : '0.18'}
              />
              <stop offset="100%" stopColor={activeRibbonColors[2]} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bloom-ribbon-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                stopColor={activeRibbonColors[0]}
                stopOpacity={isDark ? '0.58' : '0.48'}
              />
              <stop
                offset="50%"
                stopColor="#ffffff"
                stopOpacity={isDark ? '0.32' : '0.72'}
              />
              <stop
                offset="100%"
                stopColor={activeRibbonColors[2]}
                stopOpacity={isDark ? '0.14' : '0.3'}
              />
            </linearGradient>
          </defs>
          <path
            d="M280 560 C 440 240, 860 150, 1140 420 C 960 360, 680 390, 460 660 C 370 740, 220 690, 280 560 Z"
            fill="url(#bloom-petal-1)"
          />
          <path
            d="M360 690 C 520 430, 870 360, 1180 560 C 970 500, 720 560, 540 760 C 440 840, 300 790, 360 690 Z"
            fill="url(#bloom-petal-1)"
            opacity="0.72"
          />
          <path
            d="M190 540 Q 620 220 1240 490"
            fill="none"
            stroke="url(#bloom-ribbon-stroke)"
            strokeWidth="1.8"
          />
          <path
            d="M250 700 Q 740 380 1270 610"
            fill="none"
            stroke="url(#bloom-ribbon-stroke)"
            strokeWidth="1.2"
            opacity="0.65"
          />
        </svg>
      </div>

      {/* Near ambient cursor spotlight following smoothed pointer */}
      <div aria-hidden="true" className="desktop-ambient-glow pointer-events-none absolute inset-0" />

      {/* Subtle vignette for icon & taskbar contrast */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 40%, rgba(2,6,23,0.42) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0) 45%, rgba(148,163,184,0.22) 100%)',
        }}
      />

      {/* Desktop Icons Grid (kept crisp and static — zero parallax transform) */}
      <div
        data-desktop-surface="true"
        className={`os-scroll relative z-10 h-[calc(100dvh-48px)] w-full overflow-y-auto overscroll-contain p-3 pb-20 transition-opacity duration-200 sm:overflow-hidden sm:p-4 sm:pb-4 ${
          refreshPulse ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <div className="grid grid-cols-3 justify-items-center gap-x-2 gap-y-3 sm:inline-grid sm:h-full sm:grid-flow-col sm:grid-cols-none sm:grid-rows-[repeat(auto-fill,96px)] sm:content-start sm:items-start sm:justify-items-start sm:gap-x-3 sm:gap-y-2">
          {apps.map((app) => (
            <DesktopIcon
              key={app.id}
              app={app}
              isSelected={selectedIconId === app.id}
              isMobile={isMobile}
              onSelect={onSelectIcon}
              onOpen={onOpenApp}
            />
          ))}
        </div>
      </div>

      {/* Whisper-quiet helper hint until the first window is opened */}
      {!hasOpenWindows && (
        <div className="pointer-events-none fixed bottom-16 left-1/2 z-10 max-w-[calc(100vw-24px)] -translate-x-1/2 rounded-full border border-slate-900/10 bg-white/55 px-3.5 py-1.5 text-center text-[11px] font-medium text-slate-700 shadow-sm backdrop-blur-md transition-colors duration-300 sm:whitespace-nowrap dark:border-white/10 dark:bg-slate-950/30 dark:text-white/65 dark:shadow-none">
          {isMobile
            ? 'Tap any icon or Start to open a window'
            : 'Double-click an icon to open  •  Move mouse for parallax'}
        </div>
      )}

      {/* Windows layer */}
      {children}

      {/* Right-click desktop context menu */}
      {contextMenu && (
        <div
          role="menu"
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          style={{ left: contextMenu.x, top: contextMenu.y }}
          className="fixed z-[950] w-[212px] animate-menu-fade overflow-hidden rounded-xl border border-slate-900/10 bg-white/85 p-1.5 shadow-flyout-light backdrop-blur-2xl transition-colors duration-200 dark:border-white/15 dark:bg-[#0f172a]/90 dark:shadow-flyout"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleRefresh}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-900/[0.07] dark:text-slate-100 dark:hover:bg-white/10"
          >
            <RefreshCw className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
            Refresh
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onToggleTheme();
              setContextMenu(null);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-900/[0.07] dark:text-slate-100 dark:hover:bg-white/10"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-sky-600" />
            )}
            Switch to {isDark ? 'Light' : 'Dark'} Mode
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onCycleWallpaper();
              setContextMenu(null);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-900/[0.07] dark:text-slate-100 dark:hover:bg-white/10"
          >
            <Monitor className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            Next Wallpaper
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onOpenApp('about');
              setContextMenu(null);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-900/[0.07] dark:text-slate-100 dark:hover:bg-white/10"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300" />
            Open About Me
          </button>
          <div className="my-1 border-t border-slate-900/10 dark:border-white/10" />
          <button
            type="button"
            role="menuitem"
            disabled={!hasOpenWindows}
            onClick={() => {
              onCloseAll();
              setContextMenu(null);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-900/[0.07] disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-100 dark:hover:bg-white/10"
          >
            <XSquare className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400" />
            Close All Windows
          </button>
          <div className="mt-1 px-2.5 pb-1 pt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
            Theme: {WALLPAPERS.find((w) => w.id === wallpaper.id)?.name} ({isDark ? 'Dark' : 'Light'})
          </div>
        </div>
      )}
    </main>
  );
}
