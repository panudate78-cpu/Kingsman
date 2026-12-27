/**
 * Service areas — editable list.
 *
 * Only "Kingston, Surrey" is published as a named location (per client brief).
 * Additional surrounding towns are intentionally shown as clearly labelled
 * editable placeholder slots rather than invented radius or town claims.
 *
 * To publish a confirmed town, set `name` and `confirmed: true` on an entry below
 * (e.g. { name: "Example Town", confirmed: true }). It will then display cleanly
 * as a confirmed location without any placeholder label.
 */

export interface ServiceAreaEntry {
  id: string;
  name: string; // Leave blank for placeholder slots
  confirmed: boolean;
  note?: string;
  placeholderLabel?: string;
}

export const serviceAreasContent = {
  heading: 'Landscaping in Kingston & Surrounding Areas',
  intro:
    'Kingsman Landscaping’s business location is Kingston, Surrey. To check whether your garden or driveway is within reach, please get in touch with your postcode — we would rather confirm your area personally than quote a fixed radius that has not been verified.',
  footerSummary: 'Kingston, Surrey and surrounding areas (confirm surrounding towns)',
};

export const serviceAreas: ServiceAreaEntry[] = [
  {
    id: 'kingston',
    name: 'Kingston, Surrey',
    confirmed: true,
    note: 'Business location',
  },
  { id: 'area-02', name: '', confirmed: false, placeholderLabel: '[ADD CONFIRMED TOWN / AREA]' },
  { id: 'area-03', name: '', confirmed: false, placeholderLabel: '[ADD CONFIRMED TOWN / AREA]' },
  { id: 'area-04', name: '', confirmed: false, placeholderLabel: '[ADD CONFIRMED TOWN / AREA]' },
  { id: 'area-05', name: '', confirmed: false, placeholderLabel: '[ADD CONFIRMED TOWN / AREA]' },
  { id: 'area-06', name: '', confirmed: false, placeholderLabel: '[ADD CONFIRMED TOWN / AREA]' },
];
