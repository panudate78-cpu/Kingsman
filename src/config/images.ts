/**
 * CENTRAL IMAGE CONFIGURATION — the single place to change site photography.
 *
 * The current photos are ORIGINAL AI-GENERATED DEMO IMAGES, included to make the
 * design easy to preview. They are not photographs of completed Kingsman
 * Landscaping projects. Replace the imported files in src/assets/photos/demo/
 * with your own photos, or point each slot at another image URL.
 *
 * While `src` is empty, <SiteImage imageKey="..." /> renders a designed,
 * clearly labelled placeholder with the correct aspect ratio. To publish a
 * photograph, set `src` (and optionally `webp`, `avif`, `srcSet`,
 * `webpSrcSet`, `avifSrcSet` and `alt`) on its entry below. The layout does not
 * change: images use object-cover inside the same aspect-ratio frame, lazy
 * loading, width/height preservation and descriptive alt text.
 *
 * Projects 01–05 include AI-generated demo before/after pairs. Project 06 and
 * all real comparisons remain empty until you have matched photographs taken
 * from the same viewpoint.
 */

import heroGarden from '../assets/photos/demo/hero-garden.jpg';
import servicePatio from '../assets/photos/demo/service-patio.jpg';
import serviceDriveway from '../assets/photos/demo/service-driveway.jpg';
import serviceWalling from '../assets/photos/demo/service-walling.jpg';
import serviceDecking from '../assets/photos/demo/service-decking.jpg';
import serviceTurf from '../assets/photos/demo/service-turf.jpg';
import serviceArtificialGrass from '../assets/photos/demo/service-artificial-grass.jpg';
import serviceHardLandscaping from '../assets/photos/demo/service-hard-landscaping.jpg';
import team from '../assets/photos/demo/team.jpg';
import workInProgress from '../assets/photos/demo/work-in-progress.jpg';
import project01Before from '../assets/photos/demo/project01-before.jpg';
import project01After from '../assets/photos/demo/project01-after.jpg';
import project02Before from '../assets/photos/demo/project02-before.jpg';
import project02After from '../assets/photos/demo/project02-after.jpg';
import project03Before from '../assets/photos/demo/project03-before.jpg';
import project03After from '../assets/photos/demo/project03-after.jpg';
import project04Before from '../assets/photos/demo/project04-before.jpg';
import project04After from '../assets/photos/demo/project04-after.jpg';
import project05Before from '../assets/photos/demo/project05-before.jpg';
import project05After from '../assets/photos/demo/project05-after.jpg';

export type PlaceholderMotif =
  | 'garden'
  | 'patio'
  | 'driveway'
  | 'walling'
  | 'decking'
  | 'turf'
  | 'artificial-grass'
  | 'hard-landscaping'
  | 'team'
  | 'in-progress'
  | 'before'
  | 'after';

export interface ImageAsset {
  src: string;
  webp?: string;
  avif?: string;
  srcSet?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  sizes?: string;
  alt: string;
  /** Short bracket tag shown on the placeholder, e.g. [ADD PATIO PROJECT PHOTO] */
  tag: string;
  /** Full descriptive placeholder label, e.g. HERO IMAGE – ADD LANDSCAPING PROJECT PHOTO */
  label: string;
  aspect: string;
  motif: PlaceholderMotif;
  /** True for the included AI-generated demo photography. */
  isDemo?: boolean;
}

/** Create a replaceable demo photo slot. */
function photo(
  src: string,
  tag: string,
  label: string,
  motif: PlaceholderMotif,
  aspect: string,
  alt: string,
): ImageAsset {
  return { src, tag, label, motif, aspect, alt, isDemo: true };
}

/** Create an empty slot which shows the designed placeholder plate. */
function ph(
  tag: string,
  label: string,
  motif: PlaceholderMotif,
  aspect: string,
  alt: string,
): ImageAsset {
  return { src: '', tag, label, motif, aspect, alt };
}

