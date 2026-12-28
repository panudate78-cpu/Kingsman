import { Link } from 'react-router-dom';
import { MessageSquareQuote, ShieldCheck, Ruler, HeartHandshake } from 'lucide-react';
import { pageMeta } from '../config/site';
import { aboutContent } from '../config/content';
import { business } from '../config/business';
import { services } from '../config/services';
import { serviceAreas } from '../config/serviceAreas';
import { photographyDisclosure } from '../config/images';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { SiteImage } from '../components/ui/SiteImage';
import { ButtonLink } from '../components/ui/Buttons';
import { Eyebrow, Reveal } from '../components/ui/Primitives';
import { CtaSection } from '../components/layout/CtaSection';

export function AboutPage() {
  const a = aboutContent;
  return (
    <>
      <SEO title={pageMeta.about.title} description={pageMeta.about.description} path={pageMeta.about.path} />
      <PageHero eyebrow={a.eyebrow} title={a.heading} intro={a.lead} breadcrumb="About Us" />

      {/* Who We Are */}
      <section className="bg-paper py-20 sm:py-28" aria-labelledby="who-we-are">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>01 · Who We Are</Eyebrow>
            <h2 id="who-we-are" className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
              {a.whoWeAre.title}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#3F473F]">
              {a.whoWeAre.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <blockquote className="mt-9 border-l-2 border-botanical bg-ivory/70 px-6 py-5 rounded-r-sm">
              <p className="font-serif text-2xl italic text-botanical">“{business.motto}”</p>
              <footer className="mt-2 text-xs text-[#5B625B]">Kingsman Landscaping</footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <SiteImage imageKey="aboutTeam" />
            <p className="mt-3 text-xs text-[#5B625B]">Our landscaping team</p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-ivory py-20 sm:py-28" aria-labelledby="our-approach">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <SiteImage imageKey="aboutWorkInProgress" />
            <p className="mt-3 text-xs text-[#5B625B]">Landscaping in progress</p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Eyebrow>02 · Our Approach</Eyebrow>
            <h2 id="our-approach" className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
              {a.approach.title}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#3F473F]">
              {a.approach.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {business.approachHighlights.map((label, i) => {
                const icons = [Ruler, HeartHandshake, ShieldCheck];
                const Icon = icons[i % icons.length];
                return (
                  <div key={label} className="rounded-sm border border-line bg-white p-5">
                    <Icon className="h-6 w-6 text-botanical" strokeWidth={1.25} aria-hidden="true" />
                    <p className="mt-4 font-serif text-xl text-ink">{label}</p>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-[#5B625B]">Our approach</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Workmanship */}
      <section className="bg-paper py-20 sm:py-28" aria-labelledby="our-workmanship">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow>03 · Our Workmanship</Eyebrow>
              <h2 id="our-workmanship" className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
                {a.workmanship.title}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#3F473F]">
                {a.workmanship.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5" aria-label="Our services">
                {services.map((s) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.slug}`}
                    className="rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-botanical hover:text-botanical"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SiteImage imageKey="aboutCompleted" />
              <p className="mt-3 text-xs leading-relaxed text-[#5B625B]">{photographyDisclosure}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment to Customers */}
      <section className="bg-ivory py-20 sm:py-24" aria-labelledby="commitment-title">
        <div className="container-site">
          <div className="max-w-3xl">
            <Eyebrow>04 · Customers First</Eyebrow>
            <h2 id="commitment-title" className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
              {a.commitment.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-sm border border-line bg-white p-7 sm:p-9 lg:col-span-7">
              <div className="space-y-5 text-base leading-relaxed text-[#3F473F]">
                {a.commitment.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink to="/contact" variant="primary">
                  Request a Free, No-Obligation Quote
                </ButtonLink>
                <ButtonLink to="/projects" variant="outline">
                  View Our Projects
                </ButtonLink>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-sage/45 bg-paper p-7 sm:p-9 lg:col-span-5">
              <div>
                <MessageSquareQuote className="h-8 w-8 text-botanical" strokeWidth={1.25} aria-hidden="true" />
                <p className="mt-5 font-serif text-2xl leading-snug text-ink">
                  “We pride ourselves on our commitment to provide a professional service at all times, whilst maintaining the highest quality of work.”
                </p>
              </div>
              <p className="mt-6 text-xs font-medium text-botanical">Kingsman Landscaping</p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Cover */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="areas-title">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>05 · Locations</Eyebrow>
            <h2 id="areas-title" className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
              {a.areas.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#3F473F]">{a.areas.description}</p>
            <div className="mt-7">
              <ButtonLink to="/contact" variant="outline">
                Ask About Your Postcode
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-line rounded-sm border border-line bg-white px-6" aria-label="Areas covered">
              {serviceAreas.map((area) => (
                <li key={area.id} className="flex items-center justify-between gap-4 py-4">
                  <span className="font-serif text-2xl text-ink">{area.name}</span>
                  {area.note && <span className="text-xs font-medium text-botanical">{area.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>


      <Reveal>
        <CtaSection />
      </Reveal>
    </>
  );
}
