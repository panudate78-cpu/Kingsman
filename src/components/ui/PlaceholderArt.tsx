import { useId } from 'react';
import type { PlaceholderMotif } from '../../config/images';

/**
 * Bespoke botanical & architectural line plates drawn purely in SVG —
 * used ONLY inside labelled placeholders so no stock imagery is shown.
 */
export function PlaceholderArt({
  motif,
  className = '',
}: {
  motif: PlaceholderMotif;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `hatch-${uid}`;
  const blocksId = `blocks-${uid}`;
  const gravelId = `gravel-${uid}`;

  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={hatchId} width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M34 0H0V34" fill="none" stroke="#A7B8A4" strokeOpacity="0.2" strokeWidth="1" />
        </pattern>
        <pattern id={blocksId} width="56" height="28" patternUnits="userSpaceOnUse" patternTransform="skewX(-22)">
          <path d="M0 0H56V28H0Z M28 0V14 M0 14H56" fill="none" stroke="#385747" strokeOpacity="0.22" strokeWidth="1.1" />
        </pattern>
        <pattern id={gravelId} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="1.2" fill="#A7B8A4" />
          <circle cx="17" cy="12" r="1" fill="#A7B8A4" />
          <circle cx="9" cy="21" r="1.3" fill="#A7B8A4" />
          <circle cx="23" cy="23" r="0.9" fill="#A7B8A4" />
        </pattern>
      </defs>

      {/* Fine architectural survey grid & horizon */}
      <rect x="40" y="30" width="720" height="540" fill={`url(#${hatchId})`} />

      {/* Shared horizon & ground datum */}
      <path d="M60 420 H740" stroke="#385747" strokeOpacity="0.32" strokeWidth="1.2" />

      {motif === 'garden' && (
        <g stroke="#385747" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Distant pergola */}
          <g strokeOpacity="0.42" strokeWidth="1.3">
            <path d="M180 420V250 M360 420V250 M168 250H372 M172 264H368" />
            <path d="M180 250L210 226H396L360 250 M210 226V262 M396 226L372 250" />
          </g>
          {/* Specimen tree */}
          <g strokeWidth="1.6" strokeOpacity="0.72">
            <path d="M572 420 C568 370 570 326 576 292 M575 348 L548 314 M572 330 L602 300" />
            <path
              d="M506 288 C482 268 488 230 520 222 C522 188 568 172 596 196 C628 182 664 210 654 244 C680 268 656 306 624 304 C602 324 548 322 532 302 C520 302 510 296 506 288 Z"
              fill="#A7B8A4"
              fillOpacity="0.12"
            />
            <path d="M528 250 C552 236 592 236 624 258" strokeOpacity="0.3" strokeWidth="1" />
          </g>
          {/* Terrace / lawn sweep */}
          <path d="M70 420 C190 370 330 356 480 420" fill="#A7B8A4" fillOpacity="0.14" strokeOpacity="0.5" strokeWidth="1.4" />
          <path d="M70 448 C220 396 370 392 540 448" strokeOpacity="0.28" strokeWidth="1.2" />
          <path d="M70 478 C240 430 420 432 600 478" strokeOpacity="0.2" strokeWidth="1" />
          {/* Botanical clumps */}
          {[
            [240, 420],
            [290, 414],
            [435, 424],
            [680, 420],
          ].map(([x, y], idx) => (
            <g key={idx} transform={`translate(${x}, ${y})`} strokeWidth="1.3" strokeOpacity="0.6">
              <path d="M0 0 C-4 -28 -18 -44 -32 -52 M0 0 C0 -34 2 -56 8 -72 M0 0 C8 -26 22 -40 34 -48" />
              <path d="M-12 -28 Q-24 -26 -28 -36 M-18 -38 Q-30 -38 -32 -46 M3 -34 Q-10 -38 -12 -48 M5 -48 Q-6 -54 -4 -62 M16 -26 Q28 -28 30 -38" strokeOpacity="0.45" strokeWidth="1.1" />
            </g>
          ))}
        </g>
      )}

      {motif === 'patio' && (
        <g stroke="#385747" fill="none" strokeLinejoin="round">
          {/* Perspective patio slab grid */}
          <g strokeOpacity="0.35" strokeWidth="1.2">
            <path d="M150 470 L650 470 L770 590 L30 590 Z" fill="#A7B8A4" fillOpacity="0.08" />
            <path d="M150 470 L30 590 M210 470 L130 590 M270 470 L230 590 M330 470 L330 590 M390 470 L430 590 M450 470 L530 590 M510 470 L630 590 M570 470 L730 590 M650 470 L770 590" />
            <path d="M115 502 H685 M82 532 H718 M54 562 H746" />
          </g>
          {/* Retaining step / wall */}
          <g strokeOpacity="0.55" strokeWidth="1.5">
            <path d="M160 470 V426 H560 V470" />
            <path d="M160 446 H560 M210 426V446 M270 426V446 M330 426V446 M390 426V446 M450 426V446 M510 426V446" strokeWidth="1.1" strokeOpacity="0.35" />
          </g>
          {/* Potted olive / architectural planter */}
          <g strokeOpacity="0.72" strokeWidth="1.5" strokeLinecap="round">
            <path d="M590 470 L600 405 H664 L674 470 Z" fill="#FAFAF7" />
            <path d="M596 418 H668" strokeOpacity="0.35" />
            <path d="M632 405 C630 360 618 330 608 306 M632 388 C642 352 660 326 672 312 M630 366 L650 282" />
            {[608, 620, 646, 660, 644, 674, 628, 652].map((x, i) => {
              const ys = [306, 332, 328, 312, 282, 302, 350, 296];
              const y = ys[i];
              return <ellipse key={i} cx={x} cy={y} rx="13" ry="5" transform={`rotate(${(i % 2 === 0 ? -1 : 1) * 28} ${x} ${y})`} fill="#A7B8A4" fillOpacity="0.16" strokeWidth="1.1" />;
            })}
          </g>
        </g>
      )}

      {motif === 'driveway' && (
        <g stroke="#385747" fill="none" strokeLinejoin="round">
          {/* House front elevation silhouette */}
          <g strokeOpacity="0.34" strokeWidth="1.3">
            <path d="M240 300 V180 L400 110 L560 180 V300" />
            <path d="M366 300 V226 H434 V300" />
            <path d="M274 204 H326 V256 H274 Z M474 204 H526 V256 H474 Z" />
          </g>
          {/* Perspective driveway filled with block paving pattern */}
          <path d="M320 300 H480 L720 560 H80 Z" fill={`url(#${blocksId})`} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M308 300 L64 560 M492 300 L736 560" strokeOpacity="0.45" strokeWidth="2" />
          {/* Boundary pillars */}
          <g strokeOpacity="0.5" strokeWidth="1.4">
            <path d="M196 405 V338 H236 V405 M192 338 H240 M568 405 V338 H608 V405 M564 338 H612" />
          </g>
        </g>
      )}

      {motif === 'walling' && (
        <g stroke="#385747" fill="none">
          {/* Coursed stone/brick elevation */}
          <g strokeOpacity="0.4" strokeWidth="1.2">
            <rect x="150" y="210" width="500" height="240" fill="#A7B8A4" fillOpacity="0.08" />
            {[242, 274, 306, 338, 370, 402].map((y) => (
              <path key={y} d={`M150 ${y} H650`} />
            ))}
            {[205, 285, 355, 440, 520, 590].map((x) => <path key={`a-${x}`} d={`M${x} 210 V242 M${x + 20} 242 V274`} />)}
            {[185, 255, 335, 415, 495, 575].map((x) => <path key={`b-${x}`} d={`M${x} 274 V306 M${x + 32} 306 V338`} />)}
            {[210, 290, 370, 450, 530, 610].map((x) => <path key={`c-${x}`} d={`M${x} 338 V370 M${x - 25} 370 V402 M${x - 25} 402 V450`} />)}
          </g>
          {/* Coping stones */}
          <path d="M136 198 H664 V210 H136 Z" strokeOpacity="0.65" strokeWidth="1.6" />
          {[206, 276, 346, 416, 486, 556].map((x) => <path key={`coping-${x}`} d={`M${x} 198 V210`} strokeOpacity="0.45" />)}
          {/* Climbing botanical stems */}
          <g strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.4">
            <path d="M190 450 C178 395 226 360 208 305 C194 262 236 235 230 182 M205 330 C235 310 250 288 254 264 M202 276 C180 260 174 240 178 224" />
            {[186, 208, 220, 238, 252, 176].map((x, i) => {
              const ys = [392, 318, 232, 300, 268, 240];
              const y = ys[i];
              return <path key={i} d={`M${x} ${y} q 18 -14 28 2 q -16 14 -28 -2 Z`} fill="#A7B8A4" fillOpacity="0.2" />;
            })}
          </g>
        </g>
      )}

      {motif === 'decking' && (
        <g stroke="#385747" fill="none" strokeLinecap="round">
          {/* Deck boards in perspective */}
          <g strokeOpacity="0.36" strokeWidth="1.2">
            <path d="M120 410 L680 410 L790 560 L10 560 Z" fill="#A7B8A4" fillOpacity="0.1" />
            {Array.from({ length: 13 }).map((_, i) => {
              const xTop = 120 + i * 46.7;
              const xBot = 10 + i * 65;
              return <path key={i} d={`M${xTop} 410 L${xBot} 560`} />;
            })}
            <path d="M90 470 H710" strokeOpacity="0.25" />
          </g>
          {/* Planter bench & foliage */}
          <g strokeOpacity="0.65" strokeWidth="1.5">
            <path d="M210 410 V362 H490 V410" />
            <path d="M210 382 H490" strokeOpacity="0.3" />
            <path d="M280 362 C276 315 255 285 248 256 M300 362 C306 312 322 280 330 254 M330 362 C348 326 372 302 384 288 M275 362 C250 334 226 322 216 306" />
          </g>
          {[248, 256, 330, 322, 384, 216, 266].map((x, i) => {
            const ys = [256, 286, 254, 298, 288, 306, 276];
            const y = ys[i];
            return <ellipse key={i} cx={x} cy={y} rx="14" ry="6" transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y})`} fill="#A7B8A4" fillOpacity="0.2" stroke="#385747" strokeOpacity="0.55" strokeWidth="1.1" />;
          })}
        </g>
      )}

      {motif === 'turf' && (
        <g stroke="#385747" fill="none">
          {/* Neat mown lawn bands */}
          <path d="M60 420 Q400 370 740 420 L740 565 H60 Z" fill="#A7B8A4" fillOpacity="0.18" strokeOpacity="0.35" />
          <path d="M170 405 L120 565 M300 392 L275 565 M440 392 L455 565 M575 402 L625 565" strokeOpacity="0.18" strokeWidth="1.2" />
          {/* Hedgerow curve */}
          <path d="M80 418 C120 392 170 396 205 410 C250 382 310 386 350 404 C410 378 470 384 510 404 C560 386 625 392 700 418" strokeOpacity="0.45" strokeWidth="1.4" />
          {/* Crisp turf edge + grass tufts */}
          <g strokeLinecap="round" strokeOpacity="0.65" strokeWidth="1.4">
            <path d="M110 492 Q400 462 690 492" strokeWidth="2" />
            {Array.from({ length: 24 }).map((_, i) => {
              const x = 125 + i * 23;
              const y = 490 - Math.sin((i / 23) * Math.PI) * 26;
              return <path key={i} d={`M${x} ${y} q -4 -14 -10 -20 M${x} ${y} q 1 -16 4 -24 M${x} ${y} q 7 -12 13 -15`} strokeWidth="1.2" strokeOpacity="0.5" />;
            })}
          </g>
        </g>
      )}

      {motif === 'artificial-grass' && (
        <g stroke="#385747" fill="none" strokeLinecap="round">
          <path d="M110 420 C200 350 600 350 690 420 L735 540 C560 565 240 565 65 540 Z" fill="#A7B8A4" fillOpacity="0.14" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Subtle regular tuft marks */}
          <g strokeOpacity="0.28" strokeWidth="1.1">
            {Array.from({ length: 6 }).map((_, row) =>
              Array.from({ length: 12 }).map((__, col) => {
                const x = 135 + col * 46 + (row % 2) * 20;
                const y = 405 + row * 22;
                return <path key={`${row}-${col}`} d={`M${x} ${y} l -3 -6 M${x + 4} ${y} l 2 -6`} />;
              }),
            )}
          </g>
          {/* Stepping stones */}
          {[
            [300, 492, 34, 11],
            [400, 472, 30, 10],
            [495, 494, 34, 11],
          ].map(([cx, cy, rx, ry], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#FAFAF7" strokeOpacity="0.6" strokeWidth="1.4" />
          ))}
          {/* Ornamental grass border */}
          <g strokeOpacity="0.6" strokeWidth="1.3">
            {[600, 640, 680].map((bx, i) => (
              <g key={i} transform={`translate(${bx}, 400)`}>
                <path d="M0 0 C-4 -35 -22 -52 -34 -62 M0 0 C-2 -45 4 -68 10 -84 M0 0 C12 -34 30 -50 40 -58 M0 0 C-12 -22 -26 -30 -40 -32" />
              </g>
            ))}
          </g>
        </g>
      )}

      {motif === 'hard-landscaping' && (
        <g stroke="#385747" fill="none" strokeLinejoin="round">
          {/* Architectural cross-section with steps, levels and gravel */}
          <path d="M80 480 H260 L340 420 H480 L560 350 H720" strokeOpacity="0.65" strokeWidth="2" />
          <path d="M80 492 H265 L345 432 H485 L565 362 H720" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M80 480 L80 380 H200 L260 480" strokeOpacity="0.35" />
          {/* Retaining wall block lines */}
          {[495, 510].map((y) => <path key={y} d={`M82 ${y} H275`} strokeOpacity="0.2" />)}
          {/* Paving flags */}
          <path d="M90 478 L130 450 H310 L290 480 Z" fill={`url(#${blocksId})`} strokeOpacity="0.3" />
          <rect x="350" y="392" width="116" height="26" fill={`url(#${gravelId})`} strokeOpacity="0.3" />
          {/* Young tree & shrubs */}
          <g strokeLinecap="round" strokeOpacity="0.7" strokeWidth="1.4">
            <path d="M615 350 V246 M615 282 L592 260 M615 270 L640 248" />
            <circle cx="615" cy="232" r="34" fill="#A7B8A4" fillOpacity="0.14" />
            <circle cx="210" cy="422" r="26" fill="#A7B8A4" fillOpacity="0.12" />
          </g>
        </g>
      )}

      {motif === 'team' && (
        <g stroke="#385747" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Olive wreath framing the portrait space */}
          {[1, -1].map((dir) => (
            <g key={dir} transform={`translate(400 310) scale(${dir} 1)`} strokeOpacity="0.6" strokeWidth="1.4">
              <path d="M-32 172 C-108 134 -148 40 -114 -62 C-102 -98 -84 -124 -64 -144" />
              {Array.from({ length: 8 }).map((_, i) => {
                const t = i / 7;
                const y = 150 - t * 260;
                const x = -62 - Math.sin(t * Math.PI) * 56;
                return (
                  <g key={i}>
                    <ellipse cx={x - 20} cy={y - 6} rx="17" ry="5.5" transform={`rotate(${-40 - t * 20} ${x - 20} ${y - 6})`} fill="#A7B8A4" fillOpacity="0.16" />
                    <ellipse cx={x + 18} cy={y - 20} rx="17" ry="5.5" transform={`rotate(${35 + t * 20} ${x + 18} ${y - 20})`} fill="#A7B8A4" fillOpacity="0.16" />
                  </g>
                );
              })}
            </g>
          ))}
          <circle cx="400" cy="300" r="118" strokeOpacity="0.18" strokeDasharray="4 7" strokeWidth="1.2" />
          <path d="M372 448 H428" strokeOpacity="0.35" />
        </g>
      )}

      {motif === 'in-progress' && (
        <g stroke="#385747" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Stakes & string line showing garden setting out */}
          <g strokeOpacity="0.5" strokeWidth="1.4">
            <path d="M170 468 V300 M630 468 V280 M164 312 H176 M624 292 H636" />
            <path d="M170 312 L630 292" strokeDasharray="8 6" />
          </g>
          {/* Half-completed slab grid */}
          <g strokeOpacity="0.45" strokeWidth="1.3">
            <path d="M210 468 L590 468 L680 550 L120 550 Z" fill={`url(#${blocksId})`} />
            <path d="M120 508 L645 505" />
          </g>
          {/* Stacked paving slabs ready to lay */}
          <g strokeOpacity="0.75" strokeWidth="1.5">
            <path d="M96 448 L176 436 L216 448 L136 462 Z" fill="#FAFAF7" />
            <path d="M96 458 L136 472 L216 458 M96 448 V458 M136 462 V472 M216 448 V458" />
          </g>
          {/* Wheelbarrow line sketch */}
          <g strokeOpacity="0.68" strokeWidth="1.6">
            <circle cx="546" cy="436" r="20" />
            <circle cx="546" cy="436" r="5" />
            <path d="M462 360 H576 L556 406 H486 Z M486 406 L546 436 M556 406 L600 428 M462 360 L434 344 M498 406 L490 430 H514" />
          </g>
        </g>
      )}

      {motif === 'before' && (
        <g stroke="#385747" fill="none" strokeLinecap="round">
          {/* Simple bare plot outline — intentionally sparse */}
          <g strokeOpacity="0.35" strokeWidth="1.2">
            <path d="M100 432 C220 416 310 444 430 428 C540 414 620 438 700 426" />
            <path d="M140 468 C250 456 340 478 470 464 C560 454 620 472 680 464" strokeOpacity="0.25" />
            <path d="M170 504 C290 494 420 510 610 500" strokeOpacity="0.2" />
          </g>
          {/* Plain post boundary */}
          <g strokeOpacity="0.32" strokeWidth="1.2">
            <path d="M140 424 V352 M230 422 V352 M320 428 V352 M410 426 V352 M500 420 V352 M590 424 V352" />
            <path d="M132 368 H600 M132 400 H600" />
          </g>
          {/* Single small twig */}
          <path d="M395 428 C392 398 396 378 388 360 M393 396 L410 380" strokeOpacity="0.45" strokeWidth="1.4" />
        </g>
      )}

      {motif === 'after' && (
        <g stroke="#385747" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Lush transformed plot */}
          <path d="M90 424 C200 360 600 360 710 424 L740 530 C560 560 240 560 60 530 Z" fill="#A7B8A4" fillOpacity="0.2" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M220 470 L360 412 H540 L640 470 L560 520 H280 Z" fill="#FAFAF7" fillOpacity="0.8" strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M290 470 H580 M330 442 H560 M400 412 L380 520 M465 412 L465 520" strokeOpacity="0.28" strokeWidth="1" />
          {/* Pergola structure */}
          <g strokeOpacity="0.55" strokeWidth="1.5">
            <path d="M355 412 V278 M535 412 V278 M340 278 H550 M362 266 H560 M355 278 L362 266 M535 278 L560 266" />
          </g>
          {/* Specimen tree & planting */}
          <circle cx="656" cy="332" r="46" fill="#A7B8A4" fillOpacity="0.22" strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M656 424 V366" strokeOpacity="0.7" strokeWidth="1.6" />
          {[180, 230, 590].map((x, i) => (
            <g key={i} transform={`translate(${x} 420)`} strokeOpacity="0.6" strokeWidth="1.3">
              <circle cx="0" cy="-16" r="20" fill="#A7B8A4" fillOpacity="0.18" />
              <path d="M0 0 V-10" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
