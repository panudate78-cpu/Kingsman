import logoCharcoal from '../../assets/brand/logo-charcoal.png';
import logoWhite from '../../assets/brand/logo-white.png';
import logoOriginal from '../../assets/brand/logo-original.jpg';

/**
 * Kingsman Landscaping logo.
 *
 * The lockup artwork (crown + rules + KINGSMAN + LANDSCAPING) is extracted from the
 * original black-square artwork without stretching, re-typesetting or redesigning:
 * aspect ratio is locked to the artwork's natural 309:130 proportion.
 *
 * - variant="charcoal" -> transparent PNG, charcoal (#242824) mark for light backgrounds.
 * - variant="white"    -> transparent PNG, white mark for botanical green backgrounds.
 * - variant="original" -> original black-square logo (1:1), unmodified proportions.
 */

interface LogoProps {
  variant?: 'charcoal' | 'white' | 'original';
  className?: string;
  /** Height of the logo in px (width follows natural proportions). Omit to control via height classes. */
  height?: number;
}

export function Logo({ variant = 'charcoal', className = '', height }: LogoProps) {
  if (variant === 'original') {
    const h = height || 64;
    return (
      <img
        src={logoOriginal}
        alt="Kingsman Landscaping"
        width={h}
        height={h}
        className={`block shrink-0 select-none object-contain ${className}`}
        style={{ width: h, height: h, aspectRatio: '1 / 1' }}
      />
    );
  }

  const isWhite = variant === 'white';
  return (
    <img
      src={isWhite ? logoWhite : logoCharcoal}
      alt="Kingsman Landscaping"
      width={height ? Math.round(height * (618 / 260)) : 152}
      height={height || 64}
      className={`block shrink-0 select-none object-contain ${className}`}
      style={
        height
          ? { height, width: 'auto', maxWidth: 'none', aspectRatio: '618 / 260' }
          : { width: 'auto', maxWidth: 'none', aspectRatio: '618 / 260' }
      }
      draggable={false}
    />
  );
}

/** Fine line crown icon echoing the crown outline from the supplied logo. */
export function CrownMark({ className = '', size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 60 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 33 L3 11 L19 21 L30 4 L41 21 L57 11 L52 33 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M11 38 H49" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
