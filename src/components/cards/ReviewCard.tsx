import { ExternalLink } from 'lucide-react';
import type { ReviewItem } from '../../config/reviews';

export function ReviewCard({ item }: { item: ReviewItem }) {
  const review = item;

  return (
    <figure className="flex h-full flex-col justify-between rounded-sm border border-line bg-white p-7 shadow-[0_8px_24px_-22px_rgba(36,40,36,0.14)] transition-colors duration-300 hover:border-sage sm:p-8">
      <div>
        <div className="flex items-center justify-between">
          <span aria-hidden="true" className="font-serif text-6xl leading-none text-sage select-none">
            “
          </span>
          <a
            href={review.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical transition-colors hover:border-botanical"
          >
            {review.source}
            <ExternalLink className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        {review.rating !== null && (
          <div className="mt-2 text-xs tracking-widest text-botanical" aria-label={`Rated ${review.rating} out of 5`}>
            {Array.from({ length: review.rating }).map((_, i) => (
              <span key={i} aria-hidden="true">★</span>
            ))}
          </div>
        )}

        <blockquote className="mt-3 font-serif text-[1.45rem] leading-[1.36] text-ink">
          {review.text}
        </blockquote>
      </div>

      <figcaption className="mt-8 border-t border-line pt-5">
        <p className="text-sm font-semibold text-ink">{review.author}</p>
        <p className="mt-1 text-xs text-[#5B625B]">{review.source}</p>
      </figcaption>
    </figure>
  );
}
