/** Central site, navigation and SEO configuration. */

export const siteConfig = {
  name: 'Kingsman Landscaping',
  siteUrl: 'https://kingsmanlandscaping.co.uk',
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

export interface ServiceSeoInput {
  slug: string;
  title: string;
  shortDescription: string;
}

export function getServicePageMeta(service: ServiceSeoInput): PageMeta {
  return {
    path: `/services/${service.slug}`,
    title: `${service.title} in Kingston, Surrey | Kingsman Landscaping`,
    description: `${service.shortDescription} Free, no-obligation quotes in Kingston, Surrey.`,
  };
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
      'Explore landscaping services from Kingsman Landscaping in Kingston, Surrey: patios, hard landscaping, driveways, block paving, decking and turfing.',
  },
  projects: {
    path: '/projects',
    title: 'Our Landscaping Projects | Kingsman Landscaping, Kingston',
    description:
      'Explore garden, patio and driveway galleries and before-and-after comparisons from Kingsman Landscaping in Kingston, Surrey.',
  },
  reviews: {
    path: '/reviews',
    title: 'Customer Reviews | Kingsman Landscaping, Kingston',
    description:
      'Read customer reviews from Kingsman Landscaping in Kingston, Surrey and find out more about our landscaping service.',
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
