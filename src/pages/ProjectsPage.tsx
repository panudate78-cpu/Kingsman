import { useMemo, useState } from 'react';
import { Info, Columns2 } from 'lucide-react';
import { pageMeta } from '../config/site';
import { projects, visibleProjectFilters, type ProjectCategory, type ProjectItem } from '../config/projects';
import { homeContent } from '../config/content';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { ProjectCard } from '../components/cards/ProjectCard';
import { BeforeAfter } from '../components/ui/BeforeAfter';
import { ProjectLightbox } from '../components/projects/ProjectLightbox';
import { Eyebrow, SourceDetails } from '../components/ui/Primitives';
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

      {/* Intro & honesty notice */}
      <section className="bg-paper pt-16 sm:pt-20" aria-label="About this portfolio">
        <div className="container-site">
          <div className="rounded-sm border border-sage/50 bg-ivory p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-botanical" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-ink">Demo gallery — ready for your real project photographs</p>
                <p className="mt-2 text-sm leading-relaxed text-[#3F473F]">{homeContent.projects.honestyNote}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#5B625B]">
                  Filters are limited to categories supported by Kingsman Landscaping’s confirmed Yell services (Gardens / hard landscaping,
                  Patios, Driveways / paving). “Fencing” is intentionally not shown because fencing is not listed in the Yell services list.
                  Example Project 05 uses Garden Walling (a confirmed Yell service) instead of an unconfirmed fencing example.
                </p>
              </div>
            </div>
          </div>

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
              Showing {filtered.length} of {projects.length} demo project layouts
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

          {filtered.length === 0 && (
            <div className="mt-8 rounded-sm border border-line bg-white p-10 text-center">
              <p className="font-serif text-2xl text-ink">No demo layouts in this category yet</p>
              <p className="mt-2 text-sm text-[#5B625B]">Choose another filter above, or add projects in src/config/projects.ts.</p>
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
                Built to hold genuine before-and-after photographs taken from the same viewpoint. The galleries and the first
                five comparisons use clearly labelled demo photography; replace them with your own matched pairs.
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
                <h3 className="mt-4 font-serif text-2xl text-ink">Photography tips for this feature</h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#3F473F] sm:text-sm">
                  <li>Take the “before” shot before groundwork begins, standing in a clear position.</li>
                  <li>Take the “after” shot from the same spot, distance and height.</li>
                  <li>Export in a wide 16:10 ratio for the cleanest alignment.</li>
                  <li>Add both slots in src/config/images.ts — nothing in the layout needs changing.</li>
                </ul>
                <p className="mt-5 text-[11px] uppercase tracking-[0.12em] text-[#5B625B]">Location: {compareProject.locationNote}</p>
              </div>
            </div>
          )}

          <div className="mt-10">
            <SourceDetails title="How to upload project photographs later">
              <p>
                All project slots are defined in <code className="rounded bg-white px-1 text-xs">src/config/images.ts</code> and organised in{' '}
                <code className="rounded bg-white px-1 text-xs">src/config/projects.ts</code>. Simply add an image URL (and optional
                WebP/AVIF versions and responsive srcSet) to a slot to replace its placeholder automatically in the cards, the
                full-screen lightbox and the before/after sliders. Remember to add descriptive <code>alt</code> text and change{' '}
                <code>isPlaceholder</code> to <code>false</code> in <code>projects.ts</code> once a real project is added.
              </p>
            </SourceDetails>
          </div>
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
