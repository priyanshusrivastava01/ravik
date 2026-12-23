import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';

const CompleteShelfSection = lazy(() =>
  import('./CompleteShelfSection').then((m) => ({
    default: m.CompleteShelfSection,
  })),
);
const GlimpsesSection = lazy(() =>
  import('./GlimpsesSection').then((m) => ({ default: m.GlimpsesSection })),
);
const CinemaHonorsPage = lazy(() =>
  import('./OfficialHighlightsSection').then((m) => ({
    default: m.CinemaHonorsPage,
  })),
);
const PublicServicePage = lazy(() =>
  import('./OfficialHighlightsSection').then((m) => ({
    default: m.PublicServicePage,
  })),
);
const OfficialContactPage = lazy(() =>
  import('./OfficialHighlightsSection').then((m) => ({
    default: m.OfficialContactPage,
  })),
);

const CHAPTERS = [
  { label: 'CINEMA', years: '1992 – Present', hash: '#/cinema' },
  { label: 'POLITICS', years: '2019 – Present', hash: '#/politics' },
  { label: 'PERSONAL', years: '1969 – Present', hash: '#/personal' },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const remap = (v: number, inMin: number, inMax: number) =>
  clamp01((v - inMin) / (inMax - inMin));

const SECTION_STOPS = [0, 1.0, 1.25, 1.48, 1.72, 1.98, 2.25] as const;

const nearestStopIndex = (value: number) => {
  let bestIdx = 0;
  let bestDist = Math.abs(SECTION_STOPS[0] - value);
  for (let i = 1; i < SECTION_STOPS.length; i++) {
    const dist = Math.abs(SECTION_STOPS[i] - value);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function EditorialHeroExperience() {
  const [progress, setProgress] = useState<number>(() => {
    const saved = sessionStorage.getItem('rk_progress');
    return saved ? parseFloat(saved) || 0 : 0;
  });

  const targetProgress = useRef(progress);
  const currentProgress = useRef(progress);
  const isAnimatingRef = useRef(false);
  const sectionIndexRef = useRef(nearestStopIndex(progress));
  const stepToRef = useRef<(direction: 1 | -1) => void>(() => { });
  const shelfWheelToRef = useRef<(deltaY: number) => void>(() => { });
  const resetToTopRef = useRef<() => void>(() => { });
  const mountedShelfRef = useRef(progress >= 0.95);
  const mountedGlimpsesRef = useRef(progress >= 1.05);
  const mountedHonorsRef = useRef(progress >= 1.3);
  const mountedServiceRef = useRef(progress >= 1.55);
  const mountedContactRef = useRef(progress >= 1.8);

  if (progress >= 0.95 && !isAnimatingRef.current) mountedShelfRef.current = true;
  if (progress >= 1.05) mountedGlimpsesRef.current = true;
  if (progress >= 1.3) mountedHonorsRef.current = true;
  if (progress >= 1.55) mountedServiceRef.current = true;
  if (progress >= 1.8) mountedContactRef.current = true;

  const handleShelfScroll = useCallback((deltaY: number) => {
    shelfWheelToRef.current(deltaY);
  }, []);

  // Smooth section-by-section scroll choreography (wheel + touch + keyboard)
  useEffect(() => {
    sectionIndexRef.current = nearestStopIndex(currentProgress.current);

    let rafId = 0;
    let isAnimating = false;
    let animStart = 0;
    let animDuration = 540;
    let animFrom = currentProgress.current;
    let animTo = currentProgress.current;
    let lockUntil = 0;
    let wheelAccum = 0;
    let lastWheelTime = 0;

    const ensureRaf = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (isAnimating) {
        const t = Math.max(0, Math.min(1, (now - animStart) / animDuration));
        const nextVal = Math.min(
          2.25,
          Math.max(0, animFrom + (animTo - animFrom) * easeOutCubic(t)),
        );
        currentProgress.current = nextVal;
        targetProgress.current = nextVal;
        setProgress(nextVal);
        if (t >= 1) {
          isAnimating = false;
          isAnimatingRef.current = false;
          currentProgress.current = animTo;
          targetProgress.current = animTo;
          setProgress(animTo);
          sessionStorage.setItem('rk_progress', String(animTo));
        }
      }
      if (isAnimating) {
        ensureRaf();
      }
    };

    const animateToIndex = (nextIdx: number) => {
      const clampedIdx = Math.max(0, Math.min(SECTION_STOPS.length - 1, nextIdx));
      if (clampedIdx === sectionIndexRef.current && Math.abs(currentProgress.current - SECTION_STOPS[clampedIdx]) < 0.001) {
        return;
      }
      const nextStop = SECTION_STOPS[clampedIdx];
      const dist = Math.abs(nextStop - currentProgress.current);
      if (dist < 0.001) return;

      sectionIndexRef.current = clampedIdx;
      animFrom = currentProgress.current;
      animTo = nextStop;
      animDuration = dist > 0.6 ? 680 : 540;
      animStart = performance.now();
      isAnimating = true;
      isAnimatingRef.current = true;
      lockUntil = animStart + animDuration + 220;
      wheelAccum = 0;
      ensureRaf();
    };

    const stepSection = (direction: 1 | -1) => {
      const now = performance.now();
      if (isAnimating || now < lockUntil) {
        return;
      }
      const nextIdx = sectionIndexRef.current + direction;
      if (nextIdx < 0 || nextIdx >= SECTION_STOPS.length) return;
      animateToIndex(nextIdx);
    };

    stepToRef.current = stepSection;
    shelfWheelToRef.current = (deltaY: number) => {
      const now = performance.now();
      if (now < lockUntil || isAnimating) {
        wheelAccum = 0;
        return;
      }
      if (now - lastWheelTime > 220) {
        wheelAccum = 0;
      }
      lastWheelTime = now;
      wheelAccum += deltaY;
      if (Math.abs(wheelAccum) >= 52) {
        const dir: 1 | -1 = wheelAccum > 0 ? 1 : -1;
        wheelAccum = 0;
        stepSection(dir);
      }
    };
    resetToTopRef.current = () => {
      sectionIndexRef.current = -1;
      animateToIndex(0);
    };

    let lastInternalScrollAt = 0;
    let touchGestureInternal = false;

    const findScrollableParent = (target: EventTarget | null): HTMLElement | null => {
      let el = target instanceof HTMLElement ? target : null;
      while (el && el !== document.body) {
        if (el.scrollHeight > el.clientHeight + 4) {
          if (el.classList.contains('overflow-y-auto')) return el;
          const style = window.getComputedStyle(el);
          if (style.overflowY === 'auto' || style.overflowY === 'scroll') return el;
        }
        el = el.parentElement;
      }
      // Fallback: check the active section's inner scrollable container
      const activeInner = document.querySelector<HTMLElement>(
        '[data-active-section="true"] .overflow-y-auto',
      );
      if (activeInner && activeInner.scrollHeight > activeInner.clientHeight + 4) {
        return activeInner;
      }
      return null;
    };

    const canScrollInDirection = (target: EventTarget | null, deltaY: number) => {
      const scroller = findScrollableParent(target);
      if (!scroller) return false;
      if (deltaY > 0) {
        return scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 4;
      }
      return scroller.scrollTop > 4;
    };

    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      if (canScrollInDirection(e.target, e.deltaY)) {
        lastInternalScrollAt = now;
        wheelAccum = 0;
        return;
      }
      if (now - lastInternalScrollAt < 450) {
        wheelAccum = 0;
        return;
      }
      e.preventDefault();
      if (now - lastWheelTime > 220) {
        wheelAccum = 0;
      }
      lastWheelTime = now;

      if (now < lockUntil || isAnimating) {
        wheelAccum = 0;
        return;
      }

      wheelAccum += e.deltaY;
      if (Math.abs(wheelAccum) >= 52) {
        const dir: 1 | -1 = wheelAccum > 0 ? 1 : -1;
        wheelAccum = 0;
        stepSection(dir);
      }
    };

    let touchStartY = 0;
    let touchSwiped = false;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
        touchSwiped = false;
        touchGestureInternal = false;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const dy = touchStartY - e.touches[0].clientY;
        if (Math.abs(dy) < 6) return;
        const now = performance.now();
        if (touchGestureInternal || canScrollInDirection(e.target, dy)) {
          touchGestureInternal = true;
          lastInternalScrollAt = now;
          return;
        }
        if (now - lastInternalScrollAt < 450) return;
        e.preventDefault();
        if (touchSwiped) return;
        if (Math.abs(dy) >= 42) {
          touchSwiped = true;
          stepSection(dy > 0 ? 1 : -1);
        }
      }
    };

    const onTouchEnd = () => {
      touchGestureInternal = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSection(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        animateToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        animateToIndex(SECTION_STOPS.length - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      stepToRef.current = () => { };
      resetToTopRef.current = () => { };
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Scroll-driven values (0.0 -> 1.0)
  const cloudRise = remap(progress, 0.0, 0.25);
  const creamMix = remap(progress, 0.22, 0.35);
  const nameScale = 2.6 - remap(progress, 0.25, 0.80) * 1.6; // Very large -> fits screen
  const wipeReveal = remap(progress, 0.35, 0.78); // Wave -> Portrait transition
  const chaptersReveal = remap(progress, 0.78, 1.0);
  const cinemaReveal = remap(progress, 0.78, 0.85);
  const politicsReveal = remap(progress, 0.84, 0.91);
  const personalReveal = remap(progress, 0.90, 0.96);
  const bioReveal = remap(progress, 0.95, 1.0);
  const shelfReveal = remap(progress, 1.05, 1.25);
  const nextPageReveal = remap(progress, 1.32, 1.48);
  const cinemaHonorsReveal = remap(progress, 1.50, 1.72);
  const publicServiceReveal = remap(progress, 1.75, 1.98);
  const officialContactReveal = remap(progress, 2.02, 2.25);

  const isBlueText = creamMix < 0.5;

  return (
    <main
      className="relative h-screen w-screen overflow-hidden select-none"
      style={{
        backgroundColor: creamMix < 0.5 ? '#2A5CA8' : '#F0EEE6',
        transition: 'background-color 300ms ease-out',
      }}
    >
      {/* Top Minimal Navigation Bar */}
      <header
        className={`pointer-events-auto fixed top-0 left-0 right-0 z-[60] flex items-center justify-between gap-2 border-b px-3.5 py-3.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase backdrop-blur-md transition-colors duration-300 sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.2em] md:px-12 ${isBlueText ||
          (cinemaHonorsReveal > 0.5 && publicServiceReveal < 0.5) ||
          officialContactReveal > 0.5
          ? 'border-white/15 bg-black/25 text-[#F0EEE6]'
          : 'border-black/10 bg-white/30 text-[#181818]'
          }`}
      >
        <div className="flex items-center gap-3 sm:gap-8 md:gap-16">
          <a href="#/cinema" className="transition-opacity hover:opacity-60">
            Cinema
          </a>
          <a href="#/politics" className="transition-opacity hover:opacity-60">
            Politics
          </a>
        </div>

        <a
          href="#/"
          onClick={() => {
            resetToTopRef.current();
            sessionStorage.setItem('rk_progress', '0');
          }}
          className="text-base font-black tracking-tighter italic transition-transform hover:scale-105 sm:text-lg"
          aria-label="Ravi Kishan Home"
        >
          RK
        </a>

        <div className="flex items-center gap-3 sm:gap-8 md:gap-16">
          <a href="#/personal" className="transition-opacity hover:opacity-60">
            Personal
          </a>
          <a href="#/explore" className="transition-opacity hover:opacity-60">
            Explore
          </a>
        </div>
      </header>

      {/* PHASE A (0.00 - 0.35): Blue Splash + Clouds rising from bottom + Silhouettes */}
      <div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
        style={{ opacity: 1 - creamMix }}
      >
        {/* Atmospheric radial depth & spotlight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(86, 146, 236, 0.32) 0%, rgba(42, 92, 168, 0) 52%, rgba(12, 28, 66, 0.58) 100%)',
          }}
        />

        {/* Subtle editorial dot-grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#F0EEE6 0.75px, transparent 0.75px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
          }}
        />

        {/* Warm spotlight halo behind portrait */}
        <div
          className="absolute top-1/2 left-1/2 h-[54vmin] w-[54vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8E62D]/10 blur-3xl"
          style={{ opacity: 0.9 - cloudRise * 0.7 }}
        />

        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: 0.9 - cloudRise * 0.75,
            transform: `scale(${1 + cloudRise * 0.85})`,
          }}
        >
          <span className="font-black tracking-[-0.08em] text-[#F0EEE6] text-[56vw] leading-none italic md:text-[42vw]">
            RK
          </span>
        </div>

        <div
          className="absolute inset-x-0 top-[10.5%] z-30 flex flex-col items-center px-4 text-center md:top-[11%]"
          style={{
            opacity: 1 - remap(progress, 0.14, 0.34),
            transform: `translateY(${-remap(progress, 0.14, 0.34) * 14}vh)`,
          }}
        >
          <span className="mb-1 font-serif text-xs italic tracking-[0.18em] text-[#E8E62D] md:text-sm">
            1992 — Present
          </span>
          <h1 className="font-serif text-4xl font-black tracking-tight text-[#F0EEE6] uppercase drop-shadow-[0_4px_20px_rgba(8,18,44,0.45)] sm:text-5xl md:text-6xl">
            Ravi Kishan
          </h1>
        </div>

        <div
          className="absolute inset-x-0 top-[21.5%] z-10 flex flex-col items-center md:top-[42%]"
          style={{
            opacity: 1 - creamMix,
            transform: `translateY(${-cloudRise * 32}vh) scale(${1 - cloudRise * 0.55})`,
          }}
        >
          <span className="mb-1 hidden self-start pl-[12vw] font-serif text-xs italic text-[#E8E62D] md:block md:text-sm">
            1992 — Present
          </span>
          <h2 className="text-center font-black tracking-tighter text-[#E8E62D] text-[11.5vw] leading-[0.88] uppercase md:text-[13vw] md:leading-[0.85]">
            THE JOURNEY
          </h2>
        </div>

        <div
          className="relative z-20 mt-36 flex h-[52vh] items-end justify-center px-4 pb-0 md:mt-32 md:h-[63vh] md:px-12"
          style={{
            transform: `translateY(${-cloudRise * 20}px) scale(${1 - cloudRise * 0.05})`,
            maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
          }}
        >
          <img
            src="/images/hero-cutout.webp"
            alt="Ravi Kishan"
            width={753}
            height={1200}
            fetchPriority="high"
            decoding="async"
            className="h-full w-auto max-w-[88vw] object-contain object-bottom drop-shadow-[0_16px_24px_rgba(8,18,44,0.38)] brightness-[0.98] contrast-[1.03]"
          />
        </div>

        {/* Bottom editorial metadata & scroll cue */}
        <div
          className="absolute inset-x-6 bottom-6 z-20 flex items-center justify-between text-[10px] font-semibold tracking-[0.22em] text-[#F0EEE6]/75 uppercase md:inset-x-12 md:bottom-8"
          style={{ opacity: Math.max(0, 1 - cloudRise * 2.5) }}
        >
          <span className="hidden sm:inline">700+ Films · 2× MP</span>
          <div className="mx-auto flex items-center gap-3 text-[#E8E62D] sm:mx-0">
            <span className="h-[1px] w-6 bg-[#E8E62D]/70" />
            <span>Scroll to Explore</span>
            <span className="h-[1px] w-6 bg-[#E8E62D]/70" />
          </div>
          <span className="hidden sm:inline">Cinema · Politics · Life</span>
        </div>
      </div>

      {/* PHASE B (0.25 - 1.00): Cream Hero + Scaling Name + Frame Wipe + Chapters */}
      <div
        className="relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-12"
        style={{
          opacity: creamMix * (1 - shelfReveal),
          pointerEvents: creamMix > 0.5 && shelfReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        {/* Rotating Subtle Warm Editorial Rays Behind Portrait (circulates on scroll) */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[180vmax] w-[180vmax] -translate-x-1/2 -translate-y-1/2 opacity-45"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, rgba(212, 175, 55, 0.22) 0deg 14deg, rgba(240, 238, 230, 0) 14deg 28deg, rgba(217, 45, 32, 0.1) 28deg 40deg, rgba(240, 238, 230, 0) 40deg 56deg, rgba(200, 90, 23, 0.14) 56deg 70deg, rgba(240, 238, 230, 0) 70deg 90deg)',
            transform: `rotate(${progress * 140}deg) scale(${0.95 + creamMix * 0.15})`,
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 48%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 48%, transparent 78%)',
          }}
        />
        <div
          className="flex w-full max-w-[96vw] items-center justify-center gap-2.5 sm:gap-5 md:gap-8"
          style={{
            transform: `scale(${nameScale}) translateY(${chaptersReveal * -16}px)`,
            transformOrigin: 'center center',
          }}
        >
          <h1 className="font-black tracking-tighter text-[#D92D20] text-[9.5vw] leading-none uppercase sm:text-[11vw]">
            RAVI
          </h1>

          <div className="relative aspect-square w-[24vw] min-w-[84px] max-w-[240px] shrink-0 border border-[#D92D20] p-1 sm:p-1.5">
            <div className="relative h-full w-full overflow-hidden bg-[#111]">
              <div
                className="absolute inset-0 bg-gradient-to-tr from-[#0B4F4A] via-[#D92D20] to-[#1D3557]"
                style={{ opacity: 1 - wipeReveal }}
              />
              <img
                src="/images/gallery/traditional-crimson-kurta.webp"
                alt="Ravi Kishan"
                className="h-full w-full object-cover object-top"
                style={{
                  clipPath: `circle(${Math.round(wipeReveal * 120)}% at 50% 65%)`,
                }}
              />
            </div>
          </div>

          <h1 className="font-black tracking-tighter text-[#D92D20] text-[9.5vw] leading-none uppercase sm:text-[11vw]">
            KISHAN
          </h1>
        </div>

        <nav
          aria-label="Chapters"
          className="mt-4 flex flex-col items-center gap-1"
        >
          {CHAPTERS.map((ch, idx) => {
            const itemReveal =
              idx === 0 ? cinemaReveal : idx === 1 ? politicsReveal : personalReveal;
            return (
              <a
                key={ch.label}
                href={ch.hash}
                className="group flex items-baseline gap-2.5 text-[#181818] transition-colors hover:text-[#D92D20]"
                style={{
                  opacity: itemReveal,
                  transform: `translateY(${(1 - itemReveal) * 20}px)`,
                }}
              >
                <span className="text-xl font-black tracking-tight uppercase md:text-2xl">
                  {ch.label}
                </span>
                <span className="font-serif text-xs italic text-neutral-600 group-hover:text-[#D92D20]">
                  {ch.years}
                </span>
              </a>
            );
          })}
        </nav>

        <p
          className="mt-4 max-w-2xl text-center text-sm font-medium leading-relaxed text-[#181818] md:text-base"
          style={{
            opacity: bioReveal,
            transform: `translateY(${(1 - bioReveal) * 20}px)`,
          }}
        >
          From a small-town dreamer to an icon of Indian cinema and public service—three
          decades of relentless craft, resilience, and voice.
        </p>
      </div>

      {/* PHASE C: Working Volumes bookshelf (from ThreeUI) */}
      <section
        className="fixed inset-0 z-[35] h-screen w-screen"
        style={{
          opacity: shelfReveal * (1 - nextPageReveal),
          visibility: shelfReveal > 0.01 && nextPageReveal < 0.99 ? 'visible' : 'hidden',
          pointerEvents: shelfReveal > 0.5 && nextPageReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        {mountedShelfRef.current && (
          <Suspense fallback={null}>
            <CompleteShelfSection
              active={shelfReveal > 0.5 && nextPageReveal < 0.5}
              visible={shelfReveal > 0.01 && nextPageReveal < 0.99}
              onScroll={handleShelfScroll}
            />
          </Suspense>
        )}
      </section>

      {/* PHASE D (1.32 - 1.48): Light Blue Glimpses Page */}
      <section
        data-active-section={nextPageReveal > 0.5 && cinemaHonorsReveal < 0.5 ? 'true' : undefined}
        className="fixed inset-0 z-40 h-screen w-screen bg-[#DCEBFA]"
        style={{
          opacity: nextPageReveal * (1 - cinemaHonorsReveal),
          transform: `translateY(${(1 - nextPageReveal) * 40}px)`,
          pointerEvents: nextPageReveal > 0.5 && cinemaHonorsReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        {mountedGlimpsesRef.current && (
          <Suspense fallback={null}>
            <GlimpsesSection active={nextPageReveal > 0.35} />
          </Suspense>
        )}
      </section>

      {/* PHASE E (1.50 - 1.72): Cinema & Honors (cinematic iris spotlight reveal) */}
      <section
        data-active-section={cinemaHonorsReveal > 0.5 && publicServiceReveal < 0.5 ? 'true' : undefined}
        className="fixed inset-0 z-50 h-screen w-screen bg-[#0D0D0F]"
        style={{
          opacity: cinemaHonorsReveal > 0.01 ? 1 : 0,
          clipPath: `circle(${Math.round(cinemaHonorsReveal * 115)}% at 50% 50%)`,
          transform: `scale(${1.08 - cinemaHonorsReveal * 0.08})`,
          pointerEvents: cinemaHonorsReveal > 0.5 && publicServiceReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        {mountedHonorsRef.current && (
          <Suspense fallback={null}>
            <CinemaHonorsPage />
          </Suspense>
        )}
      </section>

      {/* PHASE F (1.75 - 1.98): Public Service & Initiatives (curtain clip-path reveal) */}
      <section
        data-active-section={publicServiceReveal > 0.5 && officialContactReveal < 0.5 ? 'true' : undefined}
        className="fixed inset-0 z-50 h-screen w-screen bg-[#FAF6EE]"
        style={{
          opacity: publicServiceReveal > 0.02 ? 1 : 0,
          clipPath: `inset(${(1 - publicServiceReveal) * 50}% 0% ${(1 - publicServiceReveal) * 50}% 0%)`,
          pointerEvents: publicServiceReveal > 0.5 && officialContactReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        {mountedServiceRef.current && (
          <Suspense fallback={null}>
            <PublicServicePage />
          </Suspense>
        )}
      </section>

      {/* PHASE G (2.02 - 2.25): Official Offices & Contact (zoom-in depth reveal) */}
      <section
        data-active-section={officialContactReveal > 0.5 ? 'true' : undefined}
        className="fixed inset-0 z-50 h-screen w-screen bg-[#F4F6F9]"
        style={{
          opacity: officialContactReveal,
          transform: `scale(${0.88 + officialContactReveal * 0.12})`,
          pointerEvents: officialContactReveal > 0.5 ? 'auto' : 'none',
        }}
      >
        {mountedContactRef.current && (
          <Suspense fallback={null}>
            <OfficialContactPage />
          </Suspense>
        )}
      </section>
    </main>
  );
}

