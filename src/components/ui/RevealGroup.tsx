'use client';

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export interface RevealGroupProps {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  y?: number;
  className?: string;
}

export default function RevealGroup({
  children,
  stagger = 75,
  delay = 0,
  y = 24,
  className = ''
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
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
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const items = Children.toArray(children);

  return (
    <div ref={ref} className={className}>
      {items.map((child, index) => (
        <div
          key={index}
          data-revealed={revealed ? 'true' : undefined}
          style={
            {
              '--reveal-delay': `${delay + index * stagger}ms`,
              '--reveal-y': `${y}px`
            } as CSSProperties
          }
          className="reveal-item flex flex-col"
        >
          {child}
        </div>
      ))}
    </div>
  );
}
