import React, { useEffect, useRef, useState } from 'react';
import { Copy, Minus, Square, X } from 'lucide-react';
import { AppIcon } from './AppIcon';
import { TASKBAR_HEIGHT } from '../data/apps';

const RESIZE_HANDLES = [
  { dir: 'n', className: 'top-[-3px] left-3 right-3 h-[7px] cursor-ns-resize' },
  { dir: 's', className: 'bottom-[-3px] left-3 right-3 h-[7px] cursor-ns-resize' },
  { dir: 'w', className: 'left-[-3px] top-3 bottom-3 w-[7px] cursor-ew-resize' },
  { dir: 'e', className: 'right-[-3px] top-3 bottom-3 w-[7px] cursor-ew-resize' },
  { dir: 'nw', className: 'top-[-4px] left-[-4px] h-3.5 w-3.5 cursor-nwse-resize' },
  { dir: 'ne', className: 'top-[-4px] right-[-4px] h-3.5 w-3.5 cursor-nesw-resize' },
  { dir: 'sw', className: 'bottom-[-4px] left-[-4px] h-3.5 w-3.5 cursor-nesw-resize' },
  { dir: 'se', className: 'bottom-[-4px] right-[-4px] h-3.5 w-3.5 cursor-nwse-resize' },
];

const CURSOR_BY_DIR = {
  n: 'ns-resize',
  s: 'ns-resize',
  e: 'ew-resize',
  w: 'ew-resize',
  nw: 'nwse-resize',
  se: 'nwse-resize',
  ne: 'nesw-resize',
  sw: 'nesw-resize',
};

/**
 * Reusable Windows-style Window component.
 * Supports dragging, 8-way resizing, minimizing, maximizing, closing,
 * focus elevation, dark/light themes, cursor-tracked border highlight,
 * and automatic full-screen mode on mobile viewports.
 */
