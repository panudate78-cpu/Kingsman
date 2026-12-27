import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';
import { CrownMark } from '../brand/Logo';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro?: string;
  breadcrumb: string;
}

export function PageHero({ eyebrow, title, intro, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-sage/60 bg-gradient-to-br from-ivory via-paper to-sage/30 pt-10 pb-14 sm:pt-14 sm:pb-20">
      {/* Delicate botanical watermark on right */}
      <div className="pointer-events-none absolute right-6 top-6 hidden opacity-25 lg:block" aria-hidden="true">
        <CrownMark size={120} className="text-clay" />
      </div>

      <div className="container-site relative z-10">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-[#5B625B]">
            <li>
              <Link to="/" className="hover:text-botanical hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3 text-sage" strokeWidth={1.6} />
            </li>
            <li aria-current="page" className="font-medium text-botanical">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-serif text-[2.6rem] leading-[1.06] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.4rem]">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#3F473F] sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}
