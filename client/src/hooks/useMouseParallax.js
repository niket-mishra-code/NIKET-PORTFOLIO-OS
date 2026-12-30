import { useEffect } from 'react';

const LERP_FACTOR = 0.14;
const EPSILON = 0.0005;
const WINDOW_GLOW_PROXIMITY = 220;

/**
 * Tracks mouse pointer movement via requestAnimationFrame with smooth damping.
 * Writes CSS custom properties directly onto :root and open window nodes so
 * parallax motion and border highlights stay silky at 60-120fps with zero React re-renders.
 */
export function useMouseParallax(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return undefined;

    const root = document.documentElement;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let targetActive = 0;
    let currentActive = 0;
    let rafId = null;

    const updateWindowGlows = (x, y, activeStrength) => {
      const nodes = document.querySelectorAll('[data-window-glow]');
      for (let i = 0; i < nodes.length; i += 1) {
        const el = nodes[i];
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        const wx = x - rect.left;
        const wy = y - rect.top;

        // Distance from cursor to window rectangle (0 when inside window).
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        const dist = Math.hypot(dx, dy);

        const proximity =
          dist >= WINDOW_GLOW_PROXIMITY ? 0 : 1 - dist / WINDOW_GLOW_PROXIMITY;

        el.style.setProperty('--wx', `${wx.toFixed(1)}px`);
        el.style.setProperty('--wy', `${wy.toFixed(1)}px`);
        el.style.setProperty('--window-glow-opacity', (proximity * activeStrength).toFixed(3));
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * LERP_FACTOR;
      currentY += (targetY - currentY) * LERP_FACTOR;
      currentActive += (targetActive - currentActive) * 0.12;

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const mx = (currentX / vw) * 2 - 1;
      const my = (currentY / vh) * 2 - 1;

      root.style.setProperty('--mx', mx.toFixed(4));
      root.style.setProperty('--my', my.toFixed(4));
      root.style.setProperty('--px', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--py', `${currentY.toFixed(1)}px`);
      root.style.setProperty('--pointer-active', currentActive.toFixed(3));

      updateWindowGlows(currentX, currentY, currentActive);

      const distRemaining =
        Math.abs(targetX - currentX) +
        Math.abs(targetY - currentY) +
        Math.abs(targetActive - currentActive) * 100;

      if (distRemaining > EPSILON * 100) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        // Snap cleanly to final settled values and sleep until next movement.
        currentX = targetX;
        currentY = targetY;
        currentActive = targetActive;
        const finalMx = (currentX / vw) * 2 - 1;
        const finalMy = (currentY / vh) * 2 - 1;
        root.style.setProperty('--mx', finalMx.toFixed(4));
        root.style.setProperty('--my', finalMy.toFixed(4));
        root.style.setProperty('--px', `${currentX.toFixed(1)}px`);
        root.style.setProperty('--py', `${currentY.toFixed(1)}px`);
        root.style.setProperty('--pointer-active', currentActive.toFixed(3));
        updateWindowGlows(currentX, currentY, currentActive);
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      targetActive = 1;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      targetX = window.innerWidth / 2;
      targetY = window.innerHeight / 2;
      targetActive = 0;
      scheduleFrame();
    };

    const handleReducedMotionChange = (e) => {
      if (e.matches && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        root.style.setProperty('--mx', '0');
        root.style.setProperty('--my', '0');
        root.style.setProperty('--pointer-active', '0');
        updateWindowGlows(-999, -999, 0);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener('change', handleReducedMotionChange);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      if (reducedMotion.removeEventListener) {
        reducedMotion.removeEventListener('change', handleReducedMotionChange);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);
}
