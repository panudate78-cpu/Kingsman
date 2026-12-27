/**
 * Services configuration.
 *
 * Kingsman Landscaping's Yell profile lists these 9 service keywords:
 *   Artificial Grass, Decking, Patio Design, Patios, Paving and Driveways,
 *   Turfing Services, Hard Landscaping, Block Paving, Garden Walling.
 * They are presented below as 8 service cards ("Patios" and "Patio Design" are
 * grouped together) so every listed service is represented and traceable.
 *
 * Unverified categories (e.g. fencing & gates, garden maintenance) are NOT
 * presented as confirmed services. `unconfirmedServiceSuggestions` at the bottom
 * is kept for reference only and is never rendered as a confirmed service.
 */

export type ServiceIconKey =
  | 'patio'
  | 'landscape'
  | 'driveway'
  | 'blocks'
  | 'wall'
  | 'decking'
  | 'turf'
  | 'grass';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  yellTerms: string[];
  confirmedOnYell: true;
  icon: ServiceIconKey;
  imageKey: string;
  category: 'patios' | 'driveways' | 'gardens' | 'other';
  shortDescription: string;
  detailParagraphs: string[];
  discussionPoints: string[];
}

export const services: ServiceItem[] = [
  {
    id: 'patios',
    slug: 'patios',
    title: 'Patios & Patio Design',
    yellTerms: ['Patios', 'Patio Design'],
    confirmedOnYell: true,
    icon: 'patio',
    imageKey: 'servicePatios',
    category: 'patios',
    shortDescription:
      'Patios and patio layouts shaped around how you want to sit, dine and spend time outdoors.',
    detailParagraphs: [
      'A well-planned patio gives a garden a natural focal point — somewhere to gather, eat outside or simply enjoy a quiet corner. Kingsman Landscaping’s Yell listing includes both Patios and Patio Design.',
      'Share how you would like to use the space, the approximate size and any ideas you have for layout and finish. Every quote is discussed around your garden and requirements rather than a one-size-fits-all package.',
    ],
    discussionPoints: [
      'Approximate patio dimensions and preferred position in the garden',
      'How the patio connects to your house, lawn or paths',
      'Paving colours, patterns and finishes you like',
      'Access to the garden and preferred timescales',
    ],
    // related project category: 'patios'
  } as ServiceItem,
  {
    id: 'hard-landscaping',
    slug: 'hard-landscaping',
    title: 'Hard Landscaping',
    yellTerms: ['Hard Landscaping'],
    confirmedOnYell: true,
    icon: 'landscape',
    imageKey: 'serviceHardLandscaping',
    category: 'gardens',
    shortDescription:
      'Structural garden work that brings together levels, surfaces and defined outdoor areas.',
    detailParagraphs: [
      'Hard landscaping forms the structure of an outdoor space — the paved areas, levels, edging and built elements around which planting and lawns sit. Hard Landscaping is listed on Kingsman Landscaping’s Yell profile.',
      'Whether you are refreshing part of a garden or planning a broader change of layout, an initial conversation helps establish what is needed, in what order, and what suits your space.',
    ],
    discussionPoints: [
      'Which areas of the garden you would like to change',
      'Slopes, levels or drainage concerns to look at together',
      'Existing features you would like to keep or remove',
      'Materials and styles you have in mind',
    ],
  },
  {
    id: 'paving-driveways',
    slug: 'paving-driveways',
    title: 'Paving & Driveways',
    yellTerms: ['Paving and Driveways'],
    confirmedOnYell: true,
    icon: 'driveway',
    imageKey: 'serviceDriveways',
    category: 'driveways',
    shortDescription:
      'Paving and driveway work to refresh kerb appeal and create practical access to your property.',
    detailParagraphs: [
      'Paving and driveways are key parts of how a home looks and functions from the street and throughout the year. Kingsman Landscaping’s listing describes helping customers build their ideal “garden/ driveway” and lists Paving and Driveways on Yell.',
      'Tell us about the size of the area, how you use your driveway and the finish you prefer. Photographs of the current driveway or paved area are helpful to include with your enquiry.',
    ],
    discussionPoints: [
      'Rough measurements and vehicle access requirements',
      'Preferred paving style, edging and layout',
      'Existing surface condition and garden connections',
      'Your ideal timeframe for the work',
    ],
  },
  {
    id: 'block-paving',
    slug: 'block-paving',
    title: 'Block Paving',
    yellTerms: ['Block Paving'],
    confirmedOnYell: true,
    icon: 'blocks',
    imageKey: 'serviceBlockPaving',
    category: 'driveways',
    shortDescription:
      'Block paving options for driveways, pathways and patios with a range of laying patterns.',
    detailParagraphs: [
      'Block paving is a classic choice for driveways, paths and paved areas, offering a wide choice of colours and laying patterns. Block Paving is specifically listed among Kingsman Landscaping’s services on Yell.',
      'Request a free, no-obligation quote to discuss patterns, borders and how block paving might work alongside the rest of your garden design.',
    ],
    discussionPoints: [
      'Area to be paved (driveway, path or patio)',
      'Preferred block colours and laying pattern',
      'Border details, steps or edging ideas',
      'Drainage considerations on site',
    ],
  },
  {
    id: 'garden-walling',
    slug: 'garden-walling',
    title: 'Garden Walling',
    yellTerms: ['Garden Walling'],
    confirmedOnYell: true,
    icon: 'wall',
    imageKey: 'serviceWalling',
    category: 'other',
    shortDescription:
      'Garden walls and brickwork features that add definition, structure and character.',
    detailParagraphs: [
      'Garden walls can frame a patio, define borders, help shape changes in level or create a backdrop for planting. Garden Walling is listed on Kingsman Landscaping’s Yell profile.',
      'Include rough lengths and heights where you know them, and photographs of the area, so your enquiry gives a clear starting point for a conversation and quotation.',
    ],
    discussionPoints: [
      'Approximate length, height and position of walls',
      'Purpose of the wall (border, raised area, privacy or feature)',
      'Style and finish that suits your home and garden',
      'Site access and nearby planting',
    ],
  },
  {
    id: 'decking',
    slug: 'decking',
    title: 'Decking',
    yellTerms: ['Decking'],
    confirmedOnYell: true,
    icon: 'decking',
    imageKey: 'serviceDecking',
    category: 'patios',
    shortDescription:
      'Decked seating and entertaining areas for a comfortable connection with your garden.',
    detailParagraphs: [
      'Decking can create a warm, level area for outdoor furniture and planting, particularly where a garden sits above or alongside a lawn. Decking is one of the services listed on Yell for Kingsman Landscaping.',
      'Let us know where you are considering decking, roughly how large you would like it to be and how it will connect with the rest of your outdoor space.',
    ],
    discussionPoints: [
      'Size and shape of the proposed deck area',
      'Preferred position relative to doors, sun and shade',
      'Steps, edging or transitions to lawn and paths',
      'Surrounding plants, trees or existing levels',
    ],
  },
  {
    id: 'turfing',
    slug: 'turfing',
    title: 'Turfing Services',
    yellTerms: ['Turfing Services'],
    confirmedOnYell: true,
    icon: 'turf',
    imageKey: 'serviceTurf',
    category: 'gardens',
    shortDescription:
      'Fresh turf to give tired or newly landscaped gardens a clean, green finish.',
    detailParagraphs: [
      'A new lawn can transform how finished and welcoming a garden feels, tying together patios, borders and paths. Turfing Services are listed on Kingsman Landscaping’s Yell profile.',
      'New turf is often planned alongside patios or garden reshaping so that levels and edges meet neatly. Mention any wider work you are considering when requesting your quote.',
    ],
    discussionPoints: [
      'Approximate area of lawn to be turfed',
      'Current lawn condition and access to the garden',
      'Whether it forms part of a wider garden refresh',
      'Preferred timing and aftercare questions',
    ],
  },
  {
    id: 'artificial-grass',
    slug: 'artificial-grass',
    title: 'Artificial Grass',
    yellTerms: ['Artificial Grass'],
    confirmedOnYell: true,
    icon: 'grass',
    imageKey: 'serviceArtificialGrass',
    category: 'other',
    shortDescription:
      'Artificial grass installation for gardens that stay green and tidy with less upkeep.',
    detailParagraphs: [
      'Artificial grass is a popular option for homeowners looking for a consistently green, usable lawn area. Artificial Grass is listed on Kingsman Landscaping’s Yell profile and Kingsman Landscaping also appears in Bark’s Artificial Grass Installers categories.',
      'Discuss the shape and size of your space, how the lawn is used and how edges meet patios, paths or borders to find the right approach for your garden.',
    ],
    discussionPoints: [
      'Measurements and shape of the proposed area',
      'Whether children, pets or garden furniture will use it',
      'Drainage and levels of the existing area',
      'Borders, edging or planting alongside the lawn',
    ],
  },
];

/**
 * Reference only — NOT rendered as confirmed services.
 * These appeared in the brief's suggestion list or third-party directories, but are
 * not confirmed on the supplied Yell services list. Add to `services` above only
 * once Kingsman Landscaping confirms them.
 */
export const unconfirmedServiceSuggestions = [
  'Fencing & Gates (listed on some third-party profiles, not in the Yell services list)',
  'Garden Maintenance',
  'General Garden Renovations (confirm scope — Hard Landscaping and Patio Design are confirmed)',
];

export function getServiceBySlug(slug?: string) {
  if (!slug) return undefined;
  return services.find((s) => s.slug === slug || s.id === slug);
}
