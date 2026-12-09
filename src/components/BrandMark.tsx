import React from 'react';

interface BrandMarkProps {
  officialLogoSrc?: string;
  size?: 'header' | 'drawer' | 'footer';
  className?: string;
}

/**
 * Official BrandMark for Fábrica de Massa de Pastel Sabor dos Corações.
 * Preserves original aspect ratio, three hearts, typography, and tagline.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  officialLogoSrc = '/images/logo-sabor-dos-coracoes.webp',
  size = 'header',
  className = '',
}) => {
  const sizeClasses =
    size === 'footer'
      ? 'h-20 sm:h-24 w-auto'
      : size === 'drawer'
        ? 'h-12 w-auto'
        : 'h-10 sm:h-11 w-auto';

  return (
    <span
      className={`relative inline-flex items-center shrink-0 ${className}`}
    >
      {/* Soft localized ambient highlight so dark crimson tagline remains readable on dark obsidian */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,242,242,0.16)_0%,transparent_72%)]"
      />
      <img
        src={officialLogoSrc}
        alt="Sabor dos Corações — Produzindo com carinho"
        decoding="async"
        className={`relative object-contain select-none ${sizeClasses}`}
        referrerPolicy="no-referrer"
      />
    </span>
  );
};
