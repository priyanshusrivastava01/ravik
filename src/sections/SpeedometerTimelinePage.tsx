import { useCallback, useEffect, useRef, useState } from 'react';
import type { TimelineEntry } from '../data/cinemaTimeline';

interface SpeedometerTimelinePageProps {
  pageTitle: string;
  accentClass: string;
  bgClass: string;
  entries: TimelineEntry[];
  onProgressChange?: (progress: number) => void;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function SpeedometerTimelinePage({
  pageTitle,
  accentClass,
  bgClass,
  entries,
  onProgressChange,
}: SpeedometerTimelinePageProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const posRef = useRef(0);
  const activeIdxRef = useRef(0);
  const animateToRef = useRef<(index: number) => void>(() => {});
  const onProgressChangeRef = useRef(onProgressChange);
  onProgressChangeRef.current = onProgressChange;

  const maxPos = Math.max(0, entries.length - 1);

  const jumpToIndex = useCallback(
    (index: number) => {
      const clamped = Math.min(maxPos, Math.max(0, index));
      animateToRef.current(clamped);
    },
    [maxPos],
  );

  useEffect(() => {
    posRef.current = 0;
    activeIdxRef.current = 0;
    setScrollPosition(0);
    onProgressChangeRef.current?.(0);

    let rafId = 0;
    let isAnimating = false;
    let animStart = 0;
    let animDuration = 680;
    let animFrom = 0;
    let animTo = 0;
    let lockUntil = 0;
    let wheelAccum = 0;
    let lastWheelTime = 0;

    const tick = (now: number) => {
      if (isAnimating) {
        const t = Math.max(0, Math.min(1, (now - animStart) / animDuration));
        const nextVal = Math.min(
          maxPos,
          Math.max(0, animFrom + (animTo - animFrom) * easeInOutCubic(t)),
        );
        posRef.current = nextVal;
        setScrollPosition(nextVal);
        onProgressChangeRef.current?.(maxPos > 0 ? nextVal / maxPos : 0);
        if (t >= 1) {
          isAnimating = false;
          posRef.current = animTo;
          setScrollPosition(animTo);
          onProgressChangeRef.current?.(maxPos > 0 ? animTo / maxPos : 0);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const animateTo = (index: number) => {
      const clamped = Math.min(maxPos, Math.max(0, Math.round(index)));
      const dist = Math.abs(clamped - posRef.current);
      if (dist < 0.001) return;

      activeIdxRef.current = clamped;
      animFrom = posRef.current;
      animTo = clamped;
      animDuration = dist > 1.5 ? 820 : 680;
      animStart = performance.now();
      isAnimating = true;
      lockUntil = animStart + animDuration + 140;
      wheelAccum = 0;
    };

    const stepEntry = (direction: 1 | -1) => {
      const now = performance.now();
      if (now < lockUntil || isAnimating) return;
      const nextIdx = activeIdxRef.current + direction;
      if (nextIdx < 0 || nextIdx > maxPos) return;
      animateTo(nextIdx);
    };

    animateToRef.current = animateTo;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelTime > 220) {
        wheelAccum = 0;
      }
      lastWheelTime = now;

      if (now < lockUntil || isAnimating) return;

      wheelAccum += e.deltaY;
      if (Math.abs(wheelAccum) >= 26) {
        const dir: 1 | -1 = wheelAccum > 0 ? 1 : -1;
        wheelAccum = 0;
        stepEntry(dir);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === 'ArrowRight' ||
        e.key === ' '
      ) {
        e.preventDefault();
        stepEntry(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepEntry(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        animateTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        animateTo(maxPos);
      }
    };

    let touchStartY = 0;
    let touchSwiped = false;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
        touchSwiped = false;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        if (touchSwiped) return;
        const dy = touchStartY - e.touches[0].clientY;
        if (Math.abs(dy) >= 40) {
          touchSwiped = true;
          stepEntry(dy > 0 ? 1 : -1);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    return () => {
      cancelAnimationFrame(rafId);
      animateToRef.current = () => {};
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [entries.length, maxPos]);

  const currentIdx = Math.max(0, Math.min(entries.length - 1, Math.floor(scrollPosition)));
  const nextIdx = Math.max(0, Math.min(entries.length - 1, currentIdx + 1));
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

  const overallProgress = maxPos > 0 ? Math.min(1, Math.max(0, scrollPosition / maxPos)) : 0;
  const decadeLabel = `${activeItem.year.slice(0, 3)}0s`;

  const displayTitle = activeItem.subtitle.startsWith('HINDI CINEMA')
    ? 'BOLLYWOOD'
    : activeItem.subtitle.startsWith('BHOJPURI CINEMA')
      ? 'BHOJPURI'
      : activeItem.subtitle.startsWith('SOUTH INDIAN CINEMA')
        ? 'SOUTH INDIAN'
        : pageTitle;

  return (
    <div className={`relative h-screen w-full overflow-hidden ${bgClass} text-white`}>
      {/* Subtle atmospheric vignette for depth around the 3D background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.52) 100%)',
        }}
      />

      {/* Giant Outlined Year Watermark for Cinema (matches Politics style) */}
      {pageTitle === 'CINEMA' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[2] flex items-center justify-center overflow-hidden"
          style={{
            transform: `translateX(${(0.5 - overallProgress) * 140}px)`,
            transition: 'transform 200ms ease-out',
          }}
        >
          <span
            className="font-black leading-none tracking-tighter text-[28vw] select-none"
            style={{
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(251, 191, 36, 0.16)',
            }}
          >
            {activeItem.year}
          </span>
        </div>
      )}

      <div className="relative z-10 flex h-screen w-full flex-col justify-between overflow-hidden px-5 py-5 md:px-12 md:py-7">
        {/* Enhanced Top Navigation & Progress Bar */}
        <header className="z-20 flex items-center justify-between gap-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          <a
            href="#/"
            aria-label="Back to Home"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3.5 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm transition hover:border-amber-400 hover:text-amber-400"
          >
            <span className="text-sm leading-none">←</span>
            <span className="hidden sm:inline">Home</span>
          </a>

          {/* Center Progress Indicator */}
          <div className="hidden flex-1 max-w-xs items-center gap-3 sm:flex">
            <span className={`font-mono text-[11px] font-bold tracking-[0.18em] ${accentClass}`}>
              {String(activeIdx + 1).padStart(2, '0')}
            </span>
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full origin-left bg-white transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${overallProgress})` }}
              />
            </div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-white/55">
              {String(entries.length).padStart(2, '0')}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-[11px] font-bold tracking-[0.3em] uppercase backdrop-blur-sm ${accentClass}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span>{displayTitle}</span>
          </span>
        </header>

        {/* Split-Screen Editorial Stage (stacked cleanly on mobile, side-by-side on desktop) */}
        <div className="my-auto grid w-full grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-8">
          {/* YEAR & CHAPTER CONTEXT SIDE */}
          <div
            className={`flex flex-col items-center md:row-start-1 md:col-span-5 ${
              activeSwapped
                ? 'md:col-start-8 md:items-end md:text-right'
                : 'md:col-start-1 md:items-start md:text-left'
            }`}
            style={{ opacity: activeOpacity }}
          >
            <div className="flex items-center gap-2.5 text-[10px] font-bold tracking-[0.26em] text-white/65 uppercase">
              <span className={accentClass}>
                Chapter {String(activeIdx + 1).padStart(2, '0')} /{' '}
                {String(entries.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">•</span>
              <span>{decadeLabel}</span>
            </div>

            <div
              style={{ fontFamily: '"Mako Kaiju", sans-serif' }}
              className="mt-1 flex items-center text-5xl leading-none font-black tracking-tight drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)] select-none sm:text-7xl md:mt-2 lg:text-[9.5rem]"
            >
              <span className="text-white">{activeItem.year.slice(0, 3)}</span>
              <span className="relative inline-block h-[1em] w-[0.7em] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
                <span
                  className={`absolute inset-0 flex items-center justify-center ${accentClass}`}
                  style={{
                    transform: sameDecade
                      ? `translateY(${-fraction * 100}%)`
                      : 'translateY(0%)',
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

            {/* Subtle subtitle + Prev/Next Controls */}
            <p className="mt-1.5 max-w-xs font-serif text-xs italic text-white/80 md:mt-3 md:text-sm">
              {activeItem.subtitle}
            </p>

            <div className="mt-2.5 flex items-center gap-2.5 md:mt-5">
              <button
                type="button"
                onClick={() => jumpToIndex(Math.max(0, activeIdx - 1))}
                disabled={activeIdx === 0}
                aria-label="Previous milestone"
                className="cursor-pointer rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm transition hover:border-white/60 disabled:cursor-not-allowed disabled:opacity-35"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => jumpToIndex(Math.min(maxPos, activeIdx + 1))}
                disabled={activeIdx === maxPos}
                aria-label="Next milestone"
                className={`cursor-pointer rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] uppercase backdrop-blur-sm transition hover:border-white/60 disabled:cursor-not-allowed disabled:opacity-35 ${accentClass}`}
              >
                Next →
              </button>
            </div>
          </div>

          {/* PHOTO & STORY SIDE */}
          <div
            className={`relative h-[50vh] w-full overflow-hidden sm:h-[62vh] md:row-start-1 md:col-span-7 md:h-[72vh] ${
              activeSwapped ? 'md:col-start-1' : 'md:col-start-6'
            }`}
          >
            {(sameDecade
              ? [
                  { item: current, idx: currentIdx, y: -fraction * 100, opacity: 1 - fraction },
                  ...(currentIdx !== nextIdx
                    ? [
                        {
                          item: next,
                          idx: nextIdx,
                          y: (1 - fraction) * 100,
                          opacity: fraction,
                        },
                      ]
                    : []),
                ]
              : [{ item: activeItem, idx: activeIdx, y: 0, opacity: activeOpacity }]
            ).map(({ item, idx, y, opacity }) => {
              const alignClass =
                idx % 3 === 0
                  ? 'text-center md:text-left'
                  : idx % 3 === 1
                    ? 'text-center'
                    : 'text-center md:text-right';

              return (
                <div
                  key={item.year + item.title}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-1"
                  style={{
                    transform: `translateY(${y}%)`,
                    opacity,
                  }}
                >
                  {/* Framed Editorial Photo */}
                  <div className="mx-auto w-fit max-w-full overflow-hidden rounded-2xl border border-white/15 bg-black/45 p-1.5 shadow-[0_24px_64px_rgba(0,0,0,0.7)] md:p-2">
                    {item.secondaryImageUrl ? (
                      <div className="grid max-w-full grid-cols-2 gap-1.5">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="block max-h-[25vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[34vh] md:max-h-[42vh]"
                        />
                        <img
                          src={item.secondaryImageUrl}
                          alt={`${item.title} 2`}
                          className="block max-h-[25vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[34vh] md:max-h-[42vh]"
                        />
                      </div>
                    ) : (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="block max-h-[25vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[34vh] md:max-h-[42vh]"
                      />
                    )}
                  </div>

                  {/* Translucent Editorial Story Card */}
                  <div
                    className={`w-full max-w-xl rounded-xl border border-white/12 bg-black/50 px-5 py-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.55)] backdrop-blur-sm ${alignClass}`}
                  >
                    <span
                      className={`text-[10px] font-bold tracking-[0.22em] uppercase ${accentClass}`}
                    >
                      {item.year} • {item.subtitle}
                    </span>
                    <h2 className="mt-1 font-serif text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Bottom Timeline Scrubber Rail */}
        <footer className="z-20 flex items-center justify-between gap-4 border-t border-white/10 pt-3">
          <div className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 sm:gap-2.5">
            {entries.map((entry, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={`dot-${entry.year}-${entry.title}`}
                  type="button"
                  onClick={() => jumpToIndex(idx)}
                  title={`${entry.year} — ${entry.title}`}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase transition ${
                    isActive
                      ? `border border-white/35 bg-white/15 text-white`
                      : 'text-white/45 hover:bg-white/10 hover:text-white/85'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-amber-400' : 'bg-white/30'
                    }`}
                  />
                  <span>{entry.year}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden shrink-0 text-[10px] font-semibold tracking-[0.24em] text-white/50 uppercase lg:inline">
            Scroll · Keys · Click Year
          </span>
        </footer>
      </div>
    </div>
  );
}
