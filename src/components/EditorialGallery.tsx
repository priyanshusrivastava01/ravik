import { useEffect, useMemo, useState } from 'react';
import { useReveal } from '../hooks/useScrollChoreography';

export type GalleryCategory =
  | 'All'
  | 'Cinema'
  | 'Politics'
  | 'Public Service'
  | 'Personal';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  subline: string;
  year: string;
  category: Exclude<GalleryCategory, 'All'>;
}

const CATEGORIES: readonly GalleryCategory[] = [
  'All',
  'Cinema',
  'Politics',
  'Public Service',
  'Personal',
] as const;

const GALLERY_ITEMS: GalleryItem[] = [
  // Politics & Governance
  {
    id: 'politics-amit-shah',
    src: '/images/gallery/parliament-amit-shah.webp',
    title: 'Parliamentary Consultation',
    caption: 'With Union Home Minister Amit Shah in New Delhi',
    subline: 'Discussing constituency priorities and national parliamentary initiatives.',
    year: 'New Delhi',
    category: 'Politics',
  },
  {
    id: 'politics-yogi-bouquet',
    src: '/images/gallery/gorakhpur-yogi-adityanath.webp',
    title: 'With CM Yogi Adityanath',
    caption: 'Greeting Uttar Pradesh Chief Minister Yogi Adityanath',
    subline: 'Coordinating on development and public welfare efforts across Gorakhpur.',
    year: 'Uttar Pradesh',
    category: 'Politics',
  },
  {
    id: 'politics-gorakhpur-2019',
    src: '/images/politics/gorakhpur-2019.webp',
    title: 'Gorakhpur Lok Sabha Victory',
    caption: 'Elected Member of Parliament from Gorakhpur',
    subline: 'Won with 7,17,122 votes and a decisive 3,01,664-vote margin.',
    year: '2019',
    category: 'Politics',
  },
  {
    id: 'politics-lok-sabha',
    src: '/images/gallery/lok-sabha-address.webp',
    title: 'Addressing the Lok Sabha',
    caption: 'Speaking on constituency and regional issues in Parliament',
    subline: 'Advocating for Purvanchal infrastructure, culture, and Bhojpuri recognition.',
    year: 'Parliament',
    category: 'Politics',
  },
  {
    id: 'politics-sansad-ratna',
    src: '/images/politics/sansad-ratna-2025.webp',
    title: 'Sansad Ratna Award',
    caption: 'Honored for exemplary parliamentary performance',
    subline: 'Recognized for 120+ Lok Sabha questions and 3 Private Member’s Bills.',
    year: '2025',
    category: 'Politics',
  },
  {
    id: 'politics-delhi-rally',
    src: '/images/gallery/delhi-campaign-rally.webp',
    title: 'Public Campaign Rally',
    caption: 'Connecting with citizens during public outreach',
    subline: 'Addressing enthusiastic crowds on grassroots governance and community progress.',
    year: 'Campaign',
    category: 'Politics',
  },

  // Public Service
  {
    id: 'service-khel',
    src: '/images/khel-mahakumbh.webp',
    title: 'Saansad Khel Mahakumbh',
    caption: 'Grassroots sports and youth festival across Gorakhpur',
    subline: 'Encouraging local athletes across wrestling, kabaddi, hockey, and folk culture.',
    year: 'Gorakhpur',
    category: 'Public Service',
  },
  {
    id: 'service-constituency-meeting',
    src: '/images/gallery/constituency-review-meeting.webp',
    title: 'Constituency Review Meeting',
    caption: 'Reviewing development initiatives in Gorakhpur',
    subline: 'Monitoring civic progress and local implementation with regional teams.',
    year: 'Governance',
    category: 'Public Service',
  },
  {
    id: 'service-digital',
    src: '/images/gorakhpur-initiative.webp',
    title: 'Digital Empowerment Drive',
    caption: 'Student tablet distribution for youth education',
    subline: 'Supporting digital literacy and academic opportunity for students.',
    year: 'Education',
    category: 'Public Service',
  },
  {
    id: 'service-janata-darshan',
    src: '/images/gallery/janata-darshan-petitions.webp',
    title: 'Public Grievance Outreach',
    caption: 'Listening directly to citizen petitions on the ground',
    subline: 'Direct interaction with residents to hear and escalate community concerns.',
    year: 'Outreach',
    category: 'Public Service',
  },
  {
    id: 'service-tricolor',
    src: '/images/gallery/tricolor-public-march.webp',
    title: 'Community Outreach March',
    caption: 'Leading a public gathering with the national tricolor',
    subline: 'Walking alongside citizens in a celebration of unity and civic pride.',
    year: 'Public Event',
    category: 'Public Service',
  },

  // Cinema
  {
    id: 'cinema-highlight',
    src: '/images/cinema-highlight.webp',
    title: 'Three Decades in Cinema',
    caption: 'Across Hindi, Bhojpuri, and Telugu film industries',
    subline: 'Over 300 feature films spanning commercial blockbusters and acclaimed roles.',
    year: '1992–2026',
    category: 'Cinema',
  },
  {
    id: 'cinema-award',
    src: '/images/cinema-award.webp',
    title: 'Awards & Recognition',
    caption: 'Honored across national and regional film platforms',
    subline: 'Celebrating versatile screen performances that shaped Indian regional cinema.',
    year: 'Honors',
    category: 'Cinema',
  },
  {
    id: 'cinema-iifa',
    src: '/images/gallery/iifa-stage-speech.webp',
    title: 'IIFA Awards Stage',
    caption: 'Celebrating critical acclaim for Laapataa Ladies',
    subline: 'Honored for his memorable portrayal of Inspector Shyam Manohar.',
    year: 'IIFA',
    category: 'Cinema',
  },
  {
    id: 'cinema-on-set',
    src: '/images/gallery/on-set-clapboard.webp',
    title: 'On Set — Camera & Craft',
    caption: 'Behind the scenes on location',
    subline: 'Capturing the energy and discipline of filmmaking between takes.',
    year: 'On Set',
    category: 'Cinema',
  },
  {
    id: 'cinema-gala',
    src: '/images/gallery/cinema-red-carpet-trio.webp',
    title: 'Film Industry Gala',
    caption: 'Evening gathering with fellow cinema artists',
    subline: 'Sharing milestones and camaraderie with colleagues from the film fraternity.',
    year: 'Cinema',
    category: 'Cinema',
  },

  // Personal
  {
    id: 'personal-family',
    src: '/images/personal/priti-family.webp',
    title: 'With Preeti Shukla & Family',
    caption: 'Family foundation and home life',
    subline: 'Rooted in warmth, togetherness, and enduring family values since 1993.',
    year: 'Family',
    category: 'Personal',
  },
  {
    id: 'personal-ishita',
    src: '/images/personal/ishita-army.webp',
    title: 'Ishita in the Indian Army',
    caption: 'A father’s proudest moment as Ishita joined the Indian Army',
    subline: 'A deeply cherished milestone honoring service, dedication, and nation.',
    year: '2023',
    category: 'Personal',
  },
  {
    id: 'personal-home-dog',
    src: '/images/gallery/personal-home-dog.webp',
    title: 'At Home',
    caption: 'Quiet off-camera moments at home',
    subline: 'A calm pause away from film sets, rallies, and parliamentary schedules.',
    year: 'Personal',
    category: 'Personal',
  },
  {
    id: 'personal-cricket',
    src: '/images/gallery/morning-cricket-practice.webp',
    title: 'Morning Fitness & Cricket',
    caption: 'Daily physical discipline and sport',
    subline: 'Keeping stamina and focus sharp through early morning practice sessions.',
    year: 'Fitness',
    category: 'Personal',
  },
  {
    id: 'personal-fitness-faith',
    src: '/images/personal/fitness-faith.webp',
    title: 'Discipline & Faith',
    caption: 'Grounded in Purvanchal values and spirituality',
    subline: 'Balancing public responsibility with inner calm and cultural heritage.',
    year: 'Values',
    category: 'Personal',
  },
];

