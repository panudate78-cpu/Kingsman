/**
 * CENTRAL IMAGE CONFIGURATION — single place to add real photographs.
 *
 * While `src` is empty, <SiteImage imageKey="..." /> renders a designed, clearly
 * labelled placeholder with a bespoke botanical line drawing, correct aspect
 * ratio and consistent sizing.
 *
 * To publish a photograph, set `src` (and optionally `webp`, `avif`, `srcSet`,
 * `webpSrcSet`, `avifSrcSet` and `alt`) on its entry below. The layout does not
 * change: images use object-cover inside the same aspect-ratio frame, lazy loading,
 * width/height preservation and descriptive alt text.
 *
 * See public/images/README.txt and README.md for full instructions.
 */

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
}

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
  heroMain: ph(
    '[ADD HERO IMAGE]',
    'HERO IMAGE – ADD LANDSCAPING PROJECT PHOTO',
    'garden',
    '4 / 3',
    'Featured Kingsman Landscaping garden project photograph',
  ),
  heroDetail: ph(
    '[ADD PATIO DETAIL PHOTO]',
    'Detail photograph of finished patio or garden craftsmanship',
    'patio',
    '1 / 1',
    'Close-up detail of Kingsman Landscaping workmanship',
  ),

  introWork: ph(
    '[ADD WORK IN PROGRESS PHOTO]',
    'Landscaping work in progress photograph',
    'in-progress',
    '4 / 5',
    'Kingsman Landscaping team carrying out landscaping work in a garden',
  ),
  introCompleted: ph(
    '[ADD COMPLETED GARDEN PHOTO]',
    'Completed garden project photograph',
    'garden',
    '4 / 3',
    'Completed garden landscaped by Kingsman Landscaping',
  ),

  servicePatios: ph('[ADD PATIO PHOTO]', 'Patio and patio design photograph', 'patio', '4 / 3', 'Patio installation and design by Kingsman Landscaping'),
  serviceHardLandscaping: ph('[ADD LANDSCAPING PHOTO]', 'Hard landscaping project photograph', 'hard-landscaping', '4 / 3', 'Hard landscaping features and garden levels by Kingsman Landscaping'),
  serviceDriveways: ph('[ADD DRIVEWAY PHOTO]', 'Driveway and paving photograph', 'driveway', '4 / 3', 'Paving and driveway work by Kingsman Landscaping'),
  serviceBlockPaving: ph('[ADD BLOCK PAVING PHOTO]', 'Block paving pattern photograph', 'driveway', '4 / 3', 'Block paving driveway or path by Kingsman Landscaping'),
  serviceWalling: ph('[ADD GARDEN WALLING PHOTO]', 'Garden walling photograph', 'walling', '4 / 3', 'Garden walling built by Kingsman Landscaping'),
  serviceDecking: ph('[ADD DECKING PHOTO]', 'Decking area photograph', 'decking', '4 / 3', 'Garden decking installation by Kingsman Landscaping'),
  serviceTurf: ph('[ADD TURFING PHOTO]', 'Freshly laid turf photograph', 'turf', '4 / 3', 'New lawn turfing by Kingsman Landscaping'),
  serviceArtificialGrass: ph('[ADD ARTIFICIAL GRASS PHOTO]', 'Artificial grass lawn photograph', 'artificial-grass', '4 / 3', 'Artificial grass lawn installed by Kingsman Landscaping'),

  aboutTeam: ph('[ADD TEAM PHOTO]', 'Team photograph of Kingsman Landscaping', 'team', '4 / 5', 'The Kingsman Landscaping team'),
  aboutWorkInProgress: ph('[ADD WORK IN PROGRESS PHOTO]', 'Landscaping work in progress', 'in-progress', '4 / 3', 'Kingsman Landscaping work in progress on site'),
  aboutCompleted: ph('[ADD COMPLETED GARDEN PHOTO]', 'Completed garden project', 'garden', '4 / 3', 'Finished garden project by Kingsman Landscaping'),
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
    prefix: 'project01', mainTag: '[ADD GARDEN PHOTO]', detailTag: '[ADD GARDEN DETAIL PHOTO]', wideTag: '[ADD WIDE GARDEN PHOTO]',
    mainMotif: 'garden', detailMotif: 'patio', wideMotif: 'turf',
  },
  project02: {
    prefix: 'project02', mainTag: '[ADD PATIO PHOTO]', detailTag: '[ADD PAVING DETAIL PHOTO]', wideTag: '[ADD PATIO WIDE PHOTO]',
    mainMotif: 'patio', detailMotif: 'walling', wideMotif: 'garden',
  },
  project03: {
    prefix: 'project03', mainTag: '[ADD DRIVEWAY PHOTO]', detailTag: '[ADD BLOCK PAVING PHOTO]', wideTag: '[ADD DRIVEWAY WIDE PHOTO]',
    mainMotif: 'driveway', detailMotif: 'walling', wideMotif: 'hard-landscaping',
  },
  project04: {
    prefix: 'project04', mainTag: '[ADD LAWN PHOTO]', detailTag: '[ADD GRASS DETAIL PHOTO]', wideTag: '[ADD LAWN WIDE PHOTO]',
    mainMotif: 'turf', detailMotif: 'artificial-grass', wideMotif: 'garden',
  },
  project05: {
    prefix: 'project05', mainTag: '[ADD WALLING PHOTO]', detailTag: '[ADD WALL DETAIL PHOTO]', wideTag: '[ADD GARDEN STRUCTURE PHOTO]',
    mainMotif: 'walling', detailMotif: 'patio', wideMotif: 'garden',
  },
  project06: {
    prefix: 'project06', mainTag: '[ADD RENOVATION PHOTO]', detailTag: '[ADD FEATURE PHOTO]', wideTag: '[ADD COMPLETE GARDEN PHOTO]',
    mainMotif: 'hard-landscaping', detailMotif: 'decking', wideMotif: 'garden',
  },
};

const builtImages: Record<string, ImageAsset> = { ...imageRegistry };

Object.values(projectImageMap).forEach(({ prefix, mainTag, detailTag, wideTag, mainMotif, detailMotif, wideMotif }) => {
  builtImages[`${prefix}Main`] = ph(mainTag, `Project main view photograph`, mainMotif, '4 / 3', 'Main view of landscaping project');
  builtImages[`${prefix}Detail`] = ph(detailTag, `Project craftsmanship detail photograph`, detailMotif, '4 / 3', 'Detail view of landscaping project');
  builtImages[`${prefix}Wide`] = ph(wideTag, `Project wider garden view photograph`, wideMotif, '4 / 3', 'Wide view of landscaping project');
  builtImages[`${prefix}Before`] = ph(
    '[ADD BEFORE PHOTO]',
    'BEFORE – photograph of the garden before work begins',
    'before',
    '16 / 10',
    'Outdoor space before landscaping work',
  );
  builtImages[`${prefix}After`] = ph(
    '[ADD AFTER PHOTO]',
    'AFTER – photograph of the completed landscaping project from a matching viewpoint',
    'after',
    '16 / 10',
    'Outdoor space after landscaping work',
  );
});

export const images: Record<string, ImageAsset> = builtImages;

export function getImage(imageKey: string): ImageAsset {
  return images[imageKey] ?? images.heroMain;
}
