import { Link } from 'react-router-dom';
import { MapPin, Check, ArrowUpRight } from 'lucide-react';
import { serviceAreas, serviceAreasContent } from '../../config/serviceAreas';
import { Eyebrow } from '../ui/Primitives';
import { ButtonLink } from '../ui/Buttons';

export function ServiceAreasSection({ withBackground = true }: { withBackground?: boolean }) {
  return (
    <section
      className={`${withBackground ? 'bg-ivory' : 'bg-paper'} py-20 sm:py-24`}
      aria-labelledby="service-areas-heading"
    >
      <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>Service Areas</Eyebrow>
          <h2 id="service-areas-heading" className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
            {serviceAreasContent.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#4E554E]">{serviceAreasContent.intro}</p>

          <div className="mt-8 rounded-sm border border-forest bg-forest p-5 text-paper shadow-[0_18px_38px_-26px_rgba(18,61,44,0.65)] sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper/10 text-gold">
                <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold">Business location</p>
                <p className="mt-1 font-serif text-2xl text-paper">Kingston, Surrey</p>
                <p className="mt-1.5 text-xs leading-relaxed text-paper/70">
                  Surrounding towns are not published as a fixed radius until confirmed by the team.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink to="/contact" variant="primary">
              Check Your Area
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-sm border border-line bg-white p-3 sm:p-4">
            <div className="flex items-center justify-between border-b border-line px-3 pb-3 pt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#5B625B]">
              <span>Editable service area list</span>
              <span>Confirmed locations only</span>
            </div>
            <ul className="divide-y divide-line" aria-label="Service areas list">
              {serviceAreas.map((area, index) => {
                const num = String(index + 1).padStart(2, '0');
                if (area.confirmed && area.name) {
                  return (
                    <li key={area.id} className="flex items-center justify-between gap-4 px-3 py-4 sm:py-5">
                      <div className="flex items-center gap-4">
                        <span className="w-6 font-serif text-lg italic text-sage">{num}</span>
                        <div>
                          <p className="font-serif text-2xl leading-none text-ink sm:text-[1.7rem]">{area.name}</p>
                          {area.note && <p className="mt-1.5 text-xs text-[#5B625B]">{area.note}</p>}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/50 bg-ivory px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-botanical">
                        <Check className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                        Listed
                      </span>
                    </li>
                  );
                }
                return (
                  <li
                    key={area.id}
                    className="flex items-center justify-between gap-4 bg-paper/60 px-3 py-4 sm:py-[1.15rem]"
                    data-placeholder="service-area"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-6 font-serif text-lg italic text-sage">{num}</span>
                      <span className="text-xs font-medium tracking-[0.14em] text-[#5B625B] sm:text-sm sm:tracking-[0.12em]">
                        {area.placeholderLabel || '[ADD CONFIRMED TOWN / AREA]'}
                      </span>
                    </div>
                    <span className="hidden rounded-sm border border-dashed border-sage px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-botanical sm:inline-block">
                      To confirm
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="px-3 pt-3 pb-1 text-xs leading-relaxed text-[#5B625B]">
              Outside Kingston?{' '}
              <Link
                to="/contact"
                className="inline-flex items-center gap-0.5 font-medium text-botanical hover:underline"
              >
                Send us your postcode via our enquiry form
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
