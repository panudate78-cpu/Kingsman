import { homeContent } from '../../config/content';
import { business } from '../../config/business';
import { ButtonLink } from '../ui/Buttons';
import { CrownMark } from '../brand/Logo';

interface CtaSectionProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonTo?: string;
}

export function CtaSection({
  heading = homeContent.cta.heading,
  description = homeContent.cta.description,
  buttonLabel = homeContent.cta.buttonLabel,
  buttonTo = '/contact',
}: CtaSectionProps) {
  return (
    <section className="on-botanical relative overflow-hidden border-t-4 border-clay bg-forest py-20 sm:py-24" aria-labelledby="cta-heading">
      {/* Subtle botanical line work */}
      <svg
        className="pointer-events-none absolute -left-12 -bottom-16 h-[380px] w-[380px] text-[#FAFAF7] opacity-[0.09]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <path d="M100 200 C90 130 95 70 120 0" stroke="currentColor" strokeWidth="2" />
        <path d="M98 150 C60 140 40 115 42 92 C70 96 92 118 98 150 Z" stroke="currentColor" strokeWidth="2" />
        <path d="M104 110 C140 98 162 72 158 50 C132 56 112 78 104 110 Z" stroke="currentColor" strokeWidth="2" />
        <path d="M112 65 C85 52 75 30 82 14 C102 22 114 42 112 65 Z" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg
        className="pointer-events-none absolute -right-10 -top-16 h-[380px] w-[380px] rotate-180 text-[#FAFAF7] opacity-[0.09]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <path d="M100 200 C90 130 95 70 120 0" stroke="currentColor" strokeWidth="2" />
        <path d="M98 150 C60 140 40 115 42 92 C70 96 92 118 98 150 Z" stroke="currentColor" strokeWidth="2" />
        <path d="M104 110 C140 98 162 72 158 50 C132 56 112 78 104 110 Z" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="container-site relative z-10 flex flex-col items-center text-center">
        <CrownMark className="text-gold" size={34} />
        <h2 id="cta-heading" className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] text-[#FAFAF7] sm:text-5xl lg:text-[3.6rem]">
          {heading}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAFAF7]/85 sm:text-lg">{description}</p>
        <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row">
          <ButtonLink to={buttonTo} variant="light" size="lg">
            {buttonLabel}
          </ButtonLink>
          <a
            href={business.phoneHref}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#FAFAF7] underline decoration-[#FAFAF7]/40 underline-offset-4 transition-colors hover:decoration-[#FAFAF7]"
          >
            or call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
