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

const WATERMARKS = [
  { text: 'RAVI KISHAN', top: '8%', left: '6%', size: 'text-3xl md:text-5xl', opacity: 'opacity-[0.09]', speed: -40 },
  { text: 'RAVI KISHAN', top: '24%', left: '58%', size: 'text-5xl md:text-7xl', opacity: 'opacity-[0.07]', speed: 55 },
  { text: 'RAVI KISHAN', top: '44%', left: '12%', size: 'text-7xl md:text-[10vw]', opacity: 'opacity-[0.08]', speed: -70 },
  { text: 'RAVI KISHAN', top: '68%', left: '48%', size: 'text-4xl md:text-6xl', opacity: 'opacity-[0.09]', speed: 45 },
  { text: 'RAVI KISHAN', top: '82%', left: '8%', size: 'text-2xl md:text-4xl', opacity: 'opacity-[0.10]', speed: -30 },
  { text: 'RAVI KISHAN', top: '14%', left: '34%', size: 'text-xl md:text-2xl', opacity: 'opacity-[0.11]', speed: 30 },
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
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-4 py-8 select-none"
      style={{ perspective: '1400px' }}
    >
      {/* Multi-Size Scroll-Parallax RAVI KISHAN Watermarks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {WATERMARKS.map((wm, i) => (
          <span
            key={i}
            className={`absolute font-black tracking-tighter text-[#181818] uppercase select-none ${wm.size} ${wm.opacity}`}
            style={{
              top: wm.top,
              left: wm.left,
              transform: `translateY(${(1 - scrollProgress) * wm.speed}px)`,
              transition: 'transform 120ms linear',
            }}
          >
            {wm.text}
          </span>
        ))}
      </div>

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

