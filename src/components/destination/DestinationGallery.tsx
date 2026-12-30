'use client';

import { useEffect, useRef, useState } from 'react';
import type { DestinationImage } from '@/types';
import DepthCarousel from '@/components/reactbits/DepthCarousel';
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder';

interface DestinationGalleryProps {
  images: DestinationImage[];
  placeName: string;
}

export default function DestinationGallery({ images, placeName }: DestinationGalleryProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenSrcs, setBrokenSrcs] = useState<Record<string, boolean>>({});

  const markBroken = (src: string) => {
    setBrokenSrcs(prev => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const validImages = images.filter(img => img.src && !brokenSrcs[img.src]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || images.length < 2) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };

    el.addEventListener('wheel', handleWheel, { capture: true, passive: true });
    return () => {
      el.removeEventListener('wheel', handleWheel, { capture: true });
    };
  }, [images.length]);

  if (validImages.length === 0) {
    return (
      <div className="h-[500px] w-full overflow-hidden rounded-2xl border border-white/10">
        <PhotoPlaceholder label={`Verified photos for ${placeName} will appear here once added.`} />
      </div>
    );
  }

  if (validImages.length === 1) {
    const single = validImages[0];
    return (
      <div className="space-y-2">
        <div className="flex h-[500px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#07090d]">
          <img
            src={single.src}
            alt={single.alt || placeName}
            className="h-full w-full object-contain"
            onError={() => markBroken(single.src)}
          />
        </div>
        <p className="text-xs text-[#a1aab8]">
          Photo: {single.credit} · License:{' '}
          {single.licenseUrl ? (
            <a
              href={single.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ffb627] hover:underline"
            >
              {single.license}
            </a>
          ) : (
            single.license
          )}
          {single.note ? ` · ${single.note}` : ''}
          {single.sourceUrl ? (
            <>
              {' · '}
              <a
                href={single.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffb627] hover:underline"
              >
                Source
              </a>
            </>
          ) : null}
        </p>
      </div>
    );
  }

  const current = validImages[activeIndex] ?? validImages[0];

  return (
    <div className="space-y-2">
      <div
        ref={wrapperRef}
        className="relative h-[500px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07090d]/60"
      >
        <DepthCarousel
          items={validImages.map(img => ({ image: img.src, alt: img.alt || placeName }))}
          cardWidth={340}
          cardHeight={410}
          onChange={index => setActiveIndex(index)}
        />
      </div>
      {current && (
        <p className="text-xs text-[#a1aab8]">
          Photo: {current.credit} · License:{' '}
          {current.licenseUrl ? (
            <a
              href={current.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ffb627] hover:underline"
            >
              {current.license}
            </a>
          ) : (
            current.license
          )}
          {current.note ? ` · ${current.note}` : ''}
          {current.sourceUrl ? (
            <>
              {' · '}
              <a
                href={current.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffb627] hover:underline"
              >
                Source
              </a>
            </>
          ) : null}
        </p>
      )}
    </div>
  );
}
