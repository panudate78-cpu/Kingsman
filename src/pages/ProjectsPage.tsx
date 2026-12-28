import { useMemo, useState } from 'react';
import { Columns2 } from 'lucide-react';
import { pageMeta } from '../config/site';
import { projects, visibleProjectFilters, type ProjectCategory, type ProjectItem } from '../config/projects';
import { photographyDisclosure } from '../config/images';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ProjectCard } from '../components/cards/ProjectCard';
import { BeforeAfter } from '../components/ui/BeforeAfter';
import { ProjectLightbox } from '../components/projects/ProjectLightbox';
import { Eyebrow } from '../components/ui/Primitives';
import { CtaSection } from '../components/layout/CtaSection';

type FilterId = ProjectCategory | 'all';

export function ProjectsPage() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [active, setActive] = useState<ProjectItem | null>(null);
  const [initialTab, setInitialTab] = useState<'gallery' | 'compare'>('gallery');
  const [compareId, setCompareId] = useState(projects[0]?.id || '');

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const compareProject = projects.find((p) => p.id === compareId) || projects[0];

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
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={(p) => {
                  setInitialTab('gallery');
                  setActive(p);
                }}
              />
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#5B625B]">{photographyDisclosure}</p>

          {filtered.length === 0 && (
            <div className="mt-8 rounded-sm border border-line bg-white p-10 text-center">
              <p className="font-serif text-2xl text-ink">No projects in this category yet</p>
              <p className="mt-2 text-sm text-[#5B625B]">Choose another filter above.</p>
            </div>
          )}

          <p className="mt-6 text-xs text-[#5B625B]">
            Click any project to open the full-screen gallery with {3} photographs per project, keyboard navigation and a Before & After tab.
          </p>
        </div>
      </section>

      {/* Before & After feature */}
      <section className="mt-20 bg-ivory py-20 sm:py-24" aria-labelledby="before-after-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Comparison</Eyebrow>
              <h2 id="before-after-heading" className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
                Before & After Transformations
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3F473F] sm:text-base">
                Compare outdoor spaces before and after landscaping work with a simple side-by-side view.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2" aria-label="Choose a project to compare">
              {projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCompareId(p.id)}
                  aria-pressed={compareProject?.id === p.id}
                  className={`min-h-[40px] rounded-full border px-4 text-xs font-medium transition-colors cursor-pointer ${
                    compareProject?.id === p.id
                      ? 'border-botanical bg-botanical text-[#FAFAF7]'
                      : 'border-line bg-white text-ink hover:border-botanical'
                  }`}
                >
                  {p.number} · {p.title}
                </button>
              ))}
            </div>
          </div>

          {compareProject && (
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <BeforeAfter
                  beforeKey={compareProject.beforeKey}
                  afterKey={compareProject.afterKey}
                  title={`Project ${compareProject.number} — ${compareProject.title}`}
                />
              </div>
              <div className="rounded-sm border border-line bg-white p-6 lg:col-span-4">
                <Columns2 className="h-6 w-6 text-botanical" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl text-ink">Project {compareProject.number}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3F473F]">{compareProject.summary}</p>
              </div>
            </div>
          )}

        </div>
      </section>

      <ProjectLightbox
        project={active}
        initialTab={initialTab}
        onClose={() => setActive(null)}
      />
      <CtaSection />
    </>
  );
}
