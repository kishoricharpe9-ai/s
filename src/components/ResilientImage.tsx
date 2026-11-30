import { useState } from 'react';
import { AudioWaveform } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isAvatar?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  isAvatar = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isAvatar) {
      return (
        <div
          aria-label={alt}
          className={`flex items-center justify-center bg-[#2a2a2a] text-[#ffb77d] font-display font-semibold text-xs border border-[#564334]/60 ${className}`}
        >
          CS
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#201f1f] via-[#1c1b1b] to-[#0e0e0e] text-[#ddc1ae] p-4 ${className}`}
      >
        <AudioWaveform className="w-8 h-8 text-[#ffb77d]/80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-display text-xs tracking-wider uppercase text-[#ffb77d]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
