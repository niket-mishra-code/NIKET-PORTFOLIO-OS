import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Desktop } from './components/Desktop';
import { Taskbar } from './components/Taskbar';
import { StartMenu } from './components/StartMenu';
import { CalendarFlyout } from './components/CalendarFlyout';
import Window from './components/Window';
import { WindowContent } from './components/WindowContent';
import { DESKTOP_APPS, TASKBAR_HEIGHT, WALLPAPERS, getAppById } from './data/apps';
import { useClock } from './hooks/useClock';
import { useIsMobile } from './hooks/useIsMobile';
import { useTheme } from './hooks/useTheme';
import { useMouseParallax } from './hooks/useMouseParallax';
import { usePortfolio } from './context/PortfolioContext';

const computeInitialGeometry = (app, cascadeIndex) => {
  const vw = window.innerWidth;
  const availableH = window.innerHeight - TASKBAR_HEIGHT;

  const width = Math.min(app.defaultSize.width, Math.max(app.minSize.width, vw - 48));
  const height = Math.min(app.defaultSize.height, Math.max(app.minSize.height, availableH - 48));

  const offset = (cascadeIndex % 6) * 28;
  const centeredX = Math.round((vw - width) / 2) + offset - 40;
  const centeredY = Math.round((availableH - height) / 2) + offset - 32;

  const x = Math.max(16, Math.min(centeredX, vw - width - 16));
  const y = Math.max(16, Math.min(centeredY, availableH - height - 16));

  return {
    position: { x, y },
    size: { width, height },
  };
};

