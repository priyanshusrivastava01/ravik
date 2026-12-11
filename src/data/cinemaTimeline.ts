export interface TimelineEntry {
  year: string; // 4-digit year, e.g. '1992'
  era?: '1990–1999' | '2000–2009' | '2010–2026';
  title: string;
  subtitle: string;
  imageUrl: string;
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
    year: '2005',
    title: 'Panditji Batain Na Biyah Kab Hoi',
    subtitle: 'Bhojpuri Superstardom',
    imageUrl: '/images/cinema/panditji.webp',
    aspectRatio: '1 / 1',
    description:
      'Delivered one of Bhojpuri cinema’s biggest musical hits, cementing his status as the industry’s undisputed leading man.',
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
    year: '2006',
    title: 'Phir Hera Pheri',
    subtitle: 'Bollywood Cult Comedy',
    imageUrl: '/images/cinema/phir-hera-pheri.webp',
    aspectRatio: '678 / 452',
    description:
      'Delivered a memorable comic turn as Tiwari’s right-hand man in one of Hindi cinema’s most beloved comedies.',
  },
  {
    year: '2006',
    title: 'Bigg Boss Season 1',
    subtitle: 'Television Phenomenon',
    imageUrl: '/images/cinema/bigg-boss.webp',
    aspectRatio: '736 / 414',
    description:
      'Became a household name across India as a finalist, turning his signature catchphrase into a cultural phenomenon.',
  },
  {
    year: '2009',
    title: 'Luck',
    subtitle: 'Bollywood Action Thriller',
    imageUrl: '/images/cinema/luck.webp',
    aspectRatio: '190 / 281',
    description:
      'Delivered an intense performance as Raghu in the high-stakes action thriller Luck.',
  },
  {
    year: '2010',
    title: 'Raavan',
    subtitle: 'Mani Ratnam’s Epic',
    imageUrl: '/images/cinema/raavan.webp',
    aspectRatio: '16 / 9',
    description:
      'Portrayed Mangal in Mani Ratnam’s acclaimed drama Raavan, showcasing his range in auteur-driven cinema.',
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
    year: '2017',
    title: 'Mukkabaaz',
    subtitle: 'Critically Acclaimed Hindi Drama',
    imageUrl: '/images/cinema/mukkabaaz.webp',
    aspectRatio: '814 / 462',
    description:
      'Earned rave reviews for his nuanced performance as Sanjay Kumar in Anurag Kashyap’s Mukkabaaz.',
  },
  {
    year: '2017',
    title: 'Hebbuli',
    subtitle: 'Kannada Blockbuster',
    imageUrl: '/images/cinema/hebbuli.webp',
    aspectRatio: '1 / 1',
    description:
      'Expanded his pan-India footprint with a powerful antagonist role in the Kannada hit Hebbuli.',
  },
  {
    year: '2019',
    title: 'Batla House',
    subtitle: 'Bollywood Investigative Drama',
    imageUrl: '/images/cinema/batla-house.webp',
    aspectRatio: '739 / 415',
    description:
      'Delivered a grounded, impactful performance as Inspector K.K. Verma in the critically acclaimed Batla House.',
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
    year: '2024',
    title: 'Maamla Legal Hai',
    subtitle: 'Netflix OTT Hit',
    imageUrl: '/images/cinema/mamla-legal.webp',
    aspectRatio: '1280 / 1600',
    description:
      'Headlined Netflix’s runaway courtroom comedy as V.D. Tyagi, cementing his comic timing and versatility.',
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
