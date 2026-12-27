/**
 * Reviews & testimonials configuration.
 *
 * RULES FOLLOWED:
 * - No invented testimonials and no fake five-star reviews.
 * - `rating` is deliberately `null` for every review below because individual star
 *   counts and dates could NOT be verified on the live Bark profile page (the live
 *   profile URL returned an automated bot-protection challenge).
 * - Yell's listing explicitly shows "0 Ratings" / "There are no reviews for this
 *   business..." — that verified status is reported honestly, with links to Yell.
 * - The four review texts below were retrieved verbatim, with reviewer names, on
 *   public Bark pages where Kingsman Landscaping's profile appeared directly above
 *   each review (and GALE's review explicitly names Kingsman landscaping).
 *   They are clearly sourced and linked to the exact Bark page where each appeared.
 *   Please re-check them on the live Bark profile before publication.
 */

import { listingUrls } from './business';

export interface ReviewItem {
  id: string;
  text: string;
  author: string;
  source: 'Bark' | 'Yell';
  sourceUrl: string;
  profileUrl: string;
  rating: number | null; // Keep null unless verified on the live listing.
  isPlaceholder: false;
  contextLabel?: string;
}

export const verifiedBarkReviews: ReviewItem[] = [
  {
    id: 'bark-gale',
    text: 'I have my dream garden thanks to Kingsman landscaping. They all worked so hard and I am very grateful. Wonderful team.',
    author: 'GALE',
    source: 'Bark',
    sourceUrl: listingUrls.barkLandscapersBanstead,
    profileUrl: listingUrls.barkProfile,
    rating: null,
    isPlaceholder: false,
    contextLabel: 'Review text indexed on Bark',
  },
  {
    id: 'bark-georgina',
    text: "Fabulous from start to finish. Turned up on time, got straight to work, finished on time, and they informed me throughout. Can't be faulted, definitely recommend - great service.",
    author: 'Georgina Robinson',
    source: 'Bark',
    sourceUrl: listingUrls.barkPatioCoulsdon,
    profileUrl: listingUrls.barkProfile,
    rating: null,
    isPlaceholder: false,
    contextLabel: 'Review text indexed on Bark',
  },
  {
    id: 'bark-joseph',
    text: 'Pleasure to work with. Very pleased with the results Fence/turf/shed base',
    author: 'Joseph',
    source: 'Bark',
    sourceUrl: listingUrls.barkArtificialGrassMitcham,
    profileUrl: listingUrls.barkProfile,
    rating: null,
    isPlaceholder: false,
    contextLabel: 'Review text indexed on Bark',
  },
  {
    id: 'bark-alice',
    text: 'Wonderful work and no hidden costs, very nice gentleman to work with',
    author: 'Alice Seabrook',
    source: 'Bark',
    sourceUrl: listingUrls.barkArtificialGrassSouthCroydon,
    profileUrl: listingUrls.barkProfile,
    rating: null,
    isPlaceholder: false,
    contextLabel: 'Review text indexed on Bark',
  },
];

/** Explicit placeholders for future reviews once genuine content has been confirmed. */
export interface PlaceholderReviewSlot {
  id: string;
  isPlaceholder: true;
  quoteText: string;
  namePlaceholder: string;
  textPlaceholderLabel: string;
  sourcePlaceholder: string;
}

export const reviewPlaceholderSlots: PlaceholderReviewSlot[] = [
  {
    id: 'review-slot-1',
    isPlaceholder: true,
    quoteText: 'Customer review will appear here.',
    namePlaceholder: 'Customer name placeholder',
    textPlaceholderLabel: 'Review text placeholder',
    sourcePlaceholder: 'Review source placeholder',
  },
  {
    id: 'review-slot-2',
    isPlaceholder: true,
    quoteText: 'Customer review will appear here.',
    namePlaceholder: 'Customer name placeholder',
    textPlaceholderLabel: 'Review text placeholder',
    sourcePlaceholder: 'Review source placeholder',
  },
  {
    id: 'review-slot-3',
    isPlaceholder: true,
    quoteText: 'Customer review will appear here.',
    namePlaceholder: 'Customer name placeholder',
    textPlaceholderLabel: 'Review text placeholder',
    sourcePlaceholder: 'Review source placeholder',
  },
];

export const reviewSources = {
  bark: {
    name: 'Bark',
    profileUrl: listingUrls.barkProfile,
    buttonLabel: 'View Kingsman on Bark',
  },
  yell: {
    name: 'Yell',
    profileUrl: listingUrls.yellProfile,
    buttonLabel: 'View Kingsman on Yell',
    verifiedStatusText: '0 Ratings',
    verifiedNotice: 'There are no reviews for this business, be the first to write a review!',
  },
};

/** Statement used for the scroll-triggered gentle blur clearing effect. */
export const reviewStatement =
  'Every garden is personal. When genuine words from customers appear here, they are kept exactly as written and credited to the platform where they were posted.';
