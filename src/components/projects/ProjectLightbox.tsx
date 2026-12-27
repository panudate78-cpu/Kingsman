import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Camera, Columns2 } from 'lucide-react';
import type { ProjectItem } from '../../config/projects';
import { services } from '../../config/services';
import { SiteImage } from '../ui/SiteImage';
import { BeforeAfter } from '../ui/BeforeAfter';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  initialTab?: 'gallery' | 'compare';
  onClose: () => void;
}

export function ProjectLightbox({ project, initialTab = 'gallery', onClose }: ProjectLightboxProps) {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<'gallery' | 'compare'>(initialTab);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIndex(0);
    setTab(initialTab);
  }, [project?.id, initialTab]);

  useEffect(() => {
    if (!project) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 20);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (tab === 'gallery' && e.key === 'ArrowRight') {
        setIndex((i) => (i + 1) % project.imageKeys.length);
      } else if (tab === 'gallery' && e.key === 'ArrowLeft') {
        setIndex((i) => (i - 1 + project.imageKeys.length) % project.imageKeys.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previousFocus.current?.focus?.();
    };
  }, [project, tab, onClose]);

  if (!project || typeof document === 'undefined') return null;

  const relatedServices = services.filter((s) => project.serviceSlugs.includes(s.slug));

  const modal = (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center bg-[#242824]/35 backdrop-blur-[2px] sm:items-center sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div className="flex max-h-[96vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-sm border border-line bg-[#FAFAF7] shadow-[0_24px_70px_-30px_rgba(36,40,36,0.4)] sm:max-h-[92vh] sm:rounded-sm">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-botanical">
              Project {project.number} · {project.isPlaceholder ? 'Demo project — replace with your own photography' : 'Completed project'}
            </p>
            <h2 id="lightbox-title" className="mt-1 font-serif text-2xl text-ink sm:text-3xl">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project gallery"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-botanical hover:text-botanical cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {/* Tabs */}
          <div className="mb-5 inline-flex flex-wrap rounded-sm border border-line bg-ivory p-1" role="tablist" aria-label="Project view">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'gallery'}
              onClick={() => setTab('gallery')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm px-4 text-sm font-medium transition-colors cursor-pointer ${
                tab === 'gallery' ? 'bg-white text-botanical shadow-sm' : 'text-[#4E554E] hover:text-ink'
              }`}
            >
              <Camera className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Photos ({project.imageKeys.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'compare'}
              onClick={() => setTab('compare')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm px-4 text-sm font-medium transition-colors cursor-pointer ${
                tab === 'compare' ? 'bg-white text-botanical shadow-sm' : 'text-[#4E554E] hover:text-ink'
              }`}
            >
              <Columns2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Before & After
            </button>
          </div>

          {tab === 'gallery' ? (
            <div>
              <div className="relative h-[36vh] min-h-[240px] w-full overflow-hidden rounded-sm border border-line bg-ivory sm:h-[48vh]">
                <SiteImage
                  imageKey={project.imageKeys[index]}
                  fill
                  rounded={false}
                  labelMode="tag"
                  className="!rounded-none"
                />
                {project.imageKeys.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setIndex((i) => (i - 1 + project.imageKeys.length) % project.imageKeys.length)
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-sm transition-colors hover:bg-white hover:text-botanical cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIndex((i) => (i + 1) % project.imageKeys.length)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-sm transition-colors hover:bg-white hover:text-botanical cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4" role="group" aria-label="Project photographs">
                {project.imageKeys.map((key, i) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View photograph ${i + 1} of ${project.imageKeys.length}`}
                    aria-pressed={i === index}
                    className={`rounded-sm transition-all cursor-pointer ${
                      i === index ? 'ring-2 ring-botanical ring-offset-2 ring-offset-[#FAFAF7]' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SiteImage imageKey={key} hideCaption rounded={true} />
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#5B625B]">
                Use the thumbnails or keyboard arrow keys to switch photos · Escape to close.
              </p>
            </div>
          ) : (
            <BeforeAfter
              beforeKey={project.beforeKey}
              afterKey={project.afterKey}
              title={`${project.title} — Before & After`}
            />
          )}

          {/* Project notes */}
          <div className="mt-7 grid gap-6 border-t border-line pt-6 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h3 className="font-serif text-xl text-ink">About this project slot</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E554E]">{project.summary}</p>
              {project.isPlaceholder && (
                <p className="mt-2 text-xs leading-relaxed text-[#5B625B]">
                  These are AI-generated demo photographs for layout showcase only. Replace the image slots in{' '}
                  <code className="rounded bg-ivory px-1 py-0.5 text-[11px] text-botanical">src/config/images.ts</code> and project
                  details in <code className="rounded bg-ivory px-1 py-0.5 text-[11px] text-botanical">src/config/projects.ts</code>.
                </p>
              )}
            </div>
            <div className="rounded-sm border border-line bg-ivory/60 p-4 text-sm">
              <p className="text-xs text-[#5B625B]">Location</p>
              <p className="mt-0.5 font-medium text-ink">{project.locationNote}</p>
              {relatedServices.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs text-[#5B625B]">Related services (listed on Yell)</p>
                  <ul className="mt-1.5 space-y-1">
                    {relatedServices.map((s) => (
                      <li key={s.id}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={onClose}
                          className="font-medium text-botanical hover:underline"
                        >
                          {s.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
