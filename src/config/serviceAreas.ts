/** Service areas shown on the website. */

export interface ServiceAreaEntry {
  id: string;
  name: string;
  note?: string;
}

export const serviceAreasContent = {
  heading: 'Landscaping in Kingston & Surrounding Areas',
  intro:
    'Kingsman Landscaping is based in Kingston, Surrey and helps customers across the surrounding area improve their gardens and outdoor spaces. Get in touch with your postcode to discuss your project.',
  footerSummary: 'Kingston, Surrey and surrounding areas',
};

export const serviceAreas: ServiceAreaEntry[] = [
  {
    id: 'kingston',
    name: 'Kingston, Surrey',
    note: 'Business location',
  },
];