function GalleryCard({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  onOpen: () => void;
}) {
  const { ref, visible } = useReveal<HTMLButtonElement>();

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      style={{ transitionDelay: `${(index % 3) * 60}ms` }}
      className={`group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#141318] text-left transition-all duration-700 ease-out hover:border-[#D4AF37]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      <div className="relative w-full overflow-hidden">
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-black/80 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#D4AF37] uppercase">
          {item.year}
        </span>
      </div>

      <div className="border-t border-white/10 px-4 py-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-base font-semibold text-[#F0EEE6] transition-colors group-hover:text-[#F7E39B]">
            {item.title}
          </h3>
          <span className="shrink-0 text-[9px] font-bold tracking-[0.18em] text-[#D4AF37] uppercase">
            {item.category}
          </span>
        </div>
        <p className="mt-0.5 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/70">
          {item.caption}
        </p>
      </div>
    </button>
  );
}

export function EditorialGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const counts = useMemo(() => {
    const map: Record<GalleryCategory, number> = {
      All: GALLERY_ITEMS.length,
      Cinema: 0,
      Politics: 0,
      'Public Service': 0,
      Personal: 0,
    };
    for (const item of GALLERY_ITEMS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevDocOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevDocOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="scroll-mt-20 py-10 md:py-14">
      <div className="flex flex-col justify-between gap-5 border-b border-[#D4AF37]/25 pb-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37] uppercase">
            Photography Archive
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#F0EEE6] md:text-5xl">
            Explore
          </h1>
          <p className="mt-2 font-serif text-sm italic leading-relaxed text-[#F0EEE6]/75">
            Selected moments across cinema, Parliament, Gorakhpur public service, and
            personal life.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase transition ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#0C0B0E]'
                    : 'border border-white/20 bg-white/[0.03] text-[#F0EEE6]/80 hover:border-[#D4AF37]/60 hover:text-[#F7E39B]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? 'text-[#0C0B0E]/75' : 'text-[#D4AF37]/80'
                  }`}
                >
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Natural-aspect Masonry Grid (zero cropping, zero black padding) */}
      <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, index) => (
          <GalleryCard
            key={`${activeCategory}-${item.id}`}
            item={item}
            index={index}
            onOpen={() => setLightboxIndex(index)}
          />
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#100F13] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                  {activeItem.category} · {activeItem.year} ·{' '}
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </p>
                <h3 className="truncate font-serif text-lg font-semibold text-[#F0EEE6] sm:text-xl">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="shrink-0 cursor-pointer rounded-full border border-white/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#F0EEE6] uppercase transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Close ✕
              </button>
            </div>

            <div className="relative flex max-h-[70vh] min-h-[260px] flex-1 items-center justify-center bg-[#060507] p-3 sm:p-5">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[66vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                  )
                }
                aria-label="Previous photograph"
                className="cursor-pointer rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#F0EEE6] uppercase transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                ← Prev
              </button>

              <div className="order-last w-full text-center sm:order-none sm:w-auto sm:max-w-lg sm:flex-1">
                <p className="font-serif text-sm italic text-[#F0EEE6]/90">
                  {activeItem.caption}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#F0EEE6]/55">
                  {activeItem.subline}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                aria-label="Next photograph"
                className="cursor-pointer rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#F0EEE6] uppercase transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
