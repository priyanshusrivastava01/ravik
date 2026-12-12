import { useEffect, useRef, useState } from 'react';

export interface BookConfig {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  years: string;
  excerpt: string;
  href: string;
  coverImageUrl: string;
  accentColor: string;
  spineColor: string;
  textColor: string;
}

export const BOOKS_CONFIG: BookConfig[] = [
  {
    id: 'cinema',
    index: '01',
    title: 'CINEMA',
    subtitle: '700+ Films Across Industries',
    years: '1992 – Present',
    excerpt:
      'From Pitambar and Tere Naam to reviving Bhojpuri cinema and commanding South Indian blockbusters—three decades of unforgettable screen presence.',
    href: '#/cinema',
    coverImageUrl: '/images/books/cinema.webp',
    accentColor: '#D92D20',
    spineColor: '#9E1F15',
    textColor: '#F0EEE6',
  },
  {
    id: 'politics',
    index: '02',
    title: 'POLITICS',
    subtitle: 'Member of Parliament, Gorakhpur',
    years: '2019 – Present',
    excerpt:
      'Two-term Lok Sabha MP and Sansad Ratna Awardee—channeling a life of public connection into parliamentary voice and regional development.',
    href: '#/politics',
    coverImageUrl: '/images/books/politics.webp',
    accentColor: '#181818',
    spineColor: '#0A0A0A',
    textColor: '#F0EEE6',
  },
  {
    id: 'personal',
    index: '03',
    title: 'PERSONAL',
    subtitle: 'Jaunpur Roots & Discipline',
    years: '1969 – Present',
    excerpt:
      'Born in Jaunpur, shaped by early struggle, family devotion, and spiritual grounding—the quiet discipline behind the public icon.',
    href: '#/personal',
    coverImageUrl: '/images/books/personal.webp',
    accentColor: '#2A5CA8',
    spineColor: '#1B3F75',
    textColor: '#F0EEE6',
  },
];

interface FannedBooksShowcaseProps {
  onBookSelect?: (book: BookConfig) => void;
  isActive?: boolean;
  scrollProgress?: number;
}

const TUNNEL_PHOTOS = [
  { src: '/images/cinema/tere-naam.webp', top: '8%', left: '6%', w: 'w-28 md:w-36', z: -200, outX: -180, outY: -120, rot: -18, blur: 'blur-[1px]', opacity: 'opacity-55' },
  { src: '/images/cinema/saiyaan-hamar.webp', top: '14%', left: '72%', w: 'w-32 md:w-40', z: -120, outX: 190, outY: -100, rot: 16, blur: '', opacity: 'opacity-65' },
  { src: '/images/cinema/race-gurram.webp', top: '58%', left: '8%', w: 'w-28 md:w-36', z: -160, outX: -160, outY: 130, rot: 14, blur: 'blur-[1px]', opacity: 'opacity-55' },
  { src: '/images/politics/gorakhpur-2019.webp', top: '64%', left: '76%', w: 'w-36 md:w-44', z: -220, outX: 180, outY: 140, rot: -15, blur: 'blur-[1px]', opacity: 'opacity-50' },
  { src: '/images/cinema/laapataa.webp', top: '28%', left: '18%', w: 'w-24 md:w-32', z: -260, outX: -130, outY: -70, rot: -12, blur: 'blur-[2px]', opacity: 'opacity-45' },
  { src: '/images/cinema/hebbuli.webp', top: '34%', left: '66%', w: 'w-24 md:w-32', z: -240, outX: 140, outY: -60, rot: 12, blur: 'blur-[1px]', opacity: 'opacity-50' },
  { src: '/images/cinema/pitambar.webp', top: '76%', left: '34%', w: 'w-24 md:w-28', z: -280, outX: -60, outY: 150, rot: -10, blur: 'blur-[2px]', opacity: 'opacity-45' },
  { src: '/images/cinema/ganga.webp', top: '10%', left: '42%', w: 'w-24 md:w-28', z: -260, outX: 50, outY: -140, rot: 10, blur: 'blur-[2px]', opacity: 'opacity-45' },
];

