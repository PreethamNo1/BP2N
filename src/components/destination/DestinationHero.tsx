'use client';

import { useState } from 'react';
import type { Destination } from '@/types';
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder';

export default function DestinationHero({ destination }: { destination: Destination }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(destination.image && !failed);

  return (
    <div className="relative h-72 w-full bg-gradient-to-br from-[#101827] via-[#0c1422] to-[#07090d] sm:h-96">
      {showImage ? (
        <img
          src={destination.image!}
          alt={destination.name}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <PhotoPlaceholder label={`${destination.district} · ${destination.state}`} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-[#07090d]/45 to-transparent" />
      <div className="absolute bottom-6 left-6 right-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#ffb627] px-3 py-1 text-xs font-semibold capitalize text-[#07090d]">
            {destination.category.replace('-', ' ')}
          </span>
          <span className="rounded-full border border-white/15 bg-[#07090d]/70 px-3 py-1 text-xs text-white/90">
            {destination.district} · {destination.state}
          </span>
          {destination.isHiddenGem && (
            <span className="rounded-full bg-[#2f6bff]/30 px-3 py-1 text-xs font-medium text-blue-200 backdrop-blur-sm">
              Hidden Gem
            </span>
          )}
        </div>
        <h1 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">{destination.name}</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#cbd5e1] sm:text-base">{destination.tagline}</p>
        {showImage && destination.imageCredit && (
          <p className="mt-2 text-[11px] text-white/50">
            Photo: {destination.imageCredit} ({destination.imageLicense})
          </p>
        )}
      </div>
    </div>
  );
}
