'use client';

import { useEffect, useRef, useState } from 'react';
import LineSpiral from '@/components/reactbits/LineSpiral';

export default function SiteBackground() {
  const layerRef = useRef<HTMLDivElement>(null);
  const [dpr, setDpr] = useState<number | undefined>(undefined);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const syncDpr = () => {
      const lowCores =
        typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;
      const smallScreen = window.innerWidth < 768;
      setDpr(smallScreen || lowCores ? 1 : undefined);
    };
    syncDpr();
    window.addEventListener('resize', syncDpr, { passive: true });
    return () => window.removeEventListener('resize', syncDpr);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const syncPause = () => {
      setPaused(Boolean(document.hidden || mq?.matches));
    };
    syncPause();
    document.addEventListener('visibilitychange', syncPause);
    mq?.addEventListener?.('change', syncPause);
    return () => {
      document.removeEventListener('visibilitychange', syncPause);
      mq?.removeEventListener?.('change', syncPause);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    let raf = 0;
    const updateParallax = () => {
      raf = 0;
      const el = layerRef.current;
      if (!el) return;
      const shift = Math.min(48, window.scrollY * 0.035);
      el.style.transform = `translate3d(0, ${-shift.toFixed(1)}px, 0) scale(1.06)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="linespiral-fallback pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={layerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.06)' }}
      >
        <LineSpiral
          colors={['#fff4e0', '#ffb627', '#2f6bff']}
          speed={0.68}
          brightness={0.65}
          glow={0.5}
          lines={5}
          layers={3}
          opacity={0.9}
          dpr={dpr}
          paused={paused}
        />
      </div>
      <div className="absolute inset-0 bg-[#07090d]/[0.62]" />
    </div>
  );
}
