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
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#231914] via-[#171618] to-[#0E0E10] px-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Flame className="h-7 w-7 text-[#FF5714]/80" aria-hidden="true" />
        <span className="font-display text-lg font-bold tracking-wide text-[#F6F1EA]/90">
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
