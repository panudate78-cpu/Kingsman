import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Sprout } from 'lucide-react';
import { getServicePageMeta, pageMeta } from '../config/site';
import { getServiceBySlug, services } from '../config/services';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ServiceCard } from '../components/cards/ServiceCard';
import { SiteImage } from '../components/ui/SiteImage';
import { ButtonLink } from '../components/ui/Buttons';
import { Eyebrow } from '../components/ui/Primitives';
import { CtaSection } from '../components/layout/CtaSection';
import { NotFoundPage } from './NotFoundPage';

export function ServicesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const reduced = usePrefersReducedMotion();
  const activeService = getServiceBySlug(slug);
  const seo = activeService ? getServicePageMeta(activeService) : pageMeta.services;
  const visibleServices = activeService
    ? services.filter((service) => service.slug === activeService.slug)
    : services;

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

  if (slug && !activeService) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEO title={seo.title} description={seo.description} path={seo.path} />
      <PageHero
        eyebrow={activeService ? 'Service · Kingston, Surrey' : 'Our Services · Kingston, Surrey'}
        title={activeService ? activeService.title : 'Our Landscaping Services'}
        intro={
          activeService
            ? activeService.shortDescription
            : 'From individual garden improvements to complete outdoor transformations, discover how Kingsman Landscaping can help bring your ideas to life.'
        }
        breadcrumb="Our Services"
      />

      <section className="bg-paper pt-14 sm:pt-20" aria-label="Services overview">
        <div className="container-site">
          <div className="rounded-sm border border-sage/45 bg-ivory p-6 sm:p-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-botanical">Landscaping services</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3F473F] sm:text-base">
                Explore our range of garden, patio, driveway and hard landscaping services, with practical ideas for your next project.
              </p>
            </div>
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
          {!activeService && (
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
          )}
        </div>
      </section>

      {/* Individual service detail sections */}
      {visibleServices.map((service) => {
        const index = services.indexOf(service);
        return (
          <section
            key={service.id}
            id={`service-${service.slug}`}
            aria-labelledby={`service-title-${service.id}`}
            className={`scroll-mt-28 border-t border-line py-16 sm:py-24 ${index % 2 === 0 ? 'bg-paper' : 'bg-ivory'}`}
          >
            <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <SiteImage imageKey={service.imageKey} />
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
                    Request a Free Quote for {service.title}
                  </ButtonLink>
                  <Link to="/projects" className="text-sm font-medium text-botanical underline-offset-4 hover:underline">
                    View project gallery
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <CtaSection />
    </>
  );
}
