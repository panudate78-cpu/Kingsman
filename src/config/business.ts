/** Business details, contact information and quotation form configuration. */

export const listingUrls = {
  barkProfile: 'https://www.bark.com/en/gb/company/kingsman-landscaping/MDYw9/',
  yellProfile: 'https://www.yell.com/biz/kingsman-landscaping-sutton-9995839/',
  barkLandscapersBanstead: 'https://www.bark.com/en/gb/landscaping/surrey/banstead/',
  barkPatioCoulsdon: 'https://www.bark.com/en/gb/patio-services/south-london/coulsdon/',
  barkArtificialGrassMitcham: 'https://www.bark.com/en/gb/artificial-grass-installation/south-london/mitcham/',
  barkArtificialGrassSouthCroydon: 'https://www.bark.com/en/gb/artificial-grass-installation/south-london/south-croydon/',
};

export const business = {
  name: 'Kingsman Landscaping',
  motto: 'Building dreams together',

  location: 'Kingston, Surrey',
  locationShort: 'Kingston, Surrey',
  county: 'Surrey',

  phone: '07800 731347',
  phoneHref: 'tel:+447800731347',

  email: '',

  approachHighlights: ['Made to Measure', 'First Class Service', 'Well Established'] as const,
  paymentMethods: ['BACS', 'Cash', 'Cheque'] as const,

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
    links: [
      { label: 'Facebook', shortLabel: 'Facebook', url: '' },
      { label: 'Instagram', shortLabel: 'Instagram', url: '' },
    ],
  },

  enquiry: {
    endpoint: (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined) || '',
    honeypotField: 'company_website',
    minFillSeconds: 4,
    maxSubmissionsPerWindow: 3,
    rateWindowMinutes: 10,
    maxFiles: 5,
    maxFileSizeMb: 8,
    acceptedFileTypes: 'image/jpeg,image/png,image/webp,image/avif',
  },
};
