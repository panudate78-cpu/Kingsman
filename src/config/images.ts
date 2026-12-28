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
  | 'in-progress';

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
  project01: { main: heroGarden, detail: servicePatio, wide: serviceTurf },
  project02: { main: servicePatio, detail: serviceWalling, wide: serviceDecking },
  project03: { main: serviceDriveway, detail: serviceDriveway, wide: serviceHardLandscaping },
  project04: { main: serviceTurf, detail: serviceArtificialGrass, wide: heroGarden },
  project05: { main: serviceWalling, detail: servicePatio, wide: serviceHardLandscaping },
  project06: { main: serviceHardLandscaping, detail: serviceDecking, wide: heroGarden },
};

const projectImageMap: Record<string, { mainMotif: ImageMotif; detailMotif: ImageMotif; wideMotif: ImageMotif }> = {
  project01: { mainMotif: 'garden', detailMotif: 'patio', wideMotif: 'turf' },
  project02: { mainMotif: 'patio', detailMotif: 'walling', wideMotif: 'decking' },
  project03: { mainMotif: 'driveway', detailMotif: 'driveway', wideMotif: 'hard-landscaping' },
  project04: { mainMotif: 'turf', detailMotif: 'artificial-grass', wideMotif: 'garden' },
  project05: { mainMotif: 'walling', detailMotif: 'patio', wideMotif: 'hard-landscaping' },
  project06: { mainMotif: 'hard-landscaping', detailMotif: 'decking', wideMotif: 'garden' },
};

const builtImages: Record<string, ImageAsset> = { ...imageRegistry };

Object.entries(projectImageMap).forEach(([prefix, motifs]) => {
  const photos = projectPhotos[prefix];
  builtImages[`${prefix}Main`] = photo(photos.main, motifs.mainMotif, '4 / 3', 'Main view of a landscaping project');
  builtImages[`${prefix}Detail`] = photo(photos.detail, motifs.detailMotif, '4 / 3', 'Detail view of a landscaping project');
  builtImages[`${prefix}Wide`] = photo(photos.wide, motifs.wideMotif, '4 / 3', 'Wide view of a landscaping project');
});

export const images: Record<string, ImageAsset> = builtImages;

export function getImage(imageKey: string): ImageAsset {
  return images[imageKey] ?? images.heroMain;
}
