import { Star, ExternalLink } from 'lucide-react';
import { pageMeta } from '../config/site';
import {
  verifiedBarkReviews,
  reviewPlaceholderSlots,
  reviewStatement,
  reviewSources,
} from '../config/reviews';
import { listingUrls } from '../config/business';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ReviewCard } from '../components/cards/ReviewCard';
import { Eyebrow, RevealWords, SourceDetails } from '../components/ui/Primitives';
import { ButtonLink } from '../components/ui/Buttons';
import { CtaSection } from '../components/layout/CtaSection';

export function ReviewsPage() {
  return (
    <>
      <SEO title={pageMeta.reviews.title} description={pageMeta.reviews.description} path={pageMeta.reviews.path} />
      <PageHero
        eyebrow="Customer Reviews"
        title="What Our Customers Say"
        intro="Kind words attributed to Kingsman Landscaping on Bark, the verified review status on Yell, and clearly marked space for future verified reviews."
        breadcrumb="Reviews"
      />

      {/* Honest review statement with word-by-word gentle blur reveal */}
      <section className="bg-paper py-16 sm:py-24" aria-label="Our promise on reviews">
        <div className="container-site">
          <Eyebrow>Kept Honest</Eyebrow>
          <RevealWords
            text={reviewStatement}
            className="mt-5 max-w-5xl font-serif text-[1.95rem] leading-[1.32] text-ink sm:text-[2.6rem] sm:leading-[1.26]"
          />
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#5B625B]">
            We never publish invented testimonials or fake five-star ratings, and we never add review or rating markup to search engines.
          </p>
        </div>
      </section>

      {/* Reviews on soft ivory with white cards */}
      <section className="bg-ivory py-20 sm:py-24" aria-labelledby="bark-reviews-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Source: Bark</Eyebrow>
              <h2 id="bark-reviews-heading" className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
                Reviews Indexed on Bark
              </h2>
            </div>
            <ButtonLink to={reviewSources.bark.profileUrl} external variant="outline">
              {reviewSources.bark.buttonLabel}
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {verifiedBarkReviews.map((review) => (
              <ReviewCard key={review.id} item={review} />
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#5B625B]">
            Each card links directly to the public Bark page on which that reviewer’s text appears alongside Kingsman Landscaping’s listing.
          </p>
        </div>
      </section>

      {/* Yell verified status */}
      <section className="bg-paper py-20" aria-labelledby="yell-status-heading">
        <div className="container-site">
          <div className="grid items-center gap-8 rounded-sm border border-line bg-white p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-sm bg-ivory px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-botanical">
                Yell listing status
              </span>
              <h2 id="yell-status-heading" className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
                Kingsman Landscaping on Yell: {reviewSources.yell.verifiedStatusText}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3F473F]">
                Yell’s listing for Kingsman Landscaping currently displays <strong>0 Ratings</strong> and the message:
              </p>
              <blockquote className="mt-4 border-l-2 border-sage pl-4 font-serif text-xl italic text-ink">
                “{reviewSources.yell.verifiedNotice}”
              </blockquote>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-start lg:border-l lg:border-line lg:pl-10">
              <div className="flex items-center gap-2 text-xs text-[#5B625B]">
                <Star className="h-4 w-4 text-sage" strokeWidth={1.5} />
                <span>We show this verified status rather than filling Yell with invented feedback.</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to={reviewSources.yell.profileUrl} external variant="primary">
                  View on Yell
                </ButtonLink>
                <a
                  href={listingUrls.yellProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-medium text-botanical hover:underline"
                >
                  Write a review on Yell <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clearly labelled placeholders for future reviews */}
      <section className="bg-ivory py-20" aria-labelledby="review-placeholders-heading">
        <div className="container-site">
          <Eyebrow>Editable Slots</Eyebrow>
          <h2 id="review-placeholders-heading" className="mt-3 font-serif text-3xl text-ink sm:text-4xl">
            Space for further confirmed reviews
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3F473F]">
            These cards show how additional reviews will look once genuine review text, the customer’s name and its source platform
            are confirmed. Replace them in <code className="rounded bg-white px-1 text-xs">src/config/reviews.ts</code>.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviewPlaceholderSlots.map((slot) => (
              <ReviewCard key={slot.id} item={slot} placeholder />
            ))}
          </div>

          <div className="mt-10 space-y-4">
            <SourceDetails title="Full verification notes for these reviews">
              <ul className="list-disc space-y-2 pl-4 marker:text-sage">
                <li>
                  The supplied Bark profile URL (kingsman-landscaping/MDYw9/) returned an automated browser verification challenge
                  (AWS WAF) when fetched directly, so individual star ratings and review dates could not be confirmed there.
                </li>
                <li>
                  The four quotes above were retrieved verbatim from public Bark pages where Kingsman Landscaping’s description and
                  “View Profile” link appeared immediately above each reviewer’s name and text. GALE’s review also explicitly names
                  Kingsman landscaping in its wording.
                </li>
                <li>
                  Because star counts could not be confirmed, <strong>no stars are drawn on review cards</strong> and no rating schema is added.
                </li>
                <li>
                  Before launch, open the{' '}
                  <a href={listingUrls.barkProfile} target="_blank" rel="noopener noreferrer" className="font-medium text-botanical underline">
                    live Bark profile
                  </a>{' '}
                  and confirm each quote (and star rating if you wish to add it) — then remove the notes or keep only confirmed quotes.
                </li>
              </ul>
            </SourceDetails>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
