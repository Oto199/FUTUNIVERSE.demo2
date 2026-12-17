import React, { useEffect, useRef } from 'react';
import { HOLIDAY_THEME_ENABLED } from '../../lib/holidayTheme';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayOffset: number;
  swaySpeed: number;
  opacity: number;
  isGold: boolean;
}

/**
 * Lightweight 60fps canvas snowfall + subtle champagne gold winter dust.
 * Mounted once at root; pointer-events-none so it never blocks clicks.
 * Respects prefers-reduced-motion automatically.
 */
export const HolidaySnowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!HOLIDAY_THEME_ENABLED) return;
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = width < 640 ? 34 : 58;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.6,
      vy: 0.45 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.35,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      opacity: 0.35 + Math.random() * 0.5,
      isGold: idx % 7 === 0
    }));

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(tick * f.swaySpeed + f.swayOffset) * 0.35;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (f.isGold) {
          ctx.fillStyle = `rgba(229, 190, 103, ${f.opacity * 0.75})`;
        } else {
          ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity})`;
        }
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (!HOLIDAY_THEME_ENABLED) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none select-none"
    />
  );
};
