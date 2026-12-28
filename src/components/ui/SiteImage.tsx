import { getImage } from '../../config/images';
import { ImageArt } from './ImageArt';

interface SiteImageProps {
  imageKey: string;
  className?: string;
  /** Override aspect ratio CSS value (defaults to the config value for the slot). */
  aspectRatio?: string;
  /** For fixed-height parents where image fills 100% of container height. */
  fill?: boolean;
  priority?: boolean;
  alt?: string;
  rounded?: boolean;
}

/** Renders a configured photograph, or a neutral illustration when no image is set. */
export function SiteImage({
  imageKey,
  className = '',
  aspectRatio,
  fill = false,
  priority = false,
  alt,
  rounded = true,
}: SiteImageProps) {
  const asset = getImage(imageKey);
  const ratioStyle = fill ? undefined : { aspectRatio: aspectRatio || asset.aspect };
  const sizeClass = fill ? 'absolute inset-0 h-full w-full' : 'relative w-full';

  if (!asset.src) {
    return (
      <div
        role="img"
        aria-label={alt || asset.alt}
        className={`${sizeClass} overflow-hidden bg-ivory ${rounded ? 'rounded-sm' : ''} ring-1 ring-inset ring-line ${className}`}
        style={ratioStyle}
      >
        <ImageArt motif={asset.motif} className="h-full w-full" />
      </div>
    );
  }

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
