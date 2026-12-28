import { pageMeta } from '../config/site';
import { customerReviews, reviewProfiles } from '../config/reviews';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ReviewCard } from '../components/cards/ReviewCard';
import { Eyebrow } from '../components/ui/Primitives';
import { ButtonLink } from '../components/ui/Buttons';
import { CtaSection } from '../components/layout/CtaSection';

export function ReviewsPage() {
  return (
    <>
      <SEO title={pageMeta.reviews.title} description={pageMeta.reviews.description} path={pageMeta.reviews.path} />
      <PageHero
        eyebrow="Customer Reviews"
        title="What Our Customers Say"
        intro="Kind words from customers about their Kingsman Landscaping experience."
        breadcrumb="Reviews"
      />

      <section className="bg-ivory py-20 sm:py-24" aria-labelledby="reviews-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Customer Feedback</Eyebrow>
              <h2 id="reviews-heading" className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
                Our Reviews
              </h2>
            </div>
            <ButtonLink to={reviewProfiles.bark.profileUrl} external variant="outline">
              {reviewProfiles.bark.buttonLabel}
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {customerReviews.map((review) => (
              <ReviewCard key={review.id} item={review} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
