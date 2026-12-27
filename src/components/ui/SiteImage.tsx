import { Image as ImageIcon } from 'lucide-react';
import { getImage } from '../../config/images';
import { PlaceholderArt } from './PlaceholderArt';

interface SiteImageProps {
  imageKey: string;
  className?: string;
  /** Override aspect ratio CSS value (defaults to the config value for the slot). */
  aspectRatio?: string;
  /** For fixed-height parents where image fills 100% of container height. */
  fill?: boolean;
  priority?: boolean;
  alt?: string;
  /** 'tag' shows the bracket label; 'full' shows bracket + the exact spec label. */
  labelMode?: 'tag' | 'full';
  badgeText?: string;
  rounded?: boolean;
  /** Hide the bottom label caption card (used for thumbnails and compact curtain plates). */
  hideCaption?: boolean;
  /** Strip all inner overlay chrome — used inside Before/After layers that draw their own labels. */
  bare?: boolean;
}

/**
 * Renders either:
 *  - a real <picture> (AVIF / WebP / fallback, responsive srcSet, lazy loading, alt text, object-cover),
 *    when `src` is configured in src/config/images.ts, or
 *  - a designed, clearly labelled placeholder plate with fixed aspect ratio and drawing motif.
 */
export function SiteImage({
  imageKey,
  className = '',
  aspectRatio,
  fill = false,
  priority = false,
  alt,
  labelMode = 'tag',
  badgeText,
  rounded = true,
  hideCaption = false,
  bare = false,
}: SiteImageProps) {
  const asset = getImage(imageKey);
  const ratioStyle = fill ? undefined : { aspectRatio: aspectRatio || asset.aspect };
  const sizeClass = fill ? 'absolute inset-0 h-full w-full' : 'relative w-full';

  if (asset.src) {
    return (
      <div className={`${sizeClass} overflow-hidden bg-ivory ${rounded ? 'rounded-sm' : ''} ${className}`} style={ratioStyle}>
        <picture>
          {asset.avifSrcSet ? (
            <source type="image/avif" srcSet={asset.avifSrcSet} sizes={asset.sizes || '100vw'} />
          ) : asset.avif ? (
            <source type="image/avif" srcSet={asset.avif} />
          ) : null}
          {asset.webpSrcSet ? (
            <source type="image/webp" srcSet={asset.webpSrcSet} sizes={asset.sizes || '100vw'} />
          ) : asset.webp ? (
            <source type="image/webp" srcSet={asset.webp} />
          ) : null}
          <img
            src={asset.src}
            srcSet={asset.srcSet}
            sizes={asset.sizes || (asset.srcSet ? '100vw' : undefined)}
            alt={alt || asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="h-full w-full object-cover"
          />
        </picture>
      </div>
    );
  }

  return (
    <figure
      data-placeholder="true"
      aria-label={`Image placeholder: ${asset.label}`}
      className={`${sizeClass} group/ph relative flex items-end justify-center overflow-hidden bg-ivory select-none ${
        rounded ? 'rounded-sm' : ''
      } ring-1 ring-inset ring-line ${className}`}
      style={ratioStyle}
    >
      {/* Line drawing plate */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover/ph:scale-[1.025]">
        <PlaceholderArt motif={asset.motif} className="h-full w-full" />
      </div>

      {/* Corner registration marks */}
      {!bare && !hideCaption && (
        <>
          <span className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-sage" aria-hidden="true" />
          <span className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-sage" aria-hidden="true" />
        </>
      )}

      {/* Top status ribbon */}
      {!bare && !hideCaption && (
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2 sm:left-4 sm:top-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-paper/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-botanical sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
            {badgeText || 'Image placeholder'}
          </span>
        </div>
      )}

      {/* Bottom frosted label plate */}
      {!hideCaption && !bare && (
      <figcaption className="relative z-10 mx-3 mb-3 w-[calc(100%-1.5rem)] max-w-md border border-line bg-paper/95 px-3 py-2.5 text-center backdrop-blur-[2px] sm:mx-4 sm:mb-4 sm:px-4 sm:py-3">
        {labelMode === 'full' ? (
          <>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-botanical sm:text-[11px]">{asset.tag}</p>
            <p className="mt-1 flex items-center justify-center gap-1.5 font-sans text-[10px] font-semibold leading-snug tracking-[0.08em] text-ink sm:text-xs sm:tracking-[0.1em]">
              <ImageIcon className="hidden h-3.5 w-3.5 shrink-0 text-sage sm:inline-block" strokeWidth={1.6} aria-hidden="true" />
              <span>{asset.label}</span>
            </p>
          </>
        ) : (
          <p className="flex items-center justify-center gap-1.5 font-sans text-[10px] font-medium leading-snug tracking-[0.1em] text-ink sm:text-[11px] sm:tracking-[0.12em]">
            <ImageIcon className="h-3.5 w-3.5 shrink-0 text-botanical/70" strokeWidth={1.6} aria-hidden="true" />
            <span>{asset.tag}</span>
          </p>
        )}
      </figcaption>
      )}
      {hideCaption && !bare && (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded-sm border border-line bg-paper/90 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-botanical">
          Placeholder
        </span>
      )}
    </figure>
  );
}