export default function App() {
  const isMobile = useIsMobile();
  const clock = useClock();
  const { isDark, toggleTheme } = useTheme();
  const { refetchAll } = usePortfolio();

  // Smooth rAF cursor parallax & Fluent Reveal window border highlights.
  useMouseParallax(true);

  const [windows, setWindows] = useState([]);
  const [selectedIconId, setSelectedIconId] = useState(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [wallpaperId, setWallpaperId] = useState(WALLPAPERS[0].id);

  const zCounterRef = useRef(20);
  const cascadeRef = useRef(0);

  const appsById = useMemo(
    () => Object.fromEntries(DESKTOP_APPS.map((app) => [app.id, app])),
    []
  );

  const wallpaper = useMemo(
    () => WALLPAPERS.find((wp) => wp.id === wallpaperId) || WALLPAPERS[0],
    [wallpaperId]
  );

  const activeWindowId = useMemo(() => {
    const visible = windows.filter((w) => !w.isMinimized);
    if (visible.length === 0) return null;
    return visible.reduce((top, curr) => (curr.zIndex > top.zIndex ? curr : top)).id;
  }, [windows]);

  const nextZ = () => {
    zCounterRef.current += 1;
    return zCounterRef.current;
  };

  const openApp = useCallback((appId) => {
    const app = getAppById(appId);
    if (!app) return;

    setIsStartOpen(false);
    setIsCalendarOpen(false);
    setSelectedIconId(appId);

    setWindows((prev) => {
      const existing = prev.find((w) => w.id === appId);
      const zIndex = nextZ();

      if (existing) {
        return prev.map((w) =>
          w.id === appId ? { ...w, isMinimized: false, zIndex } : w
        );
      }

      const { position, size } = computeInitialGeometry(app, cascadeRef.current);
      cascadeRef.current += 1;

      return [
        ...prev,
        {
          id: appId,
          isMinimized: false,
          isMaximized: false,
          zIndex,
          position,
          size,
        },
      ];
    });
  }, []);

  const focusWindow = useCallback((appId) => {
    setIsStartOpen(false);
    setIsCalendarOpen(false);
    setWindows((prev) => {
      const target = prev.find((w) => w.id === appId);
      if (!target) return prev;
      const highest = Math.max(...prev.map((w) => w.zIndex));
      if (target.zIndex === highest && !target.isMinimized) return prev;
      const zIndex = nextZ();
      return prev.map((w) =>
        w.id === appId ? { ...w, zIndex, isMinimized: false } : w
      );
    });
  }, []);

  const closeWindow = useCallback((appId) => {
    setWindows((prev) => prev.filter((w) => w.id !== appId));
  }, []);

  const minimizeWindow = useCallback((appId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === appId ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const toggleMaximizeWindow = useCallback((appId) => {
    const zIndex = nextZ();
    setWindows((prev) =>
      prev.map((w) =>
        w.id === appId
          ? { ...w, isMaximized: !w.isMaximized, isMinimized: false, zIndex }
          : w
      )
    );
  }, []);

  const moveWindow = useCallback((appId, position) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === appId ? { ...w, position } : w))
    );
  }, []);

  const resizeWindow = useCallback((appId, position, size) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === appId ? { ...w, position, size } : w))
    );
  }, []);

  const handleTaskbarAppClick = useCallback(
    (appId) => {
      setIsStartOpen(false);
      setIsCalendarOpen(false);
      const target = windows.find((w) => w.id === appId);
      if (!target) {
        openApp(appId);
        return;
      }
      if (target.isMinimized) {
        focusWindow(appId);
      } else if (activeWindowId === appId) {
        minimizeWindow(appId);
      } else {
        focusWindow(appId);
      }
    },
    [windows, activeWindowId, openApp, focusWindow, minimizeWindow]
  );

  const handleCloseAll = useCallback(() => {
    setWindows([]);
    setSelectedIconId(null);
  }, []);

  const handleCycleWallpaper = useCallback(() => {
    setWallpaperId((current) => {
      const idx = WALLPAPERS.findIndex((wp) => wp.id === current);
      return WALLPAPERS[(idx + 1) % WALLPAPERS.length].id;
    });
  }, []);

  const handleDesktopBackgroundClick = useCallback(() => {
    setSelectedIconId(null);
    setIsStartOpen(false);
    setIsCalendarOpen(false);
  }, []);

  // Dismiss popups cleanly with Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsStartOpen(false);
        setIsCalendarOpen(false);
        setSelectedIconId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Clamp open desktop windows when browser viewport shrinks
  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const availableH = window.innerHeight - TASKBAR_HEIGHT;

      setWindows((prev) =>
        prev.map((win) => {
          const app = appsById[win.id];
          if (!app) return win;
          const width = Math.max(app.minSize.width, Math.min(win.size.width, vw));
          const height = Math.max(app.minSize.height, Math.min(win.size.height, availableH));
          const x = Math.max(-(width - 110), Math.min(win.position.x, vw - 110));
          const y = Math.max(0, Math.min(win.position.y, Math.max(0, availableH - 38)));
          return {
            ...win,
            position: { x, y },
            size: { width, height },
          };
        })
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [appsById]);

  const openWindowIds = useMemo(() => windows.map((w) => w.id), [windows]);

  return (
    <Desktop
      apps={DESKTOP_APPS}
      wallpaper={wallpaper}
      isDark={isDark}
      selectedIconId={selectedIconId}
      hasOpenWindows={windows.length > 0}
      isMobile={isMobile}
      onSelectIcon={setSelectedIconId}
      onOpenApp={openApp}
      onCycleWallpaper={handleCycleWallpaper}
      onToggleTheme={toggleTheme}
      onCloseAll={handleCloseAll}
      onDesktopBackgroundClick={handleDesktopBackgroundClick}
      onRefresh={refetchAll}
    >
      {/* Active & minimized app windows */}
      {windows.map((win) => {
        const app = appsById[win.id];
        if (!app) return null;

        return (
          <Window
            key={win.id}
            id={win.id}
            title={app.title}
            app={app}
            position={win.position}
            size={win.size}
            minSize={app.minSize}
            zIndex={win.zIndex}
            isActive={activeWindowId === win.id && !win.isMinimized}
            isMinimized={win.isMinimized}
            isMaximized={win.isMaximized}
            isMobile={isMobile}
            onFocus={focusWindow}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onToggleMaximize={toggleMaximizeWindow}
            onMove={moveWindow}
            onResize={resizeWindow}
          >
            <WindowContent app={app} onOpenApp={openApp} />
          </Window>
        );
      })}

      {/* Start Menu popup */}
      <StartMenu
        isOpen={isStartOpen}
        isDark={isDark}
        apps={DESKTOP_APPS}
        openWindowIds={openWindowIds}
        wallpaperId={wallpaperId}
        onToggleTheme={toggleTheme}
        onSelectWallpaper={setWallpaperId}
        onOpenApp={openApp}
        onCloseAll={handleCloseAll}
        onClose={() => setIsStartOpen(false)}
      />

      {/* Calendar / Clock flyout */}
      <CalendarFlyout
        isOpen={isCalendarOpen}
        now={clock.now}
        timeWithSeconds={clock.timeWithSeconds}
        fullDate={clock.fullDate}
      />

      {/* Bottom Taskbar */}
      <Taskbar
        openWindows={windows}
        activeWindowId={activeWindowId}
        appsById={appsById}
        isDark={isDark}
        isStartOpen={isStartOpen}
        isCalendarOpen={isCalendarOpen}
        clock={clock}
        onToggleTheme={toggleTheme}
        onToggleStart={() => {
          setIsCalendarOpen(false);
          setIsStartOpen((open) => !open);
        }}
        onToggleCalendar={() => {
          setIsStartOpen(false);
          setIsCalendarOpen((open) => !open);
        }}
        onTaskbarAppClick={handleTaskbarAppClick}
      />
    </Desktop>
  );
}