export default function Window({
  id,
  title,
  app,
  position,
  size,
  minSize = { width: 320, height: 240 },
  zIndex = 20,
  isActive = false,
  isMinimized = false,
  isMaximized = false,
  isMobile = false,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onResize,
  children,
}) {
  const [isInteracting, setIsInteracting] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, []);

  const attachPointerSession = (onPointerMove, cursor) => {
    if (cleanupRef.current) {
      cleanupRef.current();
    }

    const prevUserSelect = document.body.style.userSelect;
    const prevCursor = document.body.style.cursor;
    document.body.style.userSelect = 'none';
    if (cursor) document.body.style.cursor = cursor;
    setIsInteracting(true);

    const endSession = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endSession);
      window.removeEventListener('pointercancel', endSession);
      document.body.style.userSelect = prevUserSelect;
      document.body.style.cursor = prevCursor;
      setIsInteracting(false);
      cleanupRef.current = null;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endSession);
    window.addEventListener('pointercancel', endSession);
    cleanupRef.current = endSession;
  };

  const handleTitlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest('button')) return;

    onFocus?.(id);
    if (isMobile) return;

    let anchorPointerX = e.clientX;
    let anchorPointerY = e.clientY;
    let dragOriginX = position.x;
    let dragOriginY = position.y;
    const startedFromMaximized = isMaximized;
    let hasUnmaximized = false;

    const handleMove = (moveEvent) => {
      const dx = moveEvent.clientX - anchorPointerX;
      const dy = moveEvent.clientY - anchorPointerY;

      if (startedFromMaximized && !hasUnmaximized) {
        if (Math.hypot(dx, dy) < 5) return;
        const vw = window.innerWidth;
        const ratio = Math.max(0.15, Math.min(0.85, moveEvent.clientX / vw));
        dragOriginX = Math.max(0, Math.min(vw - size.width, moveEvent.clientX - size.width * ratio));
        dragOriginY = Math.max(0, moveEvent.clientY - 18);
        anchorPointerX = moveEvent.clientX;
        anchorPointerY = moveEvent.clientY;
        onToggleMaximize?.(id);
        onMove?.(id, { x: dragOriginX, y: dragOriginY });
        hasUnmaximized = true;
        return;
      }

      const vw = window.innerWidth;
      const maxTop = window.innerHeight - TASKBAR_HEIGHT - 38;
      const minLeft = -(size.width - 110);
      const maxLeft = vw - 110;

      const nextX = Math.max(minLeft, Math.min(dragOriginX + dx, maxLeft));
      const nextY = Math.max(0, Math.min(dragOriginY + dy, maxTop));

      onMove?.(id, { x: nextX, y: nextY });
    };

    attachPointerSession(handleMove, 'grabbing');
  };

  const handleResizePointerDown = (dir) => (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.stopPropagation();
    onFocus?.(id);

    const startPointerX = e.clientX;
    const startPointerY = e.clientY;
    const startX = position.x;
    const startY = position.y;
    const startW = size.width;
    const startH = size.height;
    const minW = minSize.width;
    const minH = minSize.height;

    const handleMove = (moveEvent) => {
      const vw = window.innerWidth;
      const maxBottom = window.innerHeight - TASKBAR_HEIGHT;
      const dx = moveEvent.clientX - startPointerX;
      const dy = moveEvent.clientY - startPointerY;

      let nextX = startX;
      let nextY = startY;
      let nextW = startW;
      let nextH = startH;

      if (dir.includes('e')) {
        nextW = Math.max(minW, Math.min(startW + dx, vw - startX));
      }
      if (dir.includes('w')) {
        const rightEdge = startX + startW;
        const clampedX = Math.max(0, Math.min(startX + dx, rightEdge - minW));
        nextX = clampedX;
        nextW = rightEdge - clampedX;
      }
      if (dir.includes('s')) {
        nextH = Math.max(minH, Math.min(startH + dy, maxBottom - startY));
      }
      if (dir.includes('n')) {
        const bottomEdge = startY + startH;
        const clampedY = Math.max(0, Math.min(startY + dy, bottomEdge - minH));
        nextY = clampedY;
        nextH = bottomEdge - clampedY;
      }

      onResize?.(
        id,
        { x: Math.round(nextX), y: Math.round(nextY) },
        { width: Math.round(nextW), height: Math.round(nextH) }
      );
    };

    attachPointerSession(handleMove, CURSOR_BY_DIR[dir]);
  };

  const handleTitleDoubleClick = (e) => {
    if (e.target.closest('button') || isMobile) return;
    onToggleMaximize?.(id);
  };

  const isFullScreen = isMobile || isMaximized;

  const style = isFullScreen
    ? {
        top: 0,
        left: 0,
        width: '100%',
        maxWidth: '100%',
        height: `calc(100dvh - ${TASKBAR_HEIGHT}px)`,
        zIndex,
      }
    : {
        top: position.y,
        left: position.x,
        width: size.width,
        height: size.height,
        zIndex,
      };

  return (
    <section
      role="dialog"
      aria-label={title}
      aria-hidden={isMinimized}
      data-window-glow={!isMinimized ? 'true' : undefined}
      style={style}
      onPointerDown={() => onFocus?.(id)}
      className={`${
        isMinimized ? 'hidden' : 'flex'
      } fixed flex-col overflow-hidden border backdrop-blur-2xl ${
        isInteracting
          ? 'transition-none'
          : 'animate-window-in transition-[box-shadow,border-color,background-color] duration-200'
      } ${
        isFullScreen ? 'rounded-none border-x-0 border-t-0' : 'rounded-xl'
      } ${
        isActive
          ? 'border-slate-900/[0.12] bg-white/85 shadow-window-light dark:border-white/20 dark:bg-[#0f172a]/85 dark:shadow-window'
          : 'border-slate-900/[0.08] bg-white/75 shadow-window-light-inactive dark:border-white/10 dark:bg-[#0f172a]/75 dark:shadow-window-inactive'
      }`}
    >
      {/* Subtle cursor-tracked ambient surface sheen */}
      <div aria-hidden="true" className="os-window-surface-glow" />

      {/* Windows-style title bar */}
      <header
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={handleTitleDoubleClick}
        className={`relative z-10 flex h-10 shrink-0 cursor-default select-none items-center justify-between border-b border-slate-900/[0.08] pl-3 transition-colors duration-200 dark:border-white/[0.08] ${
          isActive
            ? 'bg-slate-100/75 dark:bg-slate-900/65'
            : 'bg-slate-100/45 dark:bg-slate-900/40'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2.5 pr-2">
          <AppIcon app={app} size="xs" />
          <span
            className={`truncate text-[13px] font-medium tracking-[0.01em] ${
              isActive
                ? 'text-slate-900 dark:text-white'
                : 'text-slate-600 dark:text-slate-300/80'
            }`}
          >
            {title}
          </span>
        </div>

        {/* Window control buttons */}
        <div className="flex h-full shrink-0 items-center">
          <button
            type="button"
            onClick={() => onMinimize?.(id)}
            aria-label={`Minimize ${title}`}
            title="Minimize"
            className="flex h-full w-11 items-center justify-center text-slate-600 transition-colors hover:bg-slate-900/[0.08] hover:text-slate-900 active:bg-slate-900/[0.14] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>

          {!isMobile && (
            <button
              type="button"
              onClick={() => onToggleMaximize?.(id)}
              aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
              title={isMaximized ? 'Restore Down' : 'Maximize'}
              className="flex h-full w-11 items-center justify-center text-slate-600 transition-colors hover:bg-slate-900/[0.08] hover:text-slate-900 active:bg-slate-900/[0.14] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15"
            >
              {isMaximized ? (
                <Copy className="h-3 w-3 -scale-x-100" strokeWidth={1.8} />
              ) : (
                <Square className="h-3 w-3" strokeWidth={1.8} />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onClose?.(id)}
            aria-label={`Close ${title}`}
            title="Close"
            className="flex h-full w-11 items-center justify-center text-slate-600 transition-colors hover:bg-[#c42b1c] hover:text-white active:bg-[#b32618] dark:text-slate-300 dark:hover:bg-[#c42b1c] dark:hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* Window body */}
      <div className="os-scroll relative z-10 flex-1 overflow-auto overscroll-contain text-slate-900 dark:text-slate-100">
        {children}
      </div>

      {/* Fluent Reveal cursor-tracked 1.5px border highlight overlay */}
      {!isFullScreen && <div aria-hidden="true" className="os-window-border-glow" />}

      {/* 8-way resize handles (desktop + non-maximized only) */}
      {!isFullScreen &&
        RESIZE_HANDLES.map((handle) => (
          <div
            key={handle.dir}
            role="presentation"
            onPointerDown={handleResizePointerDown(handle.dir)}
            className={`absolute z-40 touch-none ${handle.className}`}
          />
        ))}
    </section>
  );
}
