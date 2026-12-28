import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveDown } from 'lucide-react';
import { projects as defaultProjects, type ProjectItem } from '../../config/projects';
import { photographyDisclosure } from '../../config/images';
import { homeContent } from '../../config/content';
import { clamp, easeInOutCubic, usePrefersReducedMotion } from '../../hooks/useMotion';
import { SectionHeading } from '../ui/Primitives';
import { SiteImage } from '../ui/SiteImage';
import { BeforeAfter } from '../ui/BeforeAfter';
import { ProjectCard } from '../cards/ProjectCard';
import { ProjectLightbox } from '../projects/ProjectLightbox';

function useMinWidth(minPx: number): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= minPx : false,
  );
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minPx}px)`);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [minPx]);
  return matches;
}

/**
 * Signature portfolio sequence:
 * Desktop + motion allowed: six labelled plates sit in a 3-column grid; scrolling pins the stage
 * and parts two three-plate wings sideways like curtains to uncover a Before & After comparison.
 * Mobile / tablet / reduced-motion: clean stacked cards + an interactive Before/After block.
 */
export function ProjectsShowcase({ list = defaultProjects }: { list?: ProjectItem[] }) {
  const reduced = usePrefersReducedMotion();
  const isDesktop = useMinWidth(1024);
  const curtainEnabled = isDesktop && !reduced;

  const [active, setActive] = useState<ProjectItem | null>(null);
  const [tab, setTab] = useState<'gallery' | 'compare'>('gallery');
  const [compareIndex, setCompareIndex] = useState(0);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [size, setSize] = useState({ w: 1200, h: 560 });

  const openProject = useCallback((project: ProjectItem, initialTab: 'gallery' | 'compare' = 'gallery') => {
    setTab(initialTab);
    setActive(project);
  }, []);

  const closeLightbox = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!curtainEnabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const board = boardRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const topOffset = 96;
      const stickyHeight = Math.min(Math.max(vh - 120, 520), 780);
      const distance = Math.max(rect.height - stickyHeight - topOffset, 1);
      const p = clamp((topOffset - rect.top) / distance);
      setProgress(p);
      if (board) {
        const b = board.getBoundingClientRect();
        if (Math.abs(b.width - size.w) > 2 || Math.abs(b.height - size.h) > 2) {
          setSize({ w: b.width, h: b.height });
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (boardRef.current && ro) ro.observe(boardRef.current);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [curtainEnabled, size.w, size.h]);

  const six = list.slice(0, 6);
  const compareProject = six[compareIndex] || six[0];
  const curtainT = easeInOutCubic(clamp((progress - 0.14) / 0.62));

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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-sage/45 bg-ivory/75 px-4 py-3 text-xs leading-relaxed text-[#3F473F] sm:px-5">
          <p className="max-w-4xl">Explore our project galleries and before-and-after comparisons.</p>
          {curtainEnabled && (
            <span className="inline-flex items-center gap-2 font-medium text-botanical">
              <MoveDown className="h-3.5 w-3.5" strokeWidth={1.6} />
              Scroll to part the plates
            </span>
          )}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#5B625B]">{photographyDisclosure}</p>
      </div>

      {curtainEnabled ? (
        <div ref={wrapRef} className="relative mt-8" style={{ height: '235vh' }}>
          <div
            className="sticky flex flex-col"
            style={{ top: '96px', height: 'min(calc(100vh - 122px), 780px)', minHeight: '520px' }}
          >
            <div className="container-site flex h-full flex-col">
              {/* Top stage bar: project quick-open buttons */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5B625B]" aria-live="off">
                  {curtainT < 0.35
                    ? 'Six project galleries · 3-column grid'
                    : curtainT < 0.85
                    ? 'Parting to reveal the comparison…'
                    : 'Before & After · project comparison'}
                </p>
                <div className="flex flex-wrap items-center gap-1.5" aria-label="Open a project plate">
                  {six.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setCompareIndex(i);
                        openProject(p, 'gallery');
                      }}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        compareIndex === i
                          ? 'border-botanical bg-botanical text-[#FAFAF7]'
                          : 'border-line bg-white text-ink hover:border-sage'
                      }`}
                      title={`Open ${p.title}`}
                    >
                      {p.number}
                    </button>
                  ))}
                </div>
              </div>

              {/* Board */}
              <div ref={boardRef} className="relative min-h-0 flex-1">
                {/* Underlying Before / After comparison */}
                <div
                  className="absolute inset-0 flex flex-col overflow-hidden rounded-sm border border-line bg-white p-3 shadow-[0_20px_50px_-30px_rgba(36,40,36,0.25)] sm:p-4"
                  style={{
                    opacity: Math.min(1, curtainT * 3.5),
                    pointerEvents: curtainT >= 0.2 ? 'auto' : 'none',
                  }}
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-lg text-ink sm:text-xl">{compareProject?.title} — Before & After</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1" aria-label="Choose project comparison">
                        {six.map((p, i) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setCompareIndex(i)}
                            className={`h-7 w-7 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                              i === compareIndex ? 'bg-botanical text-white' : 'bg-ivory text-ink hover:bg-sage/40'
                            }`}
                            aria-label={`Show before and after for Project ${p.number}`}
                            aria-pressed={i === compareIndex}
                          >
                            {p.number}
                          </button>
                        ))}
                      </div>
                      {compareProject && (
                        <button
                          type="button"
                          onClick={() => openProject(compareProject, 'compare')}
                          className="text-xs font-medium text-botanical underline-offset-4 hover:underline cursor-pointer"
                        >
                          Full view
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col">
                    {compareProject && (
                      <BeforeAfter
                        beforeKey={compareProject.beforeKey}
                        afterKey={compareProject.afterKey}
                        fill
                        interactive={curtainT >= 0.2}
                      />
                    )}
                  </div>
                </div>

                {/* Six plates (two mirrored wings of 3) */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ opacity: progress >= 0 ? 1 : 0 }}
                  aria-hidden={curtainT > 0.65}
                >
                  {six.map((p, i) => {
                    const col = i % 3;
                    const row = Math.floor(i / 3);
                    const gap = 16;
                    const pw = Math.max((size.w - 2 * gap) / 3, 80);
                    const ph = Math.max((size.h - gap) / 2, 80);
                    const left = col * (pw + gap);
                    const top = row * (ph + gap);
                    // Left wing = plates 0, 1, 3 ; Right wing = plates 2, 4, 5
                    const isLeftWing = i === 0 || i === 1 || i === 3;
                    const travel = size.w * 0.82 * curtainT;
                    const tx = isLeftWing ? -travel : travel;
                    const rot = (isLeftWing ? -1.6 : 1.6) * curtainT;
                    const clickable = curtainT < 0.08;
                    return (
                      <div
                        key={p.id}
                        style={{
                          position: 'absolute',
                          left: `${left}px`,
                          top: `${top}px`,
                          width: `${pw}px`,
                          height: `${ph}px`,
                          transform: `translate3d(${tx}px, 0, 0) rotate(${rot}deg)`,
                          pointerEvents: clickable ? 'auto' : 'none',
                        }}
                        className="will-change-transform"
                      >
                        <button
                          type="button"
                          tabIndex={clickable ? 0 : -1}
                          onClick={() => {
                            setCompareIndex(i);
                            openProject(p, 'gallery');
                          }}
                          className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-line bg-white text-left shadow-[0_14px_34px_-22px_rgba(36,40,36,0.28)]"
                        >
                          <div className="relative min-h-0 flex-1 w-full">
                            <SiteImage imageKey={p.imageKeys[0]} fill rounded={false} className="!rounded-none" />
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-line bg-white px-4 py-2.5">
                            <span className="truncate font-serif text-lg text-ink">{p.title}</span>
                            <span className="shrink-0 text-xs font-medium text-botanical">{p.number}</span>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="container-site mt-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {six.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={(proj) => openProject(proj, 'gallery')} />
            ))}
          </div>

          {compareProject && (
            <div className="mt-12 rounded-sm border border-line bg-ivory p-5 sm:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-botanical">Before & After</p>
                  <h3 className="mt-2 font-serif text-3xl text-ink">See the transformation side by side</h3>
                </div>
                <div className="flex flex-wrap gap-2" aria-label="Select project for comparison">
                  {six.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setCompareIndex(i)}
                      aria-pressed={i === compareIndex}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        i === compareIndex
                          ? 'border-botanical bg-botanical text-[#FAFAF7]'
                          : 'border-line bg-white text-ink'
                      }`}
                    >
                      Project {p.number}
                    </button>
                  ))}
                </div>
              </div>
              <BeforeAfter
                beforeKey={compareProject.beforeKey}
                afterKey={compareProject.afterKey}
                title={`${compareProject.title} — Before & After`}
              />
            </div>
          )}
        </div>
      )}

      <ProjectLightbox project={active} initialTab={tab} onClose={closeLightbox} />
    </section>
  );
}
