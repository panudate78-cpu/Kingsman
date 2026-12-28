import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects as defaultProjects, type ProjectItem } from '../../config/projects';
import { homeContent } from '../../config/content';
import { SectionHeading } from '../ui/Primitives';
import { ProjectCard } from '../cards/ProjectCard';
import { ProjectLightbox } from '../projects/ProjectLightbox';

/** Project gallery showcase. Each card opens the shared full-screen gallery. */
export function ProjectsShowcase({ list = defaultProjects }: { list?: ProjectItem[] }) {
  const [active, setActive] = useState<ProjectItem | null>(null);
  const six = list.slice(0, 6);
  const openProject = useCallback((project: ProjectItem) => setActive(project), []);
  const closeLightbox = useCallback(() => setActive(null), []);

  return (
    <section className="relative bg-paper py-20 sm:py-28" aria-labelledby="featured-projects-heading">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionHeading
              id="featured-projects-heading"
              eyebrow={homeContent.projects.eyebrow}
              title={homeContent.projects.heading}
              intro={homeContent.projects.subheading}
            />
          </div>
          <Link
            to="/projects"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-botanical hover:text-ink"
          >
            <span>Browse the project gallery</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="mt-6 rounded-sm border border-sage/45 bg-ivory/75 px-4 py-3 text-xs leading-relaxed text-[#3F473F] sm:px-5">
          <p className="max-w-4xl">Explore our landscaping project galleries.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {six.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>
      </div>

      <ProjectLightbox project={active} onClose={closeLightbox} />
    </section>
  );
}
