/**
 * Central site, navigation and SEO configuration.
 * Set `siteUrl` to the confirmed production domain (e.g. "https://www.example.co.uk")
 * once the domain has been confirmed — do not invent one.
 */

export const siteConfig = {
  name: 'Kingsman Landscaping',
  // Leave blank until a production domain is confirmed. Canonicals then use window.location.origin.
  siteUrl: '',
  locale: 'en_GB',
  country: 'GB',
  defaultOgImagePath: '/images/og-cover.jpg',
  storageKeys: {
    cookieConsent: 'kingsman_cookie_consent_v1',
    rateLimit: 'kingsman_enquiry_rate_v1',
  },
};

export interface NavItem {
  label: string;
  to: string;
}

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const pageMeta: Record<string, PageMeta> = {
  home: {
    path: '/',
    title: 'Kingsman Landscaping | Landscapers in Kingston, Surrey',
    description:
      'Kingsman Landscaping in Kingston, Surrey — patios, driveways, block paving, garden walling, decking and turfing. Free no-obligation quotes.',
  },
  about: {
    path: '/about',
    title: 'About Kingsman Landscaping | Kingston, Surrey Landscapers',
    description:
      'Learn about Kingsman Landscaping in Kingston, Surrey — made-to-measure landscaping, quality workmanship and free no-obligation quotes.',
  },
  services: {
    path: '/services',
    title: 'Landscaping Services in Kingston | Kingsman Landscaping',
    description:
      'Explore Yell-listed services from Kingsman Landscaping in Kingston, Surrey: patios, hard landscaping, driveways, block paving, decking and turfing.',
  },
  projects: {
    path: '/projects',
    title: 'Our Landscaping Projects | Kingsman Landscaping, Kingston',
    description:
      'Explore garden, patio and driveway gallery layouts and before-and-after comparisons from Kingsman Landscaping in Kingston, Surrey.',
  },
  reviews: {
    path: '/reviews',
    title: 'Customer Reviews | Kingsman Landscaping, Kingston',
    description:
      'Read review texts attributed to Kingsman Landscaping on Bark, see our verified 0-rating Yell status and links to our official listings.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Kingsman Landscaping | Free Landscaping Quote in Kingston',
    description:
      'Contact Kingsman Landscaping in Kingston, Surrey to discuss your garden or patio project and request a free quote. Call 07800 731347.',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | Kingsman Landscaping',
    description: 'Privacy policy explaining how Kingsman Landscaping handles personal information submitted through enquiries.',
  },
  cookies: {
    path: '/cookie-policy',
    title: 'Cookie Policy | Kingsman Landscaping',
    description: 'Information about cookies and local browser storage used on the Kingsman Landscaping website.',
  },
};
