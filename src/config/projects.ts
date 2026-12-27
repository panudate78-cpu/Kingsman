/**
 * Projects & gallery filter configuration.
 *
 * IMPORTANT: No completed-project photographs have been supplied yet.
 * The six entries below are CLEARLY LABELLED ILLUSTRATIVE PLACEHOLDERS — they are
 * category examples to demonstrate layout and are NOT claims of completed work.
 *
 * The suggested "Fencing" filter from the brief is intentionally disabled because
 * fencing is not listed among Kingsman Landscaping's services on Yell. Only
 * filters whose `confirmed` flag is true appear publicly. Set confirmed: true
 * ONLY once that category is confirmed by the business.
 */

export type ProjectCategory = 'gardens' | 'patios' | 'driveways' | 'fencing' | 'other';

export interface ProjectFilterDef {
  id: ProjectCategory | 'all';
  label: string;
  confirmed: boolean;
}

export const allProjectFilters: ProjectFilterDef[] = [
  { id: 'all', label: 'All Projects', confirmed: true },
  { id: 'gardens', label: 'Gardens', confirmed: true }, // Yell: Hard Landscaping / Turfing / Landscapers
  { id: 'patios', label: 'Patios', confirmed: true }, // Yell: Patios / Patio Design
  { id: 'driveways', label: 'Driveways', confirmed: true }, // Yell: Paving and Driveways / Block Paving
  { id: 'fencing', label: 'Fencing', confirmed: false }, // NOT confirmed on supplied Yell service list
  { id: 'other', label: 'Other', confirmed: true }, // Walling, decking, artificial grass etc.
];

export const visibleProjectFilters = allProjectFilters.filter((f) => f.confirmed);

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  gardens: 'Gardens',
  patios: 'Patios',
  driveways: 'Driveways',
  fencing: 'Fencing',
  other: 'Other',
};

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  /** True until real photographs and details from a completed project are added. */
  isPlaceholder: true;
  categories: ProjectCategory[];
  serviceSlugs: string[];
  summary: string;
  /** Up to several photographs per project — all defined centrally in images.ts */
  imageKeys: string[];
  beforeKey: string;
  afterKey: string;
  locationNote: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Garden Transformation',
    isPlaceholder: true,
    categories: ['gardens'],
    serviceSlugs: ['hard-landscaping', 'turfing'],
    summary: 'Illustrative placeholder layout for a full garden transformation — replace with your own project story and photos.',
    imageKeys: ['project01Main', 'project01Detail', 'project01Wide'],
    beforeKey: 'project01Before',
    afterKey: 'project01After',
    locationNote: '[ADD PROJECT LOCATION]',
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Patio Installation',
    isPlaceholder: true,
    categories: ['patios'],
    serviceSlugs: ['patios'],
    summary: 'Illustrative placeholder layout for patio design and installation photography and project notes.',
    imageKeys: ['project02Main', 'project02Detail', 'project02Wide'],
    beforeKey: 'project02Before',
    afterKey: 'project02After',
    locationNote: '[ADD PROJECT LOCATION]',
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Driveway Project',
    isPlaceholder: true,
    categories: ['driveways'],
    serviceSlugs: ['paving-driveways', 'block-paving'],
    summary: 'Illustrative placeholder layout for paving and driveway work — add photographs and materials used.',
    imageKeys: ['project03Main', 'project03Detail', 'project03Wide'],
    beforeKey: 'project03Before',
    afterKey: 'project03After',
    locationNote: '[ADD PROJECT LOCATION]',
  },
  {
    id: 'project-04',
    number: '04',
    title: 'Garden Landscaping',
    isPlaceholder: true,
    categories: ['gardens'],
    serviceSlugs: ['hard-landscaping', 'turfing'],
    summary: 'Illustrative placeholder layout for lawn, turfing and garden landscaping work to be showcased here.',
    imageKeys: ['project04Main', 'project04Detail', 'project04Wide'],
    beforeKey: 'project04Before',
    afterKey: 'project04After',
    locationNote: '[ADD PROJECT LOCATION]',
  },
  {
    id: 'project-05',
    number: '05',
    // Brief suggested "Fencing Installation" as an example; replaced with a verified Yell service
    // (Garden Walling) so no unconfirmed service is implied. Edit title freely once confirmed.
    title: 'Garden Walling & Structure',
    isPlaceholder: true,
    categories: ['other', 'gardens'],
    serviceSlugs: ['garden-walling', 'hard-landscaping'],
    summary: 'Illustrative placeholder slot for garden walling and hard landscaping photography (Yell-listed service).',
    imageKeys: ['project05Main', 'project05Detail', 'project05Wide'],
    beforeKey: 'project05Before',
    afterKey: 'project05After',
    locationNote: '[ADD PROJECT LOCATION]',
  },
  {
    id: 'project-06',
    number: '06',
    title: 'Complete Garden Renovation',
    isPlaceholder: true,
    categories: ['gardens', 'other'],
    serviceSlugs: ['hard-landscaping', 'patios', 'turfing'],
    summary: 'Illustrative placeholder layout for a multi-feature garden project combining hard landscaping and lawns.',
    imageKeys: ['project06Main', 'project06Detail', 'project06Wide'],
    beforeKey: 'project06Before',
    afterKey: 'project06After',
    locationNote: '[ADD PROJECT LOCATION]',
  },
];
