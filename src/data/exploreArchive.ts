export interface OttProject {
  id: string;
  title: string;
  platform: string;
  year: string;
  role: string;
  category: 'Series' | 'Film' | 'Special';
  posterUrl: string;
  description: string;
}

export interface VideoEntry {
  id: string;
  title: string;
  category: 'Showreel' | 'Film Trailers' | 'Interviews' | 'Public Appearances';
  year: string;
  thumbnailUrl: string;
  videoUrl?: string;
  youtubeId?: string;
  description: string;
}

export interface EventEntry {
  id: string;
  title: string;
  dateOrPeriod: string;
  location: string;
  category: 'Public Service' | 'Campaign' | 'Community';
  status: 'past' | 'upcoming';
  imageUrl: string;
  description: string;
}

export interface PressArticle {
  id: string;
  publication: string;
  headline: string;
  date: string;
  category: 'Cinema' | 'Parliament' | 'Interview';
  summary: string;
  imageUrl?: string;
  externalUrl: string;
}

/**
 * Populate with verified OTT / Web Series credits when supplied.
 */
export const OTT_PROJECTS: OttProject[] = [];

/**
 * Verified video assets currently present in the repository.
 * Additional YouTube trailers/interviews can be appended via `youtubeId`.
 */
export const VIDEO_ENTRIES: VideoEntry[] = [
  {
    id: 'public-service-showreel',
    title: 'Public Service & Gorakhpur Outreach',
    category: 'Showreel',
    year: 'Gorakhpur',
    thumbnailUrl: '/images/khel-mahakumbh.webp',
    videoUrl: '/videos/public-service.webm',
    description:
      'Highlights of grassroots public service, constituency outreach, and community engagement.',
  },
];

/**
 * Verified Events & Campaigns backed by existing repository photography.
 */
export const EVENT_ENTRIES: EventEntry[] = [
  {
    id: 'saansad-khel-mahakumbh',
    title: 'Saansad Khel Mahakumbh',
    dateOrPeriod: 'Gorakhpur Initiative',
    location: 'Gorakhpur, Uttar Pradesh',
    category: 'Public Service',
    status: 'past',
    imageUrl: '/images/khel-mahakumbh.webp',
    description:
      'A grassroots sports and folk-culture movement promoting wrestling, kabaddi, hockey, and local arts across Gorakhpur.',
  },
  {
    id: 'digital-empowerment-drive',
    title: 'Digital Empowerment & Tablet Distribution',
    dateOrPeriod: 'Youth Education Initiative',
    location: 'Gorakhpur, Uttar Pradesh',
    category: 'Public Service',
    status: 'past',
    imageUrl: '/images/gorakhpur-initiative.webp',
    description:
      'Student tablet distribution drives aligned with Digital India and Viksit Bharat to support digital literacy.',
  },
  {
    id: 'delhi-campaign-rally',
    title: 'Public Campaign Rally',
    dateOrPeriod: 'Campaign Outreach',
    location: 'New Delhi',
    category: 'Campaign',
    status: 'past',
    imageUrl: '/images/gallery/delhi-campaign-rally.webp',
    description:
      'Addressing citizens and party workers during public campaign outreach.',
  },
  {
    id: 'tricolor-public-march',
    title: 'Community Tricolor Outreach',
    dateOrPeriod: 'Public Gathering',
    location: 'Public Event',
    category: 'Community',
    status: 'past',
    imageUrl: '/images/gallery/tricolor-public-march.webp',
    description:
      'Leading a community gathering alongside citizens with the national tricolor.',
  },
  {
    id: 'janata-darshan-petitions',
    title: 'Public Grievance & Citizen Interaction',
    dateOrPeriod: 'Constituency Outreach',
    location: 'Gorakhpur, Uttar Pradesh',
    category: 'Public Service',
    status: 'past',
    imageUrl: '/images/gallery/janata-darshan-petitions.webp',
    description:
      'Listening directly to citizen petitions and community concerns on the ground.',
  },
];

/**
 * Populate with verified Press / Media articles and external URLs when supplied.
 */
export const PRESS_ARTICLES: PressArticle[] = [];
