import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Info, ChevronDown } from 'lucide-react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useMotion';

export function Eyebrow({ children, tone = 'botanical', className = '' }: { children: ReactNode; tone?: 'botanical' | 'light' | 'muted'; className?: string }) {
  const color = tone === 'botanical' ? 'text-botanical' : tone === 'light' ? 'text-[#FAFAF7]' : 'text-[#5B625B]';
  const line = tone === 'light' ? 'bg-[#FAFAF7]/50' : 'bg-sage';
  return (
    <div className={`eyebrow flex items-center gap-3 ${color} ${className}`}>
      <span className={`h-px w-7 shrink-0 ${line}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  as = 'h2',
  tone = 'dark',
  className = '',
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  tone?: 'dark' | 'light';
  className?: string;
  id?: string;
}) {
  const Tag = as;
  const alignCls = align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left';
  return (
    <div className={`flex max-w-3xl flex-col ${alignCls} ${className}`}>
      {eyebrow && <Eyebrow tone={tone === 'light' ? 'light' : 'botanical'} className="mb-4">{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={`text-[2.15rem] leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem] ${
          tone === 'light' ? 'text-[#FAFAF7]' : 'text-ink'
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${tone === 'light' ? 'text-[#FAFAF7]/85' : 'text-[#4E554E]'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const active = inView || reduced;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: reduced ? '0ms' : `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        active ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Text that starts softly blurred and resolves word by word as it scrolls into view.
 * Fully legible fallback for reduced-motion users.
 */
export function RevealWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const words = text.split(' ');

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startLine = vh * 0.92;
      const span = vh * 0.48 + Math.min(rect.height, vh * 0.5) * 0.35;
      const p = Math.min(1, Math.max(0, (startLine - rect.top) / Math.max(span, 1)));
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => {
        // Gentle organic stagger preserving reading order
        const jitter = (((i * 29) % 13) / 13) * 0.06;
        const tStart = (i / Math.max(words.length, 1)) * 0.78 + jitter;
        const local = Math.min(1, Math.max(0, (progress - tStart) / 0.2));
        const blur = ((1 - local) * 2.6).toFixed(2);
        const opacity = (0.26 + local * 0.74).toFixed(3);
        return (
          <span
            key={`${word}-${i}`}
            aria-hidden="true"
            style={{
              opacity: Number(opacity),
              filter: local >= 0.999 ? 'none' : `blur(${blur}px)`,
            }}
            className="inline-block transition-[opacity,filter] duration-150 ease-out will-change-[opacity,filter]"
          >
            {word}
            {'\u00A0'}
          </span>
        );
      })}
    </p>
  );
}

/** Collapsible, honest source & verification notes — neat and unobtrusive for owners. */
export function SourceDetails({
  title = 'Sources & pre-publication notes',
  items,
  children,
}: {
  title?: string;
  items?: string[];
  children?: ReactNode;
}) {
  return (
    <details className="group rounded-sm border border-line bg-paper/80 text-sm text-[#4E554E]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-botanical focus:outline-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2.5">
          <Info className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          {title}
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180" strokeWidth={1.5} aria-hidden="true" />
      </summary>
      <div className="space-y-3 border-t border-line px-4 py-4 leading-relaxed sm:px-5">
        {items && (
          <ul className="list-disc space-y-2 pl-4 marker:text-sage">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </details>
  );
}

/** Decorative botanical sprig used flanking the hero headline (sways gently on CSS classes). */
export function BotanicalSprig({ side = 'left', className = '' }: { side?: 'left' | 'right'; className?: string }) {
  const mirror = side === 'left' ? '' : 'scale-x-[-1]';
  return (
    <svg
      width="38"
      height="76"
      viewBox="0 0 38 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${mirror} ${className}`}
      aria-hidden="true"
    >
      <g className={side === 'left' ? 'sprig-sway-left' : 'sprig-sway-right'} style={{ transformOrigin: '18px 72px' }}>
        <path
          d="M18 72 C18 50 15 30 20 8"
          stroke="#385747"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M17 56 C9 52 5 45 6 39 C12 40 16 47 17 56 Z" fill="#A7B8A4" fillOpacity="0.45" stroke="#385747" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M17 44 C25 40 30 33 29 27 C23 28 19 35 17 44 Z" fill="#A7B8A4" fillOpacity="0.45" stroke="#385747" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M17 30 C11 25 9 20 10 15 C15 17 18 22 17 30 Z" fill="#A7B8A4" fillOpacity="0.35" stroke="#385747" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M19 19 C24 15 26 10 20 5 C16 10 16 14 19 19 Z" fill="#A7B8A4" fillOpacity="0.4" stroke="#385747" strokeWidth="1.1" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
