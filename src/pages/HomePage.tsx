import { Link } from 'react-router-dom';
import { Check, Phone, ArrowRight, Sprout } from 'lucide-react';
import { pageMeta } from '../config/site';
import { homeContent } from '../config/content';
import { business } from '../config/business';
import { services } from '../config/services';
import { verifiedBarkReviews, reviewSources } from '../config/reviews';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { SEO } from '../components/seo/SEO';
import { Logo } from '../components/brand/Logo';
import { SiteImage } from '../components/ui/SiteImage';
import { ButtonLink, TextLink } from '../components/ui/Buttons';
import { Eyebrow, RevealWords, SourceDetails } from '../components/ui/Primitives';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ReviewCard } from '../components/cards/ReviewCard';
import { ProjectsShowcase } from '../components/sections/ProjectsShowcase';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';
import { ServiceAreasSection } from '../components/sections/ServiceAreasSection';
import { CtaSection } from '../components/layout/CtaSection';

function HeroMotes() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  const motes = [
    { left: '8%', top: '32%', size: 9, dur: 26, delay: -4, cls: 'hero-mote-a' },
    { left: '24%', top: '72%', size: 7, dur: 32, delay: -16, cls: 'hero-mote-b' },
    { left: '52%', top: '24%', size: 10, dur: 29, delay: -11, cls: 'hero-mote-a' },
    { left: '74%', top: '64%', size: 8, dur: 35, delay: -22, cls: 'hero-mote-b' },
    { left: '90%', top: '38%', size: 11, dur: 27, delay: -8, cls: 'hero-mote-a' },
    { left: '42%', top: '85%', size: 7, dur: 31, delay: -25, cls: 'hero-mote-b' },
    { left: '64%', top: '48%', size: 8, dur: 33, delay: -14, cls: 'hero-mote-a' },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          className={`absolute ${m.cls}`}
          style={{ left: m.left, top: m.top, animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s` }}
        >
          <svg width={m.size} height={m.size * 2} viewBox="0 0 12 24" fill="none">
            <path
              d="M6 1 C11 7 11 17 6 23 C1 17 1 7 6 1 Z"
              fill="#A7B8A4"
              fillOpacity="0.45"
              stroke="#385747"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function HomePage() {
  const { hero, intro, services: svc, testimonials } = homeContent;

  return (
    <>
      <SEO title={pageMeta.home.title} description={pageMeta.home.description} path={pageMeta.home.path} />

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-paper via-paper to-ivory pb-20 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-14">
        <HeroMotes />
        <div className="container-site relative z-10">
          {/* Spec meta strip */}
          <div className="mb-10 hidden items-center justify-between border-b border-line pb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5B625B] md:flex">
            <span className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-botanical" aria-hidden="true" />
              Landscaping · Hard Landscaping · Garden Design
            </span>
            <span>Free quote with no obligation</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left column — words rise, rules draw on */}
            <div className="lg:col-span-6">
              <div className="anim-fade-up">
                <Eyebrow>{hero.eyebrow}</Eyebrow>
              </div>

              <h1
                className="mt-6 font-serif text-[3.25rem] leading-[1.02] tracking-[-0.028em] text-ink sm:text-[4.4rem] lg:text-[4.6rem] xl:text-[5.3rem]"
                aria-label={hero.fullHeadline}
              >
                <span className="block overflow-hidden pb-1" aria-hidden="true">
                  <span className="block anim-fade-up" style={{ animationDelay: '120ms' }}>
                    {hero.headlineLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1" aria-hidden="true">
                  <span className="block font-normal italic text-clay anim-fade-up" style={{ animationDelay: '240ms' }}>
                    {hero.headlineLine2}
                  </span>
                </span>
                <span className="block text-botanical overflow-hidden pb-2" aria-hidden="true">
                  <span className="block anim-fade-up" style={{ animationDelay: '360ms' }}>
                    {hero.headlineLine3}
                  </span>
                </span>
              </h1>

              {/* Drawing rules + botanical sprigs flanking */}
              <div className="mt-1 flex items-center gap-4">
                <div className="sprig-sway-left hidden origin-bottom sm:block">
                  <svg width="34" height="64" viewBox="0 0 34 64" fill="none" aria-hidden="true">
                    <path d="M17 62 C17 40 14 24 19 4" stroke="#385747" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M16 46 C8 42 5 36 7 31 C13 33 16 38 16 46 Z" fill="#A7B8A4" fillOpacity="0.55" stroke="#385747" strokeWidth="1" />
                    <path d="M16 32 C24 28 27 22 25 17 C20 19 17 24 16 32 Z" fill="#A7B8A4" fillOpacity="0.55" stroke="#385747" strokeWidth="1" />
                  </svg>
                </div>
                <div className="h-px flex-1 bg-clay/60 anim-rule-draw" aria-hidden="true" />
                <div className="sprig-sway-right hidden origin-bottom sm:block">
                  <svg width="34" height="64" viewBox="0 0 34 64" fill="none" aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M17 62 C17 40 14 24 19 4" stroke="#385747" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M16 46 C8 42 5 36 7 31 C13 33 16 38 16 46 Z" fill="#A7B8A4" fillOpacity="0.55" stroke="#385747" strokeWidth="1" />
                    <path d="M16 32 C24 28 27 22 25 17 C20 19 17 24 16 32 Z" fill="#A7B8A4" fillOpacity="0.55" stroke="#385747" strokeWidth="1" />
                  </svg>
                </div>
              </div>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#3F473F] sm:text-xl anim-fade-up" style={{ animationDelay: '420ms' }}>
                {hero.subheading}
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4 anim-fade-up" style={{ animationDelay: '520ms' }}>
                <ButtonLink to="/contact" variant="primary" size="lg">
                  {hero.primaryCta}
                </ButtonLink>
                <ButtonLink to="/projects" variant="outline" size="lg">
                  {hero.secondaryCta}
                </ButtonLink>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#3F473F]">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-botanical" strokeWidth={2} />
                  Free quote with no obligation
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-botanical" strokeWidth={2} />
                  Made-to-measure approach
                </span>
              </div>
              <p className="mt-3 text-xs text-[#5B625B]">
                Quoted from Kingsman Landscaping’s Yell and Bark listings ·{' '}
                <a href={business.phoneHref} className="inline-flex items-center gap-1 font-medium text-botanical hover:underline">
                  <Phone className="h-3 w-3" /> {business.phone}
                </a>
              </p>
            </div>

            {/* Right column — large hero photography placeholder plate */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                {/* Offset botanical frame */}
                <div className="pointer-events-none absolute -inset-3 rounded-sm border border-clay/50 sm:-inset-4" aria-hidden="true" />

                <SiteImage
                  imageKey="heroMain"
                  priority
                  labelMode="full"
                  badgeText="Demo photography · 4:3"
                  className="shadow-[0_26px_50px_-38px_rgba(36,40,36,0.35)]"
                />

                {/* Rising botanical stem illustration in the outer right margin */}
                <svg
                  className="pointer-events-none absolute hidden text-botanical lg:block"
                  style={{ left: 'calc(100% + 8px)', bottom: '52px', width: '40px', height: '74%' }}
                  viewBox="0 0 40 360"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M22 358 C20 300 30 255 22 195 C15 140 10 90 23 12"
                    stroke="#385747"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="anim-stem-rise"
                  />
                  <g opacity="0.8">
                    <path d="M23 305 C10 296 4 282 9 272 C20 278 24 290 23 305 Z" fill="#A7B8A4" fillOpacity="0.5" stroke="#385747" strokeWidth="0.9" />
                    <path d="M23 248 C34 238 39 226 34 216 C25 222 22 234 23 248 Z" fill="#A7B8A4" fillOpacity="0.5" stroke="#385747" strokeWidth="0.9" />
                    <path d="M21 186 C10 176 7 164 12 155 C20 163 22 173 21 186 Z" fill="#A7B8A4" fillOpacity="0.5" stroke="#385747" strokeWidth="0.9" />
                    <path d="M20 120 C31 112 36 102 31 94 C23 100 20 110 20 120 Z" fill="#A7B8A4" fillOpacity="0.5" stroke="#385747" strokeWidth="0.9" />
                    <path d="M21 56 C15 44 17 32 23 12 C29 32 28 46 21 56 Z" fill="#A7B8A4" fillOpacity="0.45" stroke="#385747" strokeWidth="0.9" />
                  </g>
                </svg>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B625B] sm:mt-6">
                  <span className="italic font-serif text-sm text-botanical">{hero.plateCaption}</span>
                  <span className="font-medium tracking-[0.12em] uppercase text-[10px]">{business.locationShort}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION — two columns + word-by-word blur reveal */}
      <section className="bg-ivory py-20 sm:py-28" aria-labelledby="intro-heading">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Introduction</Eyebrow>
            <h2 id="intro-heading" className="mt-4 font-serif text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.3rem]">
              {intro.heading}
            </h2>

            <div className="mt-9 relative">
              <SiteImage imageKey="introWork" badgeText="Demo work photography" />
              <p className="mt-3 text-xs text-[#5B625B]">
                Demo photo — replace with your own work in progress or completed garden photograph.
              </p>
            </div>

            <div className="mt-8">
              <ButtonLink to="/about" variant="outline" size="lg">
                {intro.buttonLabel}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-14">
            <div className="border-l-2 border-sage pl-6 sm:pl-9">
              <RevealWords
                text={intro.statement}
                className="font-serif text-[1.75rem] leading-[1.36] text-ink sm:text-[2.15rem] sm:leading-[1.32]"
              />
            </div>

            <p className="mt-9 max-w-2xl text-base leading-relaxed text-[#3F473F] sm:text-lg">{intro.supporting}</p>

            {/* Verified Yell "Why Choose Us" bullets */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {business.yellHighlights.map((item, i) => (
                <div key={item} className="rounded-sm border border-line bg-white p-5">
                  <span className="font-serif text-lg italic text-sage">0{i + 1}</span>
                  <p className="mt-2 font-serif text-xl leading-tight text-ink">{item}</p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-botanical">Listed on Yell</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-sm border border-line bg-paper p-5">
              <SourceDetails title="About this introduction">
                <p>
                  The statement above is your brief’s introduction copy. Highlights (“{business.yellHighlights.join('”, “')}”)
                  are quoted directly from the <strong>Why Choose Us</strong> section of Kingsman Landscaping’s Yell listing.
                  A specific years-of-experience figure has been left out because Yell and Bark state different figures (14 vs 20 years).
                </p>
              </SourceDetails>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="bg-paper py-20 sm:py-28" aria-labelledby="home-services-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow>{svc.eyebrow}</Eyebrow>
              <h2 id="home-services-heading" className="mt-4 font-serif text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
                {svc.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#3F473F] sm:text-lg">{svc.intro}</p>
            </div>
            <p className="text-xs text-[#5B625B] sm:text-sm">
              {svc.provenanceNote}{' '}
              <a
                href={business.servicesSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-botanical underline underline-offset-4"
              >
                View source
              </a>
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <p className="text-sm text-[#4E554E]">
              Every service links to a dedicated detail section with ideas for what to discuss in your quote.
            </p>
            <ButtonLink to="/services" variant="outline">
              Explore All Services
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS — signature curtain reveal */}
      <div className="border-t border-line">
        <ProjectsShowcase />
      </div>

      {/* 5. WHY CHOOSE — four reasons */}
      <WhyChooseSection withBackground={false} />

      {/* 6. TESTIMONIALS — elegant white cards on soft ivory */}
      <section className="border-t border-line bg-ivory py-20 sm:py-28" aria-labelledby="testimonials-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>{testimonials.eyebrow}</Eyebrow>
              <h2 id="testimonials-heading" className="mt-4 font-serif text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
                {testimonials.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3F473F]">{testimonials.intro}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to={reviewSources.bark.profileUrl} external variant="outline">
                View on Bark
              </ButtonLink>
              <ButtonLink to={reviewSources.yell.profileUrl} external variant="outline">
                View on Yell
              </ButtonLink>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {verifiedBarkReviews.slice(0, 3).map((review) => (
              <ReviewCard key={review.id} item={review} />
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-sm border border-sage/40 bg-paper p-5 text-xs leading-relaxed text-[#3F473F] sm:flex-row sm:items-center sm:px-6">
            <p className="max-w-3xl">
              <strong>Honest sourcing:</strong> Review texts above are reproduced verbatim from Bark’s indexed listings
              for Kingsman Landscaping (linked on each card). Star ratings and dates are omitted because they could not be
              confirmed on the live profile. Yell currently lists <strong>{reviewSources.yell.verifiedStatusText}</strong>.
            </p>
            <TextLink to="/reviews">Read all reviews</TextLink>
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREAS */}
      <ServiceAreasSection withBackground={false} />

      {/* Editorial bridge strip */}
      <section className="bg-paper pb-20 pt-2" aria-label="Our commitment">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-line bg-ivory/60 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
            <div className="flex items-center gap-4">
              <Sprout className="h-8 w-8 shrink-0 text-botanical" strokeWidth={1.2} aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl text-ink">“{business.motto}”</p>
                <p className="text-xs text-[#5B625B]">Motto used on Kingsman Landscaping’s Yell and Bark listings</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <Logo variant="original" height={62} className="rounded-sm" />
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-ink">Original logo lockup</p>
                <Link to="/about" className="mt-0.5 inline-flex items-center gap-1 text-xs text-botanical hover:underline">
                  More about Kingsman <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL GREEN CTA */}
      <CtaSection />
    </>
  );
}
