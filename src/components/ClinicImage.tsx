import { useState } from 'react';
import { Smile } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Alder & Grove Dental',
  priority = false,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-clinic-surface-variant via-clinic-surface-low to-clinic-surface-container text-clinic-primary ${className}`}
      >
        <Smile className="w-6 h-6 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-clinic-ink-muted px-4 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