export const imageRegistry = {
  heroMain: photo(
    heroGarden,
    '[REPLACE HERO PHOTO]',
    'Demo garden photograph — replace with a Kingsman Landscaping project photo',
    'garden',
    '4 / 3',
    'Demo photograph of a lush landscaped garden with a natural stone patio',
  ),
  heroDetail: photo(
    servicePatio,
    '[REPLACE PATIO DETAIL PHOTO]',
    'Demo patio detail photograph — replace with your own craftsmanship photo',
    'patio',
    '1 / 1',
    'Demo close-up of a landscaped patio and planting',
  ),

  introWork: photo(
    workInProgress,
    '[REPLACE WORK IN PROGRESS PHOTO]',
    'Demo landscaping work in progress — replace with your own site photograph',
    'in-progress',
    '4 / 5',
    'Demo photograph of landscapers installing a patio in a garden',
  ),
  introCompleted: photo(
    heroGarden,
    '[REPLACE COMPLETED GARDEN PHOTO]',
    'Demo completed garden photograph — replace with your own project photo',
    'garden',
    '4 / 3',
    'Demo photograph of a completed landscaped garden',
  ),

  servicePatios: photo(servicePatio, '[REPLACE PATIO PHOTO]', 'Demo patio and patio design photograph', 'patio', '4 / 3', 'Demo patio installation and planting by a landscaped garden'),
  serviceHardLandscaping: photo(serviceHardLandscaping, '[REPLACE LANDSCAPING PHOTO]', 'Demo hard landscaping project photograph', 'hard-landscaping', '4 / 3', 'Demo hard landscaped garden with levels, steps and planting'),
  serviceDriveways: photo(serviceDriveway, '[REPLACE DRIVEWAY PHOTO]', 'Demo driveway and paving photograph', 'driveway', '4 / 3', 'Demo block paving driveway outside a suburban home'),
  serviceBlockPaving: photo(serviceDriveway, '[REPLACE BLOCK PAVING PHOTO]', 'Demo block paving pattern photograph', 'driveway', '4 / 3', 'Demo block paving driveway with a herringbone pattern'),
  serviceWalling: photo(serviceWalling, '[REPLACE GARDEN WALLING PHOTO]', 'Demo garden walling photograph', 'walling', '4 / 3', 'Demo curved natural stone garden wall with planting'),
  serviceDecking: photo(serviceDecking, '[REPLACE DECKING PHOTO]', 'Demo decking area photograph', 'decking', '4 / 3', 'Demo timber decking area with pergola and garden furniture'),
  serviceTurf: photo(serviceTurf, '[REPLACE TURFING PHOTO]', 'Demo freshly laid turf photograph', 'turf', '4 / 3', 'Demo fresh green lawn beside a landscaped patio'),
  serviceArtificialGrass: photo(serviceArtificialGrass, '[REPLACE ARTIFICIAL GRASS PHOTO]', 'Demo artificial grass lawn photograph', 'artificial-grass', '4 / 3', 'Demo family garden with an artificial grass lawn'),

  aboutTeam: photo(
    team,
    '[REPLACE TEAM PHOTO]',
    'Demo landscaping team portrait — replace with your own team photograph',
    'team',
    '4 / 5',
    'Demo portrait of a professional landscaping team in a garden',
  ),
  aboutWorkInProgress: photo(
    workInProgress,
    '[REPLACE WORK IN PROGRESS PHOTO]',
    'Demo landscaping work in progress — replace with your own site photograph',
    'in-progress',
    '4 / 3',
    'Demo landscapers installing a garden patio',
  ),
  aboutCompleted: photo(
    serviceHardLandscaping,
    '[REPLACE COMPLETED GARDEN PHOTO]',
    'Demo completed garden project — replace with your own project photograph',
    'garden',
    '4 / 3',
    'Demo completed hard landscaped garden project',
  ),
};

// Demo photographs for the six gallery layouts. Replace these imports or slot
// values with your own project photography; the galleries update automatically.
const projectDemoPhotos: Record<string, { main: string; detail: string; wide: string }> = {
  project01: { main: heroGarden, detail: servicePatio, wide: project01After },
  project02: { main: servicePatio, detail: serviceWalling, wide: project02After },
  project03: { main: serviceDriveway, detail: serviceDriveway, wide: project03After },
  project04: { main: serviceTurf, detail: serviceArtificialGrass, wide: project04After },
  project05: { main: serviceWalling, detail: servicePatio, wide: project05After },
  project06: { main: serviceHardLandscaping, detail: serviceDecking, wide: heroGarden },
};

// Matched demo pairs for the comparison sliders. Replace these with genuine
// before/after photographs taken from the same position, distance and height.
const projectComparisonPhotos: Record<string, { before: string; after: string }> = {
  project01: { before: project01Before, after: project01After },
  project02: { before: project02Before, after: project02After },
  project03: { before: project03Before, after: project03After },
  project04: { before: project04Before, after: project04After },
  project05: { before: project05Before, after: project05After },
};

