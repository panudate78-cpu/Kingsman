/** Projects, gallery categories and filter configuration. */

export type ProjectCategory = 'gardens' | 'patios' | 'driveways' | 'fencing' | 'other';

export interface ProjectFilterDef {
  id: ProjectCategory | 'all';
  label: string;
}

export const visibleProjectFilters: ProjectFilterDef[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'gardens', label: 'Gardens' },
  { id: 'patios', label: 'Patios' },
  { id: 'driveways', label: 'Driveways' },
  { id: 'other', label: 'Other' },
];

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
  categories: ProjectCategory[];
  serviceSlugs: string[];
  summary: string;
  imageKeys: string[];
  beforeKey: string;
  afterKey: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Garden Transformation',
    categories: ['gardens'],
    serviceSlugs: ['hard-landscaping', 'turfing'],
    summary: 'Garden transformations with carefully planned planting and hard landscaping.',
    imageKeys: ['project01Main', 'project01Detail', 'project01Wide'],
    beforeKey: 'project01Before',
    afterKey: 'project01After',
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Patio Installation',
    categories: ['patios'],
    serviceSlugs: ['patios'],
    summary: 'Patio installations designed around your space and garden.',
    imageKeys: ['project02Main', 'project02Detail', 'project02Wide'],
    beforeKey: 'project02Before',
    afterKey: 'project02After',
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Driveway Project',
    categories: ['driveways'],
    serviceSlugs: ['paving-driveways', 'block-paving'],
    summary: 'Paving and driveways with durable finishes and considered detailing.',
    imageKeys: ['project03Main', 'project03Detail', 'project03Wide'],
    beforeKey: 'project03Before',
    afterKey: 'project03After',
  },
  {
    id: 'project-04',
    number: '04',
    title: 'Garden Landscaping',
    categories: ['gardens'],
    serviceSlugs: ['hard-landscaping', 'turfing'],
    summary: 'Lawn and garden landscaping shaped around the way you use your space.',
    imageKeys: ['project04Main', 'project04Detail', 'project04Wide'],
    beforeKey: 'project04Before',
    afterKey: 'project04After',
  },
  {
    id: 'project-05',
    number: '05',
    title: 'Garden Walling & Structure',
    categories: ['other', 'gardens'],
    serviceSlugs: ['garden-walling', 'hard-landscaping'],
    summary: 'Garden walling and structures that add shape, texture and character.',
    imageKeys: ['project05Main', 'project05Detail', 'project05Wide'],
    beforeKey: 'project05Before',
    afterKey: 'project05After',
  },
  {
    id: 'project-06',
    number: '06',
    title: 'Complete Garden Renovation',
    categories: ['gardens', 'other'],
    serviceSlugs: ['hard-landscaping', 'patios', 'turfing'],
    summary: 'Complete garden renovations bringing together hard landscaping, lawns and planting.',
    imageKeys: ['project06Main', 'project06Detail', 'project06Wide'],
    beforeKey: 'project06Before',
    afterKey: 'project06After',
  },
];
