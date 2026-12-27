import { Link } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, Layers, Compass, SquareStack, BrickWall, Columns3, Sprout, Leaf, Shapes } from 'lucide-react';
import type { ServiceItem, ServiceIconKey } from '../../config/services';
import { SiteImage } from '../ui/SiteImage';

const iconMap: Record<ServiceIconKey, typeof LayoutGrid> = {
  patio: LayoutGrid,
  landscape: Shapes,
  driveway: Compass,
  blocks: SquareStack,
  wall: BrickWall,
  decking: Columns3,
  turf: Sprout,
  grass: Leaf,
};

export { iconMap as serviceIconMap };

export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = iconMap[service.icon] || Layers;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-all duration-300 hover:border-sage hover:shadow-[0_14px_32px_-24px_rgba(36,40,36,0.22)]">
      <Link
        to={`/services/${service.slug}`}
        className="block focus:outline-none"
        aria-label={`Learn more about ${service.title}`}
      >
        <div className="overflow-hidden">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <SiteImage imageKey={service.imageKey} rounded={false} className="!rounded-none" />
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-botanical">
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.4} aria-hidden="true" />
          </span>
          <span className="rounded-sm border border-sage/45 bg-ivory/70 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#4E554E]">
            On Yell
          </span>
        </div>

        <h3 className="font-serif text-[1.55rem] leading-[1.15] text-ink transition-colors group-hover:text-botanical">
          <Link to={`/services/${service.slug}`}>
            {service.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4E554E]">{service.shortDescription}</p>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-botanical transition-colors hover:text-ink"
          >
            <span>Learn More</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
