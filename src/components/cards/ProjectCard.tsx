import { Maximize2 } from 'lucide-react';
import type { ProjectItem } from '../../config/projects';
import { allProjectFilters, projectCategoryLabels } from '../../config/projects';
import { SiteImage } from '../ui/SiteImage';

export function ProjectCard({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}) {
  const confirmedCats = project.categories.filter((c) =>
    allProjectFilters.some((f) => f.id === c && f.confirmed),
  );

  return (
    <article className="group flex h-full flex-col rounded-sm border border-sage/50 bg-white p-2.5 transition-all duration-300 hover:border-clay hover:shadow-[0_18px_38px_-26px_rgba(18,61,44,0.35)]">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block w-full cursor-pointer overflow-hidden rounded-sm text-left focus:outline-none"
        aria-label={`Open gallery for ${project.title} (demo project)`}
      >
        <div className="overflow-hidden rounded-sm">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.035]">
            <SiteImage
              imageKey={project.imageKeys[0]}
              rounded={false}
              className="!rounded-none"
              labelMode="tag"
            />
          </div>
        </div>
        <span className="absolute right-3 top-12 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper/95 text-botanical opacity-0 transition-all duration-300 group-hover:opacity-100 sm:top-12">
          <Maximize2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </button>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-[#5B625B]">Project {project.number}</span>
          <span className="text-[11px] font-medium text-botanical">
            {confirmedCats.map((c) => projectCategoryLabels[c]).join(' / ')}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-[1.65rem] leading-tight text-ink">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="cursor-pointer text-left transition-colors hover:text-botanical focus:underline"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4E554E]">{project.summary}</p>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
          <span className="rounded-sm border border-sage/45 bg-ivory/80 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-botanical">
            {project.isPlaceholder ? 'Demo project' : 'Completed project'}
          </span>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="font-medium text-botanical underline-offset-4 hover:underline cursor-pointer"
          >
            {project.imageKeys.length} photos →
          </button>
        </div>
      </div>
    </article>
  );
}
