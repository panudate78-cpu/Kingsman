/**
 * Business facts & contact configuration for Kingsman Landscaping.
 *
 * Only facts verified from the supplied listings (Bark / Yell) or stated by the
 * client brief are published below. Anything else is intentionally left as an
 * editable placeholder. See `verificationNotes` for items to confirm before launch.
 */

export const listingUrls = {
  barkProfile: 'https://www.bark.com/en/gb/company/kingsman-landscaping/MDYw9/',
  yellProfile: 'https://www.yell.com/biz/kingsman-landscaping-sutton-9995839/',
  // Exact public Bark pages where Kingsman Landscaping's listing and indexed reviews appeared:
  barkLandscapersBanstead: 'https://www.bark.com/en/gb/landscaping/surrey/banstead/',
  barkPatioCoulsdon: 'https://www.bark.com/en/gb/patio-services/south-london/coulsdon/',
  barkArtificialGrassMitcham: 'https://www.bark.com/en/gb/artificial-grass-installation/south-london/mitcham/',
  barkArtificialGrassSouthCroydon: 'https://www.bark.com/en/gb/artificial-grass-installation/south-london/south-croydon/',
};

export const business = {
  name: 'Kingsman Landscaping',
  motto: 'Building dreams together',

  /** Business location supplied in the client's brief. */
  location: 'Kingston, Surrey',
  locationShort: 'Kingston, Surrey',
  county: 'Surrey',
  /**
   * Transparency note: the supplied Yell listing's breadcrumb places it under "Landscapers › Sutton".
   * Both are retained here in config so the owner can confirm preferred public wording.
   */
  yellListingArea: 'Sutton, Surrey',

  /** Telephone shown on Kingsman Landscaping's Yell listing cards ("Tel 07800 731347"). */
  phone: '07800 731347',
  phoneHref: 'tel:+447800731347',
  phoneSourceLabel: 'Listed on Yell',
  phoneSourceUrl: listingUrls.yellProfile,

  /** Email is NOT displayed as verified on the supplied Bark/Yell public listings — placeholder used. */
  email: '', // Add confirmed email here, e.g. "name@example.co.uk" — mailto links activate automatically.
  emailPlaceholder: '[ADD EMAIL ADDRESS]',

  /** Services source attribution */
  servicesSourceLabel: 'Yell listing',
  servicesSourceUrl: listingUrls.yellProfile,

  /** Exact "Why Choose Us?" bullets shown on the Yell profile. */
  yellHighlights: ['Made to Measure', 'First Class Service', 'Well Established'] as const,

  /** Exact payment methods shown on Yell. */
  paymentMethods: ['BACS', 'Cash', 'Cheque'] as const,

  /** Opening hours listed on Yell (please confirm they remain current before publication). */
  openingHours: [
    { day: 'Monday', opens: '07:00', closes: '21:30', label: '07:00 – 21:30' },
    { day: 'Tuesday', opens: '06:30', closes: '22:00', label: '06:30 – 22:00' },
    { day: 'Wednesday', opens: '06:30', closes: '21:30', label: '06:30 – 21:30' },
    { day: 'Thursday', opens: '06:30', closes: '21:30', label: '06:30 – 21:30' },
    { day: 'Friday', opens: '06:00', closes: '21:00', label: '06:00 – 21:00' },
    { day: 'Saturday', opens: '06:30', closes: '21:00', label: '06:30 – 21:00' },
    { day: 'Sunday', opens: '06:30', closes: '21:30', label: '06:30 – 21:30' },
  ],

  social: {
    /** Add real profile URLs here to display live social links. */
    links: [
      { label: 'Facebook', shortLabel: 'Facebook', url: '' },
      { label: 'Instagram', shortLabel: 'Instagram', url: '' },
    ],
  },

  /**
   * QUOTATION FORM DELIVERY (IMPORTANT)
   * No email or backend service has been invented here.
   * Set `VITE_ENQUIRY_ENDPOINT` in a `.env` file (or paste a confirmed endpoint URL below)
   * to a real form endpoint (your own server route or a form-delivery provider such as Formspree
   * that you have set up and verified). Until then, the form validates honestly and never
   * pretends to have sent a message.
   */
  enquiry: {
    endpoint: (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined) || '',
    /** Client-side anti-spam settings (server-side checks are ALSO required in production). */
    honeypotField: 'company_website',
    minFillSeconds: 4,
    maxSubmissionsPerWindow: 3,
    rateWindowMinutes: 10,
    maxFiles: 5,
    maxFileSizeMb: 8,
    acceptedFileTypes: 'image/jpeg,image/png,image/webp,image/avif',
  },
};

export const verificationNotes: string[] = [
  'Location wording: the client brief specifies Kingston, Surrey (used across this site). The supplied Yell listing’s directory breadcrumb is under Sutton, Surrey. Confirm preferred public wording with the owner.',
  'Years of experience: the supplied listings state different figures (14 years on Yell, and 20 years in Bark’s indexed summary — while third-party profiles mention 14 or 15). A specific number has deliberately been omitted until the owner confirms one.',
  'Email address: an email address is not confirmed on the public Bark/Yell listing excerpts, so the [ADD EMAIL ADDRESS] placeholder is used and mailto links stay disabled until added in src/config/business.ts.',
  'Telephone number: 07800 731347 appears on Kingsman Landscaping’s Yell search listing cards. Confirm it is the preferred number for website enquiries.',
  'Opening hours & payment methods: taken from the Yell listing (BACS, cash, cheque). Re-confirm before publication.',
  'Qualifications, insurance, accreditations, awards and guarantees: none are published because none were verified on the supplied listings.',
];
