'use client';

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: ElementType;
  className?: string;
}

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  once = true,
  as: Component = 'div',
  className = ''
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setRevealed(true);
          if (once) observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const style = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-y': `${y}px`
  } as CSSProperties;

  return (
    <Component
      ref={ref}
      data-revealed={revealed ? 'true' : undefined}
      style={style}
      className={`reveal-item ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
