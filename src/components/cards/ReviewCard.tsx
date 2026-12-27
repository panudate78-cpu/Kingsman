import { ExternalLink } from 'lucide-react';
import type { PlaceholderReviewSlot, ReviewItem } from '../../config/reviews';

type Props =
  | { item: ReviewItem; placeholder?: false }
  | { item: PlaceholderReviewSlot; placeholder: true };

/**
 * Testimonial card.
 * - For real review items, NO stars are rendered unless a non-null verified `rating` is set in config.
 * - For placeholder slots, all three requested placeholder labels are clearly shown.
 */
export function ReviewCard({ item }: Props) {
  if ('isPlaceholder' in item && item.isPlaceholder) {
    const p = item;
    return (
      <figure className="flex h-full flex-col justify-between rounded-sm border border-dashed border-sage bg-white p-7 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-botanical">Placeholder slot</span>
            <span className="h-px w-10 bg-line" aria-hidden="true" />
          </div>
          <blockquote className="mt-6 font-serif text-[1.55rem] leading-[1.35] text-ink/85">
            “{p.quoteText}”
          </blockquote>
          <p className="mt-4 text-xs text-[#5B625B]">Review text placeholder</p>
        </div>

        <figcaption className="mt-8 space-y-2.5 border-t border-line pt-5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#5B625B]">Customer name</span>
            <span className="font-medium text-ink/80">{p.namePlaceholder}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#5B625B]">Review text</span>
            <span className="font-medium text-ink/80">{p.textPlaceholderLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#5B625B]">Review source</span>
            <span className="font-medium text-botanical">{p.sourcePlaceholder}</span>
          </div>
        </figcaption>
      </figure>
    );
  }

  const r = item as ReviewItem;
  return (
    <figure className="flex h-full flex-col justify-between rounded-sm border border-line bg-white p-7 shadow-[0_8px_24px_-22px_rgba(36,40,36,0.14)] transition-colors duration-300 hover:border-sage sm:p-8">
      <div>
        <div className="flex items-center justify-between">
          <span
            aria-hidden="true"
            className="font-serif text-6xl leading-none text-sage select-none"
          >
            “
          </span>
          <a
            href={r.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical transition-colors hover:border-botanical"
          >
            {r.source}
            <ExternalLink className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        {r.rating !== null && (
          <div className="mt-2 text-xs tracking-widest text-botanical" aria-label={`Rated ${r.rating} out of 5`}>
            {Array.from({ length: r.rating }).map((_, i) => (
              <span key={i} aria-hidden="true">★</span>
            ))}
          </div>
        )}

        <blockquote className="mt-3 font-serif text-[1.45rem] leading-[1.36] text-ink">
          {r.text}
        </blockquote>
      </div>

      <figcaption className="mt-8 border-t border-line pt-5">
        <p className="text-sm font-semibold text-ink">{r.author}</p>
        <p className="mt-1 text-xs text-[#5B625B]">Reviewer on {r.source}</p>
      </figcaption>
    </figure>
  );
}
