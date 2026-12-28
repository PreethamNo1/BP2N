'use client';

import { useState } from 'react';
import PhotoPlaceholder from '@/components/ui/PhotoPlaceholder';

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  placeholderLabel?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  onBroken?: () => void;
}

export default function SafeImage({
  src,
  alt,
  placeholderLabel,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  decoding = 'async',
  onBroken
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <PhotoPlaceholder label={placeholderLabel} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      onError={() => {
        setFailed(true);
        onBroken?.();
      }}
    />
  );
}
