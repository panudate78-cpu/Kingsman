import { Hammer, Compass, MessageCircle, Sprout } from 'lucide-react';
import { homeContent } from '../../config/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

const icons = [Hammer, Compass, MessageCircle, Sprout];

export function WhyChooseSection({ withBackground = true }: { withBackground?: boolean }) {
  const { heading, items, eyebrow } = homeContent.whyChoose;
  return (
    <section className={`${withBackground ? 'bg-gradient-to-br from-paper to-ivory' : 'bg-gradient-to-br from-ivory to-sage/25'} py-20 sm:py-28`} aria-labelledby="why-choose-heading">
      <div className="container-site">
        <SectionHeading id="why-choose-heading" eyebrow={eyebrow} title={heading} />

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={item.title} className="h-full bg-white p-7 sm:p-8">
                <Reveal delay={i * 70}>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-clay/30 bg-clay/10 text-clay">
                      <Icon className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-lg italic text-moss">0{i + 1}</span>
                  </div>
                  <h3 className="mt-7 font-serif text-[1.65rem] leading-tight text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E554E]">{item.description}</p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
