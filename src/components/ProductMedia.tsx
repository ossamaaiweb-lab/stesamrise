import { useState } from 'react';
import { SchematicType } from '../shared/catalogTypes';

export function TechnicalSchematic({
  type,
  className = 'w-10 h-10',
}: {
  type: SchematicType;
  className?: string;
}) {
  switch (type) {
    case 'bolt':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M14 10h20v8H14z" stroke="currentColor" strokeWidth="2" />
          <path d="M20 10v8M28 10v8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M19 18v21l5 3 5-3V18" stroke="currentColor" strokeWidth="2" />
          <path d="M19 24h10M19 29h10M19 34h10" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'screw':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M13 10h22l-6 7H19l-6-7z" stroke="currentColor" strokeWidth="2" />
          <path d="M21 17v19l3 5 3-5V17" stroke="currentColor" strokeWidth="2" />
          <path d="M20 22l8-2M20 27l8-2M20 32l8-2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'nut':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <polygon points="24,7 39,15.5 39,32.5 24,41 9,32.5 9,15.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="7.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="11" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
      );
    case 'washer':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="6.5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'anchor':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="7" width="8" height="30" stroke="currentColor" strokeWidth="2" />
          <path d="M15 24h18M17 37h14l-3 5h-8l-3-5z" stroke="currentColor" strokeWidth="2" />
          <path d="M17 14h14" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'bracket':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M11 9h8v22h20v8H11V9z" stroke="currentColor" strokeWidth="2" />
          <circle cx="15" cy="15" r="1.5" fill="currentColor" />
          <circle cx="33" cy="35" r="1.5" fill="currentColor" />
          <path d="M19 23l8 8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'enclosure':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="8" width="30" height="32" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="13" width="20" height="10" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 29h20M18 16v4M24 16v4M30 16v4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'cable':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="18" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18.5" cy="27.5" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="29.5" cy="27.5" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'switch':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="9" width="30" height="30" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="15" y="15" width="18" height="18" stroke="currentColor" strokeWidth="1.8" />
          <path d="M24 20v8" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'socket':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="9" width="30" height="30" rx="2" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="20.5" cy="24" r="1.5" fill="currentColor" />
          <circle cx="27.5" cy="24" r="1.5" fill="currentColor" />
          <path d="M24 15v3M24 30v3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'breaker':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="13" y="7" width="22" height="34" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="19" y="19" width="10" height="8" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="36" r="2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'led':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="22" r="11" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="22" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 36v4M15 34l-2 3M33 34l2 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'pendant':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 6v13" stroke="currentColor" strokeWidth="2" />
          <path d="M18 6h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="19" y="19" width="10" height="13" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <path d="M17 32h14v3H17z" stroke="currentColor" strokeWidth="2" />
          <path d="M19 39l-2 3M24 39v4M29 39l2 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'wallLamp':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 10v28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 24h7" stroke="currentColor" strokeWidth="2" />
          <rect x="17" y="15" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M20 11l4-4 4 4M20 37l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'deskLamp':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 40h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 40l-4-16 14-12 10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 12h12l-2 5H27z" stroke="currentColor" strokeWidth="2" />
          <path d="M30 21v3M35 21l1 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

interface ProductImageProps {
  src: string;
  alt: string;
  schematic: SchematicType;
  focusClass?: string;
  fit?: 'cover' | 'contain';
  className?: string;
}

export function ProductImage({
  src,
  alt,
  schematic,
  focusClass = 'object-center',
  fit = 'cover',
  className = '',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F6F8] to-[#E5EBF1] text-[#10243A]/60 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <TechnicalSchematic type={schematic} className="w-12 h-12 text-[#1769AA]" />
        <span className="mt-2 text-xs font-medium text-center text-[#10243A]/70 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${focusClass} ${className}`}
    />
  );
}
