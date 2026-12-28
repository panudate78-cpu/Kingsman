import { useMemo, useState } from 'react';
import { pageMeta } from '../config/site';
import { projects, visibleProjectFilters, type ProjectCategory, type ProjectItem } from '../config/projects';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectLightbox } from '../components/projects/ProjectLightbox';
import { CtaSection } from '../components/layout/CtaSection';

type FilterId = ProjectCategory | 'all';

export function ProjectsPage() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [active, setActive] = useState<ProjectItem | null>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  return (
    <>
      <SEO title={pageMeta.projects.title} description={pageMeta.projects.description} path={pageMeta.projects.path} />
      <PageHero
        eyebrow="Our Projects"
        title="Our Work Speaks for Itself"
        intro="Explore our landscaping projects and see how we transform outdoor spaces."
        breadcrumb="Our Projects"
      />

      <section className="bg-paper pt-16 sm:pt-20" aria-label="Project gallery">
        <div className="container-site">
          {/* Filters */}
          <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {visibleProjectFilters.map((f) => {
                const selected = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={selected}
                    className={`min-h-[44px] rounded-full border px-5 text-sm font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'border-botanical bg-botanical text-[#FAFAF7]'
                        : 'border-line bg-white text-ink hover:border-botanical hover:text-botanical'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#5B625B]" aria-live="polite">
              Showing {filtered.length} of {projects.length} projects
            </p>
          </div>

          {/* Gallery grid */}
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setActive} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-8 rounded-sm border border-line bg-white p-10 text-center">
              <p className="font-serif text-2xl text-ink">No projects in this category yet</p>
              <p className="mt-2 text-sm text-[#5B625B]">Choose another filter above.</p>
            </div>
          )}

          <p className="mt-6 text-xs text-[#5B625B]">
            Click any project to open the full-screen gallery with 3 photographs per project and keyboard navigation.
          </p>
        </div>
      </section>

      <ProjectLightbox project={active} onClose={() => setActive(null)} />
      <CtaSection />
    </>
  );
}
