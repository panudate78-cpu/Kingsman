import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { getImage } from '../../config/images';
import { SiteImage } from './SiteImage';

interface BeforeAfterProps {
  beforeKey: string;
  afterKey: string;
  title?: string;
  className?: string;
  /** Fill a fixed-height flex parent instead of 16:10 aspect box */
  fill?: boolean;
  initialPosition?: number;
  interactive?: boolean;
}

/**
 * Accessible before/after comparison slider.
 * Works with real photos OR the labelled placeholders (Before vs After line drawings)
 * and updates automatically as soon as images are supplied in src/config/images.ts.
 */
export function BeforeAfter({
  beforeKey,
  afterKey,
  title,
  className = '',
  fill = false,
  initialPosition = 50,
  interactive = true,
}: BeforeAfterProps) {
  const [pos, setPos] = useState(initialPosition);
  const [focused, setFocused] = useState(false);
  const beforeAsset = getImage(beforeKey);
  const afterAsset = getImage(afterKey);
  const hasRealPhotos = Boolean(beforeAsset.src && afterAsset.src);
  const hasDemoPhotos = Boolean(beforeAsset.isDemo || afterAsset.isDemo);

  return (
    <div className={`flex w-full flex-col ${fill ? 'h-full min-h-0 flex-1' : ''} ${className}`}>
      {title && (
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-ink">{title}</p>
          <span className="text-[11px] uppercase tracking-[0.14em] text-botanical">Before / After</span>
        </div>
      )}

      <div
        className={`group relative w-full select-none overflow-hidden border border-line bg-ivory rounded-sm ${
          fill ? 'min-h-0 flex-1' : ''
        }`}
        style={fill ? undefined : { aspectRatio: '16 / 10' }}
      >
        {/* AFTER layer underneath */}
        <SiteImage imageKey={afterKey} fill bare rounded={false} className="!rounded-none" />

        {/* BEFORE layer clipped on the left side */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          aria-hidden="true"
        >
          <SiteImage imageKey={beforeKey} fill bare rounded={false} className="!rounded-none" />
        </div>

        {/* Fixed side labels — left is always Before, right is always After */}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-sm border border-line bg-paper/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink shadow-sm sm:left-4 sm:top-4 sm:px-3 sm:text-[10px]">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-sm border border-line bg-paper/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink shadow-sm sm:right-4 sm:top-4 sm:px-3 sm:text-[10px]">
          After
        </span>

        {/* Handle line + grip */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10"
          style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          <div className="h-full w-[2px] bg-[#FAFAF7] shadow-[0_0_0_1px_rgba(36,40,36,0.2)]" />
          <div
            className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-botanical bg-[#FAFAF7] text-botanical shadow-md transition-transform duration-200 sm:h-12 sm:w-12 ${
              focused ? 'ring-4 ring-botanical/30 scale-105' : ''
            }`}
          >
            <MoveHorizontal className="h-5 w-5" strokeWidth={1.8} />
          </div>
        </div>

        {/* Native accessible range input handles pointer drag, touch and keyboard */}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          disabled={!interactive}
          tabIndex={interactive ? 0 : -1}
          aria-label={title ? `Compare before and after for ${title}` : 'Compare before and after images'}
          aria-valuetext={`Before visible ${pos} percent, after visible ${100 - pos} percent`}
          onChange={(e) => setPos(Number(e.target.value))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Below-frame caption strip — never overlaps the drawings */}
      <div className={`${fill ? 'pt-2' : 'mt-2.5'} flex flex-wrap items-center justify-between gap-x-3 gap-y-1`}>
        {hasRealPhotos ? (
          <p className="text-xs leading-relaxed text-[#5B625B]">
            {hasDemoPhotos ? 'Demo comparison — replace with your own matched photos. ' : ''}
            Drag the slider (or use the arrow keys) to compare.
          </p>
        ) : (
          <>
            <span className="text-[10px] font-medium tracking-[0.05em] text-ink sm:text-xs sm:tracking-[0.08em]">[ADD BEFORE PHOTO]</span>
            <span className="hidden text-[11px] italic text-[#5B625B] md:inline">Illustrative line-drawing preview</span>
            <span className="text-[10px] font-medium tracking-[0.05em] text-ink sm:text-xs sm:tracking-[0.08em]">[ADD AFTER PHOTO]</span>
          </>
        )}
      </div>
    </div>
  );
}
