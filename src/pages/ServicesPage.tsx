import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ArrowUpRight, Sprout } from 'lucide-react';
import { pageMeta } from '../config/site';
import { homeContent } from '../config/content';
import { listingUrls } from '../config/business';
import { services, unconfirmedServiceSuggestions } from '../config/services';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ServiceCard } from '../components/cards/ServiceCard';
import { SiteImage } from '../components/ui/SiteImage';
import { ButtonLink } from '../components/ui/Buttons';
import { Eyebrow, SourceDetails } from '../components/ui/Primitives';
import { CtaSection } from '../components/layout/CtaSection';

export function ServicesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!slug) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`service-${slug}`);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [slug, reduced]);

  return (
    <>
      <SEO title={pageMeta.services.title} description={pageMeta.services.description} path={pageMeta.services.path} />
      <PageHero
        eyebrow="Our Services · Kingston, Surrey"
        title="Our Landscaping Services"
        intro="From individual garden improvements to complete outdoor transformations, discover how Kingsman Landscaping can help bring your ideas to life."
        breadcrumb="Our Services"
      />

      {/* Provenance & jump links */}
      <section className="bg-paper pt-14 sm:pt-20" aria-label="Confirmed services summary">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 rounded-sm border border-sage/45 bg-ivory p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">Verified service list</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3F473F] sm:text-base">
                Every service below appears on Kingsman Landscaping’s Yell listing. Yell lists 9 service keywords —{' '}
                <span className="font-medium">Patios</span> and <span className="font-medium">Patio Design</span> are grouped
                together on one card so the 8 cards cover all 9 keywords. Nothing unverified is presented as confirmed.
              </p>
            </div>
            <a
              href={listingUrls.yellProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-botanical hover:underline"
            >
              Check Yell listing <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>

          {/* Jump navigation to detail sections */}
          <nav aria-label="Jump to a service detail section" className="mt-10">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#5B625B]">Jump to a service</p>
            <ul className="flex flex-wrap gap-2">
              {services.map((s) => {
                const active = slug === s.slug;
                return (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.slug}`}
                      className={`inline-flex min-h-[42px] items-center rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-botanical bg-botanical text-[#FAFAF7]'
                          : 'border-line bg-white text-ink hover:border-botanical hover:text-botanical'
                      }`}
                    >
                      {s.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* 8 service cards + 1 general enquiry card = balanced 3x3 */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pb-16 sm:pb-20">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}

            <div className="flex h-full flex-col justify-between rounded-sm border border-botanical/35 bg-ivory p-7 sm:p-8">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-botanical">
                  <Sprout className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-serif text-3xl leading-tight text-ink">Have something else in mind?</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3F473F]">
                  Every garden and driveway is different. Share what you have in mind and ask the team what can be done for your space.
                </p>
              </div>
              <div className="mt-7">
                <ButtonLink to="/contact" variant="primary">
                  Discuss Your Idea
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Individual service detail sections */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={`service-${service.slug}`}
          aria-labelledby={`service-title-${service.id}`}
          className={`scroll-mt-28 border-t border-line py-16 sm:py-24 ${index % 2 === 0 ? 'bg-paper' : 'bg-ivory'}`}
        >
          <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <SiteImage imageKey={service.imageKey} badgeText="Service photo placeholder" />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B625B]">
                <span>
                  Listed on Yell as:{' '}
                  <span className="font-medium text-ink">
                    {service.yellTerms.map((t) => `“${t}”`).join(' and ')}
                  </span>
                </span>
                <span className="rounded-sm bg-ivory px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-botanical">
                  Confirmed on Yell
                </span>
              </div>
            </div>

            <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <Eyebrow>Service {String(index + 1).padStart(2, '0')}</Eyebrow>
              <h2 id={`service-title-${service.id}`} className="mt-3 font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
                {service.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3F473F]">
                {service.detailParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 rounded-sm border border-line bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
                  Things to discuss in your quote
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3F473F]">
                  {service.discussionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-botanical" strokeWidth={1.8} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11px] leading-relaxed text-[#5B625B]">
                  Helpful topics for your conversation rather than fixed package inclusions — specifics are agreed in your written quote.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink to="/contact" variant="primary" state={{ serviceSlug: service.slug }}>
                  Request a Free Quote for {service.yellTerms[0]}
                </ButtonLink>
                <Link to="/projects" className="text-sm font-medium text-botanical underline-offset-4 hover:underline">
                  View gallery layout
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-paper py-12" aria-label="Service confirmation notes">
        <div className="container-site space-y-4">
          <SourceDetails title="Why some suggested categories are not listed here">
            <p>
              To avoid presenting unconfirmed work as a service Kingsman Landscaping provides, we only publish categories
              from the supplied listings. Categories suggested in planning notes or seen on third-party directories — such
              as fencing & gates or ongoing garden maintenance — are held in the config file for reference and can be added
              as soon as the business confirms them.
            </p>
            <p className="text-xs text-[#5B625B]">Reference list in src/config/services.ts: {unconfirmedServiceSuggestions.join(' · ')}</p>
          </SourceDetails>
          <SourceDetails
            title="Yell service keywords used on this page"
            items={[
              homeContent.services.provenanceNote + ` Listed keywords: ${services.flatMap((s) => s.yellTerms).join(', ')}.`,
            ]}
          />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
