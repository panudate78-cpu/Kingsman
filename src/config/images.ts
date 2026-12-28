/** Central image configuration for site photography. */

import heroGarden from '../assets/photos/hero-garden.jpg';
import servicePatio from '../assets/photos/service-patio.jpg';
import serviceDriveway from '../assets/photos/service-driveway.jpg';
import serviceWalling from '../assets/photos/service-walling.jpg';
import serviceDecking from '../assets/photos/service-decking.jpg';
import serviceTurf from '../assets/photos/service-turf.jpg';
import serviceArtificialGrass from '../assets/photos/service-artificial-grass.jpg';
import serviceHardLandscaping from '../assets/photos/service-hard-landscaping.jpg';
import team from '../assets/photos/team.jpg';
import workInProgress from '../assets/photos/work-in-progress.jpg';
import project01Before from '../assets/photos/project01-before.jpg';
import project01After from '../assets/photos/project01-after.jpg';
import project02Before from '../assets/photos/project02-before.jpg';
import project02After from '../assets/photos/project02-after.jpg';
import project03Before from '../assets/photos/project03-before.jpg';
import project03After from '../assets/photos/project03-after.jpg';
import project04Before from '../assets/photos/project04-before.jpg';
import project04After from '../assets/photos/project04-after.jpg';
import project05Before from '../assets/photos/project05-before.jpg';
import project05After from '../assets/photos/project05-after.jpg';

export type ImageMotif =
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
  aspect: string;
  motif: ImageMotif;
}

function photo(src: string, motif: ImageMotif, aspect: string, alt: string): ImageAsset {
  return { src, motif, aspect, alt };
}

export const imageRegistry = {
  heroMain: photo(heroGarden, 'garden', '4 / 3', 'Lush landscaped garden with a natural stone patio'),
  heroDetail: photo(servicePatio, 'patio', '1 / 1', 'Landscaped patio and planting'),
  introWork: photo(workInProgress, 'in-progress', '4 / 5', 'Landscapers installing a patio in a garden'),
  introCompleted: photo(heroGarden, 'garden', '4 / 3', 'Completed landscaped garden'),
  servicePatios: photo(servicePatio, 'patio', '4 / 3', 'Patio installation and planting by a landscaped garden'),
  serviceHardLandscaping: photo(serviceHardLandscaping, 'hard-landscaping', '4 / 3', 'Hard landscaped garden with levels, steps and planting'),
  serviceDriveways: photo(serviceDriveway, 'driveway', '4 / 3', 'Block paving driveway outside a suburban home'),
  serviceBlockPaving: photo(serviceDriveway, 'driveway', '4 / 3', 'Block paving driveway with a herringbone pattern'),
  serviceWalling: photo(serviceWalling, 'walling', '4 / 3', 'Curved natural stone garden wall with planting'),
  serviceDecking: photo(serviceDecking, 'decking', '4 / 3', 'Timber decking area with pergola and garden furniture'),
  serviceTurf: photo(serviceTurf, 'turf', '4 / 3', 'Fresh green lawn beside a landscaped patio'),
  serviceArtificialGrass: photo(serviceArtificialGrass, 'artificial-grass', '4 / 3', 'Family garden with an artificial grass lawn'),
  aboutTeam: photo(team, 'team', '4 / 5', 'Professional landscaping team in a garden'),
  aboutWorkInProgress: photo(workInProgress, 'in-progress', '4 / 3', 'Landscapers installing a garden patio'),
  aboutCompleted: photo(serviceHardLandscaping, 'garden', '4 / 3', 'Completed hard landscaped garden project'),
};

const projectPhotos: Record<string, { main: string; detail: string; wide: string }> = {
  project01: { main: heroGarden, detail: servicePatio, wide: project01After },
  project02: { main: servicePatio, detail: serviceWalling, wide: project02After },
  project03: { main: serviceDriveway, detail: serviceDriveway, wide: project03After },
  project04: { main: serviceTurf, detail: serviceArtificialGrass, wide: project04After },
  project05: { main: serviceWalling, detail: servicePatio, wide: project05After },
  project06: { main: serviceHardLandscaping, detail: serviceDecking, wide: heroGarden },
};

const projectComparisonPhotos: Record<string, { before: string; after: string }> = {
  project01: { before: project01Before, after: project01After },
  project02: { before: project02Before, after: project02After },
  project03: { before: project03Before, after: project03After },
  project04: { before: project04Before, after: project04After },
  project05: { before: project05Before, after: project05After },
  project06: { before: workInProgress, after: heroGarden },
};

const projectImageMap: Record<string, { mainMotif: ImageMotif; detailMotif: ImageMotif; wideMotif: ImageMotif }> = {
  project01: { mainMotif: 'garden', detailMotif: 'patio', wideMotif: 'turf' },
  project02: { mainMotif: 'patio', detailMotif: 'walling', wideMotif: 'garden' },
  project03: { mainMotif: 'driveway', detailMotif: 'walling', wideMotif: 'hard-landscaping' },
  project04: { mainMotif: 'turf', detailMotif: 'artificial-grass', wideMotif: 'garden' },
  project05: { mainMotif: 'walling', detailMotif: 'patio', wideMotif: 'garden' },
  project06: { mainMotif: 'hard-landscaping', detailMotif: 'decking', wideMotif: 'garden' },
};

const builtImages: Record<string, ImageAsset> = { ...imageRegistry };

Object.entries(projectImageMap).forEach(([prefix, motifs]) => {
  const photos = projectPhotos[prefix];
  builtImages[`${prefix}Main`] = photo(photos.main, motifs.mainMotif, '4 / 3', 'Main view of a landscaping project');
  builtImages[`${prefix}Detail`] = photo(photos.detail, motifs.detailMotif, '4 / 3', 'Detail view of a landscaping project');
  builtImages[`${prefix}Wide`] = photo(photos.wide, motifs.wideMotif, '4 / 3', 'Wide view of a landscaping project');
  const comparison = projectComparisonPhotos[prefix];
  builtImages[`${prefix}Before`] = photo(comparison.before, 'before', '16 / 10', 'Outdoor space before landscaping work');
  builtImages[`${prefix}After`] = photo(comparison.after, 'after', '16 / 10', 'Outdoor space after landscaping work');
});

export const images: Record<string, ImageAsset> = builtImages;

/** Required disclosure for the generated photography used in site previews. */
export const photographyDisclosure = 'AI-generated preview photography — not verified as completed Kingsman Landscaping projects.';

export function getImage(imageKey: string): ImageAsset {
  return images[imageKey] ?? images.heroMain;
}
