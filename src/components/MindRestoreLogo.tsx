import React from 'react';

interface MindRestoreLogoProps {
  variant?: 'fullImage' | 'horizontal' | 'stacked' | 'iconOnly' | 'compact';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
  lightMode?: boolean; // when rendered on dark backgrounds
  priority?: boolean;
}

/**
 * Official Life Reset Pakistan Logo Mark
 * Renders the supplied original logo file (/images/logo.webp) unmodified.
 */
export const MindRestoreEmblem: React.FC<{
  className?: string;
  size?: number | string;
  sizes?: string;
  colorTheme?: 'default' | 'light';
  priority?: boolean;
}> = ({
  className = 'w-11 h-11',
  size,
  sizes = '48px',
  colorTheme = 'default',
  priority = false,
}) => {
  const isLight = colorTheme === 'light';

  return (
    <img
      src="/images/logo-96.webp"
      srcSet="/images/logo-96.webp 96w, /images/logo-192.webp 192w"
      sizes={sizes}
      alt="Life Reset Pakistan"
      width={96}
      height={96}
      decoding="async"
      loading={priority ? 'eager' : undefined}
      fetchPriority={priority ? 'high' : undefined}
      className={`${className} object-contain shrink-0 ${isLight ? 'rounded-md' : ''}`}
      style={size ? { width: size, height: size } : undefined}
    />
  );
};

export const MindRestoreLogo: React.FC<MindRestoreLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  showTagline = true,
  lightMode = false,
  priority = false,
}) => {
  const isLight = lightMode;
  const textColor = isLight ? 'text-white' : 'text-[#1C433E]';
  const taglineColor = isLight ? 'text-[#A3C2B1]' : 'text-[#6A947E]';
  const ruleBg = isLight ? 'bg-[#A3C2B1]/60' : 'bg-[#7BA28E]/70';

  // Dimension scaling
  const emblemSizeClass =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-14 h-14'
      : size === 'xl'
      ? 'w-20 h-20'
      : 'w-12 h-12';

  const emblemSizesAttr =
    size === 'sm'
      ? '36px'
      : size === 'lg'
      ? '56px'
      : size === 'xl'
      ? '80px'
      : '48px';

  const titleSizeClass =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
      ? 'text-2xl'
      : size === 'xl'
      ? 'text-3xl'
      : 'text-xl sm:text-[22px]';

  const subSizeClass =
    size === 'sm'
      ? 'text-[9px] tracking-[0.2em]'
      : size === 'lg'
      ? 'text-[11px] tracking-[0.22em]'
      : size === 'xl'
      ? 'text-[12px] tracking-[0.24em]'
      : 'text-[9.5px] sm:text-[10.5px] tracking-[0.2em]';

  if (variant === 'iconOnly') {
    return (
      <MindRestoreEmblem
        className={`${emblemSizeClass} ${className}`}
        sizes={emblemSizesAttr}
        colorTheme={isLight ? 'light' : 'default'}
        priority={priority}
      />
    );
  }

  // Stacked Layout (Directly matching the uploaded image presentation)
  if (variant === 'stacked' || variant === 'fullImage') {
    return (
      <div className={`flex flex-col items-center text-center select-none ${className}`}>
        <div className="relative mb-2 transition-transform duration-300 group-hover:scale-105">
          <MindRestoreEmblem
            className={size === 'xl' ? 'w-28 h-28' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14 sm:w-16 sm:h-16'}
            sizes={size === 'xl' ? '112px' : size === 'lg' ? '80px' : '64px'}
            colorTheme={isLight ? 'light' : 'default'}
            priority={priority}
          />
        </div>

        <span
          className={`font-heading font-bold ${textColor} tracking-tight leading-tight block ${
            size === 'xl' ? 'text-4xl' : size === 'lg' ? 'text-2xl' : 'text-xl sm:text-2xl'
          }`}
          style={{ letterSpacing: '-0.02em' }}
        >
          Life Reset Pakistan
        </span>

        {showTagline && (
          <div className="flex items-center justify-center gap-2.5 mt-1.5 w-full max-w-[220px]">
            <span className={`h-[1px] flex-1 ${ruleBg}`} aria-hidden="true" />
            <span className={`font-semibold uppercase whitespace-nowrap ${taglineColor} ${subSizeClass}`}>
              MENTAL WELLNESS CARE
            </span>
            <span className={`h-[1px] flex-1 ${ruleBg}`} aria-hidden="true" />
          </div>
        )}
      </div>
    );
  }

  // Horizontal Layout (Standard for Header Navigation & Footer Lockup)
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className="shrink-0 relative transition-transform duration-200 group-hover:scale-105">
        <MindRestoreEmblem
          className={emblemSizeClass}
          sizes={emblemSizesAttr}
          colorTheme={isLight ? 'light' : 'default'}
          priority={priority}
        />
      </div>

      <div className="flex flex-col text-left justify-center">
        <span
          className={`font-heading font-extrabold ${textColor} tracking-tight leading-none ${titleSizeClass}`}
          style={{ letterSpacing: '-0.02em' }}
        >
          Life Reset Pakistan
        </span>

        {showTagline && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`h-[1px] w-3 ${ruleBg} hidden sm:inline-block`} aria-hidden="true" />
            <span className={`font-semibold uppercase tracking-[0.18em] ${taglineColor} ${subSizeClass} leading-none`}>
              MENTAL WELLNESS CARE
            </span>
            <span className={`h-[1px] w-3 ${ruleBg} hidden sm:inline-block`} aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
};

export default MindRestoreLogo;
