import { useEffect, useRef, useState } from 'react';
import type { TimelineEntry } from '../data/cinemaTimeline';

interface SpeedometerTimelinePageProps {
  pageTitle: string;
  accentClass: string;
  bgClass: string;
  entries: TimelineEntry[];
  onProgressChange?: (progress: number) => void;
}

export function SpeedometerTimelinePage({
  pageTitle,
  accentClass,
  bgClass,
  entries,
  onProgressChange,
}: SpeedometerTimelinePageProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const posRef = useRef(0);

  useEffect(() => {
    posRef.current = 0;
    setScrollPosition(0);

    const maxPos = Math.max(0, entries.length - 1);

    const updatePos = (delta: number) => {
      const next = Math.min(maxPos, Math.max(0, posRef.current + delta));
      posRef.current = next;
      setScrollPosition(next);
      onProgressChange?.(maxPos > 0 ? next / maxPos : 0);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      updatePos(e.deltaY * 0.0025);
    };

    let lastTouchY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        const currentY = e.touches[0].clientY;
        const delta = (lastTouchY - currentY) * 0.008;
        lastTouchY = currentY;
        updatePos(delta);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [entries.length]);

  const currentIdx = Math.min(entries.length - 1, Math.floor(scrollPosition));
  const nextIdx = Math.min(entries.length - 1, currentIdx + 1);
  const fraction = scrollPosition - currentIdx;

  const current = entries[currentIdx];
  const next = entries[nextIdx];

  const currentPrefix = current.year.slice(0, 3);
  const nextPrefix = next.year.slice(0, 3);
  const nextLastDigit = next.year.slice(3);
  const sameDecade = currentPrefix === nextPrefix;

  // At a decade boundary, switch cleanly at fraction >= 0.5 so '199' never mixes with '3'
  const activeItem = !sameDecade && fraction >= 0.5 ? next : current;
  const activeIdx = !sameDecade && fraction >= 0.5 ? nextIdx : currentIdx;
  const activeSwapped = (Number(activeItem.year.slice(0, 3)) - 199) % 2 === 1;
  const activeOpacity = sameDecade
    ? 1
    : fraction < 0.5
      ? 1 - fraction * 2
      : (fraction - 0.5) * 2;

  return (
    <div
      className={`relative h-screen w-full overflow-hidden ${bgClass} text-white`}
    >
      <div className="flex h-screen w-full flex-col justify-between overflow-hidden px-6 py-8 md:px-14">
        {/* Top-left Back Arrow (no text) & Page Title */}
        <header className="z-20 flex items-center justify-between drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          <a
            href="#/"
            aria-label="Back"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/30 text-base text-white backdrop-blur-sm transition hover:border-amber-400 hover:text-amber-400"
          >
            ←
          </a>
          <span className={`text-xs font-bold tracking-[0.35em] uppercase ${accentClass}`}>
            {activeItem.subtitle.startsWith('HINDI CINEMA')
              ? 'BOLLYWOOD'
              : activeItem.subtitle.startsWith('BHOJPURI CINEMA')
                ? 'BHOJPURI'
                : activeItem.subtitle.startsWith('SOUTH INDIAN CINEMA')
                  ? 'SOUTH INDIAN'
                  : pageTitle}
          </span>
        </header>

        {/* Split-Screen Stage (fixed Left & Right columns, no order swapping) */}
        <div className="my-auto grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* YEAR SIDE */}
          <div
            className={`flex items-center justify-center md:col-span-5 ${activeSwapped ? 'md:col-start-8 md:justify-end' : 'md:col-start-1 md:justify-start'
              }`}
            style={{ gridRow: 1, opacity: activeOpacity }}
          >
            <div
              style={{ fontFamily: '"Mako Kaiju", sans-serif' }}
              className="flex items-center text-7xl leading-none font-black tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] select-none sm:text-8xl lg:text-9xl"
            >
              <span className="text-white">{activeItem.year.slice(0, 3)}</span>
              <span className="relative inline-block h-[1em] w-[0.7em] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
                <span
                  className={`absolute inset-0 flex items-center justify-center ${accentClass}`}
                  style={{
                    transform: sameDecade ? `translateY(${-fraction * 100}%)` : 'translateY(0%)',
                    opacity: sameDecade ? Math.max(0, 1 - fraction * 1.2) : 1,
                  }}
                >
                  {activeItem.year.slice(3)}
                </span>
                {sameDecade && currentIdx !== nextIdx && (
                  <span
                    className={`absolute inset-0 flex items-center justify-center ${accentClass}`}
                    style={{
                      transform: `translateY(${(1 - fraction) * 100}%)`,
                      opacity: Math.min(1, fraction * 1.2),
                    }}
                  >
                    {nextLastDigit}
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* PHOTO & DESCRIPTION SIDE: Each decade renders strictly on its own side */}
          <div
            className={`relative h-[78vh] w-full overflow-hidden md:col-span-7 ${activeSwapped ? 'md:col-start-1' : 'md:col-start-6'
              }`}
            style={{ gridRow: 1 }}
          >
            {(sameDecade
              ? [
                { item: current, idx: currentIdx, y: -fraction * 100, opacity: 1 - fraction },
                ...(currentIdx !== nextIdx
                  ? [{ item: next, idx: nextIdx, y: (1 - fraction) * 100, opacity: fraction }]
                  : []),
              ]
              : [
                { item: activeItem, idx: activeIdx, y: 0, opacity: activeOpacity },
              ]
            ).map(({ item, idx, y, opacity }) => {
              const alignClass =
                idx % 3 === 0
                  ? 'text-left'
                  : idx % 3 === 1
                    ? 'text-center'
                    : 'text-right';

              return (
                <div
                  key={item.year + item.title}
                  className="absolute inset-0 flex flex-col justify-center gap-5"
                  style={{
                    transform: `translateY(${y}%)`,
                    opacity,
                  }}
                >
                  {/* Standalone Borderless Photo with Varied Dimensions */}
                  <div
                    className="mx-auto h-[44vh] max-h-[54vh] max-w-full overflow-hidden sm:h-[52vh]"
                    style={{
                      aspectRatio: ['4 / 5', '16 / 10', '3 / 4', '5 / 4', '1 / 1'][
                        idx % 5
                      ],
                    }}
                  >
                    {item.secondaryImageUrl ? (
                      <div className="grid h-full w-full grid-cols-2 gap-2">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                        <img
                          src={item.secondaryImageUrl}
                          alt={`${item.title} 2`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>

                  {/* Separate Description Block with Alternating Alignment */}
                  <div className={`px-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] ${alignClass}`}>
                    <span className={`text-xs font-bold tracking-widest uppercase ${accentClass}`}>
                      {item.year} • {item.subtitle}
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-white sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div />
      </div>
    </div>
  );
}
