/** Customer reviews and profile links. */

import { listingUrls } from './business';

export interface ReviewItem {
  id: string;
  text: string;
  author: string;
  source: 'Bark' | 'Yell';
  sourceUrl: string;
  profileUrl: string;
  rating: number | null;
}

export const customerReviews: ReviewItem[] = [
  {
    id: 'bark-gale',
    text: 'I have my dream garden thanks to Kingsman landscaping. They all worked so hard and I am very grateful. Wonderful team.',
    author: 'GALE',
    source: 'Bark',
    sourceUrl: listingUrls.barkLandscapersBanstead,
    profileUrl: listingUrls.barkProfile,
    rating: null,
  },
  {
    id: 'bark-georgina',
    text: "Fabulous from start to finish. Turned up on time, got straight to work, finished on time, and they informed me throughout. Can't be faulted, definitely recommend - great service.",
    author: 'Georgina Robinson',
    source: 'Bark',
    sourceUrl: listingUrls.barkPatioCoulsdon,
    profileUrl: listingUrls.barkProfile,
    rating: null,
  },
  {
    id: 'bark-joseph',
    text: 'Pleasure to work with. Very pleased with the results Fence/turf/shed base',
    author: 'Joseph',
    source: 'Bark',
    sourceUrl: listingUrls.barkArtificialGrassMitcham,
    profileUrl: listingUrls.barkProfile,
    rating: null,
  },
  {
    id: 'bark-alice',
    text: 'Wonderful work and no hidden costs, very nice gentleman to work with',
    author: 'Alice Seabrook',
    source: 'Bark',
    sourceUrl: listingUrls.barkArtificialGrassSouthCroydon,
    profileUrl: listingUrls.barkProfile,
    rating: null,
  },
];

export const reviewProfiles = {
  bark: {
    name: 'Bark',
    profileUrl: listingUrls.barkProfile,
    buttonLabel: 'View Kingsman on Bark',
  },
  yell: {
    name: 'Yell',
    profileUrl: listingUrls.yellProfile,
    buttonLabel: 'View Kingsman on Yell',
  },
};
