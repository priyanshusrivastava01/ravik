export interface TimelineEntry {
  year: string; // 4-digit year, e.g. '1992'
  era?: '1990–1999' | '2000–2009' | '2010–2026';
  title: string;
  subtitle: string;
  imageUrl: string;
  secondaryImageUrl?: string;
  aspectRatio?: string;
  description: string;
}

export const cinemaTimeline: TimelineEntry[] = [
  {
    year: '1992',
    title: 'Pitambar',
    subtitle: 'Hindi Film Debut',
    imageUrl: '/images/cinema/pitambar.webp',
    aspectRatio: '365 / 500',
    description:
      'Arriving in Mumbai with ₹500, Ravi Kishan made his screen debut in Pitambar, marking the start of a relentless journey in cinema.',
  },
  {
    year: '1996',
    title: 'Army',
    subtitle: 'Bollywood Ensemble Action',
    imageUrl: '/images/cinema/army.webp',
    aspectRatio: '495 / 619',
    description:
      'Played Kartar alongside Shah Rukh Khan, proving his screen presence in mainstream 90s Hindi cinema.',
  },
  {
    year: '2003',
    title: 'Tere Naam',
    subtitle: 'Bollywood Breakthrough',
    imageUrl: '/images/cinema/tere-naam.webp',
    aspectRatio: '399 / 300',
    description:
      'Earned nationwide acclaim as Rameshwar opposite Salman Khan in one of Bollywood’s most iconic dramas.',
  },
  {
    year: '2003',
    title: 'Saiyan Hamaar',
    subtitle: 'Bhojpuri Cinema Revival',
    imageUrl: '/images/cinema/saiyaan-hamar.webp',
    aspectRatio: '597 / 335',
    description:
      'Starred in the blockbuster that single-handedly revived Bhojpuri cinema and crowned him its defining superstar.',
  },
  {
    year: '2006',
    title: 'Ganga',
    subtitle: 'Landmark Bhojpuri Drama',
    imageUrl: '/images/cinema/ganga.webp',
    aspectRatio: '1000 / 1203',
    description:
      'Shared the screen with Amitabh Bachchan and Hema Malini, elevating Bhojpuri storytelling to a national stage.',
  },
  {
    year: '2013',
    title: 'Bullet Raja',
    subtitle: 'Mass Hindi Entertainer',
    imageUrl: '/images/cinema/bullet-raja.webp',
    aspectRatio: '675 / 453',
    description:
      'Played Sumer Yadav in Tigmanshu Dhulia’s Bullet Raja, bringing authentic Purvanchal flair to the big screen.',
  },
  {
    year: '2014',
    title: 'Race Gurram',
    subtitle: 'Telugu Blockbuster Antagonist',
    imageUrl: '/images/cinema/race-gurram.webp',
    aspectRatio: '335 / 597',
    description:
      'Redefined himself as Maddali Siva Reddy opposite Allu Arjun, becoming one of South Indian cinema’s most sought-after villains.',
  },
  {
    year: '2024',
    title: 'Laapataa Ladies',
    subtitle: 'Filmfare & IIFA Winner',
    imageUrl: '/images/cinema/laapataa.webp',
    aspectRatio: '335 / 597',
    description:
      'Won both Filmfare and IIFA Best Supporting Actor awards for his razor-sharp performance as Inspector Shyam Manohar.',
  },
  {
    year: '2026',
    title: 'Mirzapur: The Film',
    subtitle: 'Hindi Theatrical Release',
    imageUrl: '/images/cinema/mirzapur-2026.webp',
    aspectRatio: '259 / 194',
    description:
      'Continues his big-screen momentum in Hindi cinema’s major 2026 theatrical release.',
  },
  {
    year: '2026',
    title: 'Peddi',
    subtitle: 'Telugu Theatrical Release',
    imageUrl: '/images/cinema/peddi-2026.webp',
    aspectRatio: '739 / 415',
    description:
      'Returns to Telugu cinema in a powerhouse role in the 2026 pan-India release Peddi.',
  },
];