// Generate the 6 project galleries (3 photos each) + before/after pairs from a clean table
// so every project supports multiple photographs and a before/after comparison.
interface ProjectImageLabels {
  prefix: string;
  mainTag: string;
  detailTag: string;
  wideTag: string;
  mainMotif: PlaceholderMotif;
  detailMotif: PlaceholderMotif;
  wideMotif: PlaceholderMotif;
}

const projectImageMap: Record<string, ProjectImageLabels> = {
  project01: {
    prefix: 'project01', mainTag: '[REPLACE GARDEN PHOTO]', detailTag: '[REPLACE GARDEN DETAIL PHOTO]', wideTag: '[REPLACE WIDE GARDEN PHOTO]',
    mainMotif: 'garden', detailMotif: 'patio', wideMotif: 'turf',
  },
  project02: {
    prefix: 'project02', mainTag: '[REPLACE PATIO PHOTO]', detailTag: '[REPLACE PAVING DETAIL PHOTO]', wideTag: '[REPLACE PATIO WIDE PHOTO]',
    mainMotif: 'patio', detailMotif: 'walling', wideMotif: 'garden',
  },
  project03: {
    prefix: 'project03', mainTag: '[REPLACE DRIVEWAY PHOTO]', detailTag: '[REPLACE BLOCK PAVING PHOTO]', wideTag: '[REPLACE DRIVEWAY WIDE PHOTO]',
    mainMotif: 'driveway', detailMotif: 'walling', wideMotif: 'hard-landscaping',
  },
  project04: {
    prefix: 'project04', mainTag: '[REPLACE LAWN PHOTO]', detailTag: '[REPLACE GRASS DETAIL PHOTO]', wideTag: '[REPLACE LAWN WIDE PHOTO]',
    mainMotif: 'turf', detailMotif: 'artificial-grass', wideMotif: 'garden',
  },
  project05: {
    prefix: 'project05', mainTag: '[REPLACE WALLING PHOTO]', detailTag: '[REPLACE WALL DETAIL PHOTO]', wideTag: '[REPLACE GARDEN STRUCTURE PHOTO]',
    mainMotif: 'walling', detailMotif: 'patio', wideMotif: 'garden',
  },
  project06: {
    prefix: 'project06', mainTag: '[REPLACE RENOVATION PHOTO]', detailTag: '[REPLACE FEATURE PHOTO]', wideTag: '[REPLACE COMPLETE GARDEN PHOTO]',
    mainMotif: 'hard-landscaping', detailMotif: 'decking', wideMotif: 'garden',
  },
};

const builtImages: Record<string, ImageAsset> = { ...imageRegistry };

Object.values(projectImageMap).forEach(({ prefix, mainTag, detailTag, wideTag, mainMotif, detailMotif, wideMotif }) => {
  const photos = projectDemoPhotos[prefix];
  builtImages[`${prefix}Main`] = photo(photos.main, mainTag, 'Demo project main view photograph', mainMotif, '4 / 3', 'Demo main view of a landscaping project');
  builtImages[`${prefix}Detail`] = photo(photos.detail, detailTag, 'Demo project craftsmanship detail photograph', detailMotif, '4 / 3', 'Demo detail view of a landscaping project');
  builtImages[`${prefix}Wide`] = photo(photos.wide, wideTag, 'Demo project wider garden view photograph', wideMotif, '4 / 3', 'Demo wide view of a landscaping project');
  const comparison = projectComparisonPhotos[prefix];
  builtImages[`${prefix}Before`] = comparison
    ? photo(
        comparison.before,
        '[REPLACE BEFORE PHOTO]',
        'Demo BEFORE – replace with your own matched photograph from the same viewpoint',
        'before',
        '16 / 10',
        'Demo outdoor space before landscaping work',
      )
    : ph(
        '[ADD BEFORE PHOTO]',
        'BEFORE – add your own matched photograph of the garden before work begins',
        'before',
        '16 / 10',
        'Outdoor space before landscaping work',
      );
  builtImages[`${prefix}After`] = comparison
    ? photo(
        comparison.after,
        '[REPLACE AFTER PHOTO]',
        'Demo AFTER – replace with your own matched photograph from the same viewpoint',
        'after',
        '16 / 10',
        'Demo outdoor space after landscaping work',
      )
    : ph(
        '[ADD AFTER PHOTO]',
        'AFTER – add your own matched photograph of the completed project from the same viewpoint',
        'after',
        '16 / 10',
        'Outdoor space after landscaping work',
      );
});

export const images: Record<string, ImageAsset> = builtImages;

export function getImage(imageKey: string): ImageAsset {
  return images[imageKey] ?? images.heroMain;
}
