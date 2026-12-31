import { useState } from 'react';
import { Flame } from 'lucide-react';

interface FoodImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function FoodImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'BRASA HOUSE',
  loading = 'lazy',
}: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2a1d16] via-[#1a1512] to-[#0e0c0b] px-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Flame className="h-7 w-7 text-[#FF5A1F]" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide text-[#F7F1E7]/90">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