export function FannedBooksShowcase({
  onBookSelect,
  isActive = true,
  scrollProgress = 1,
}: FannedBooksShowcaseProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number>(1);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFocusedIdx((prev) => (prev + 2) % 3);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFocusedIdx((prev) => (prev + 1) % 3);
      } else if (e.key === 'Enter') {
        const target = BOOKS_CONFIG[focusedIdx];
        setSelectedIdx(focusedIdx);
        onBookSelect?.(target);
      } else if (e.key === 'Escape') {
        setSelectedIdx(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, focusedIdx, onBookSelect]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -6, y: nx * 8 });
  };

  const handleSelect = (idx: number) => {
    const next = selectedIdx === idx ? null : idx;
    setSelectedIdx(next);
    setFocusedIdx(idx);
    if (next !== null) {
      onBookSelect?.(BOOKS_CONFIG[idx]);
    }
  };

  const activeBook = selectedIdx !== null ? BOOKS_CONFIG[selectedIdx] : null;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#070709] px-4 py-8 select-none"
      style={{ perspective: '1400px', scrollbarWidth: 'none' }}
    >
      {/* 3D Floating Photo Tunnel Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transformStyle: 'preserve-3d',
          transform: reducedMotion
            ? 'none'
            : `translate3d(${tilt.y * -1.8}px, ${tilt.x * 1.8}px, 0px)`,
          transition: 'transform 250ms ease-out',
        }}
      >
        {TUNNEL_PHOTOS.map((photo, i) => (
          <div
            key={i}
            className={`absolute overflow-hidden rounded-md shadow-2xl ${photo.w} ${photo.blur} ${photo.opacity}`}
            style={{
              top: photo.top,
              left: photo.left,
              transform: `translate3d(${(1 - scrollProgress) * photo.outX}px, ${(1 - scrollProgress) * photo.outY}px, ${photo.z + (1 - scrollProgress) * 180}px) rotateZ(${(1 - scrollProgress) * photo.rot}deg)`,
              transition: 'transform 120ms linear',
            }}
          >
            <img
              src={photo.src}
              alt=""
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
        ))}
      </div>

      {/* Soft Foreground Spotlight behind the 3 books */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,253,246,0.22) 0%, rgba(7,7,9,0.35) 52%, rgba(7,7,9,0.72) 100%)',
        }}
      />

      <div
        className="relative flex h-[320px] w-full max-w-4xl items-center justify-center sm:h-[380px] md:h-[420px]"
        style={{
          transformStyle: 'preserve-3d',
          transform: reducedMotion
            ? 'none'
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 250ms ease-out',
        }}
      >
        {BOOKS_CONFIG.map((book, idx) => {
          const isHovered = hoveredIdx === idx;
          const isSelected = selectedIdx === idx;
          const hasSelection = selectedIdx !== null;

          const baseX = idx === 0 ? -240 : idx === 1 ? 0 : 240;
          const baseY = idx === 1 ? -10 : 8;
          const baseZ = idx === 1 ? 20 : 0;
          const baseRotZ = idx === 0 ? -6 : idx === 1 ? 0 : 6;
          const baseRotY = idx === 0 ? 6 : idx === 1 ? 0 : -6;

          let tx = baseX;
          let ty = baseY;
          let tz = baseZ;
          let rz = baseRotZ;
          let ry = baseRotY;
          let scale = 1;
          let zIndex = idx === 1 ? 20 : 10;

          if (isSelected) {
            tx = 0;
            ty = -24;
            tz = 110;
            rz = 0;
            ry = -6;
            scale = 1.08;
            zIndex = 40;
          } else if (hasSelection) {
            tx = idx < selectedIdx! ? -230 : 230;
            ty = 36;
            tz = -70;
            scale = 0.88;
            zIndex = 5;
          } else if (isHovered) {
            ty = baseY - 34;
            tz = baseZ + 95;
            rz = baseRotZ * 0.2;
            ry = baseRotY * 0.2;
            scale = 1.07;
            zIndex = 50;
          }

          const isBlurred =
            (hoveredIdx !== null && !isHovered) ||
            (hasSelection && !isSelected);

          return (
            <div
              key={book.id}
              role="button"
              tabIndex={0}
              aria-label={`${book.title} — ${book.subtitle}`}
              aria-pressed={isSelected}
              onClick={() => handleSelect(idx)}
              className="group absolute cursor-pointer focus:outline-none"
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
                transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateZ(${rz}deg) rotateY(${ry}deg) scale(${scale})`,
                filter: isBlurred ? 'blur(4px)' : 'none',
                opacity: isBlurred ? 0.5 : 1,
                transition: reducedMotion
                  ? 'none'
                  : 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1), filter 450ms ease, opacity 450ms ease',
              }}
            >
              <div
                className="relative h-[240px] w-[165px] sm:h-[290px] sm:w-[200px] md:h-[330px] md:w-[225px]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className="pointer-events-none absolute -bottom-6 left-4 right-4 h-8 rounded-full bg-black/30 blur-xl transition-all duration-500"
                  style={{
                    transform: 'translateZ(-24px)',
                    opacity: isHovered || isSelected ? 0.5 : 0.28,
                  }}
                />

                <div
                  className="absolute inset-0 rounded-r-xl"
                  style={{
                    backgroundColor: book.spineColor,
                    transform: 'translateZ(-16px)',
                  }}
                />

                <div
                  className="absolute top-[6px] right-[2px] bottom-[6px] w-[14px] rounded-r-md"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, #F5F0E1 0px, #EAE2CE 2px, #F5F0E1 3px)',
                    transform: 'rotateY(90deg) translateZ(7px)',
                    transformOrigin: 'right center',
                  }}
                />

                <div
                  className="absolute top-0 bottom-0 left-0 w-[18px] rounded-l-xl"
                  style={{
                    background: `linear-gradient(90deg, ${book.spineColor}, ${book.accentColor})`,
                    transform: 'rotateY(-90deg) translateZ(9px)',
                    transformOrigin: 'left center',
                  }}
                />

                <div
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    setFocusedIdx(idx);
                  }}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="relative h-full w-full overflow-hidden rounded-r-xl border border-black/10 shadow-xl"
                  style={{
                    backgroundColor: book.accentColor,
                    color: book.textColor,
                    transform: 'translateZ(0px)',
                  }}
                >
                  {book.coverImageUrl ? (
                    <img
                      src={book.coverImageUrl}
                      alt={book.title}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className={`mt-5 flex max-w-xl flex-col items-center text-center transition-all duration-300 ${activeBook ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
      >
        {activeBook && (
          <>
            <p className="text-xs leading-relaxed text-[#181818]/85 sm:text-sm">
              {activeBook.excerpt}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={activeBook.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#181818] px-6 py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#F0EEE6] uppercase shadow-lg transition-all duration-300 hover:bg-[#D92D20] hover:scale-105"
              >
                <span>Enter {activeBook.title}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <button
                onClick={() => setSelectedIdx(null)}
                aria-label="Close"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#181818]/20 text-sm text-[#181818]/70 transition-colors hover:border-[#181818] hover:text-[#181818]"
              >
                ×
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

