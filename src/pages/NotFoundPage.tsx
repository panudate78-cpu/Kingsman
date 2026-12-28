import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ButtonLink } from '../components/ui/Buttons';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | Kingsman Landscaping"
        description="The page you are looking for could not be found. Return to Kingsman Landscaping in Kingston, Surrey."
        path="/404"
        robots="noindex, follow"
      />
      <PageHero
        eyebrow="404"
        title="This page could not be found"
        intro="The link may have changed, or the page may have moved. Use the options below to find your way back."
        breadcrumb="Page Not Found"
      />
      <section className="bg-paper py-16">
        <div className="container-site flex flex-wrap gap-4">
          <ButtonLink to="/" variant="primary">
            Return Home
          </ButtonLink>
          <ButtonLink to="/services" variant="outline">
            Our Services
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
