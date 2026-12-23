import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';

const FannedBooksShowcase = lazy(() =>
  import('./FannedBooksShowcase').then((m) => ({
    default: m.FannedBooksShowcase,
  })),
);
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

export function EditorialHeroExperience() {
  const [entered, setEntered] = useState<boolean>(() => {
    return sessionStorage.getItem('rk_entered') === '1';
  });
  const [percent, setPercent] = useState(0);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState<number>(() => {
    const saved = sessionStorage.getItem('rk_progress');
    return saved ? parseFloat(saved) || 0 : 0;
  });

  const targetProgress = useRef(progress);
  const currentProgress = useRef(progress);

  const handleShelfScroll = useCallback((deltaY: number) => {
    targetProgress.current = Math.min(
      2.51,
      Math.max(0, targetProgress.current + deltaY * 0.0008),
    );
  }, []);

  useEffect(() => {
    sessionStorage.setItem('rk_entered', entered ? '1' : '0');
  }, [entered]);

  useEffect(() => {
    sessionStorage.setItem('rk_progress', String(progress));
  }, [progress]);

  // Stage 1: Percentage counter 0 -> 100% -> ENTER
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 1500;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Scroll-driven choreography after ENTER (wheel + touch)
  useEffect(() => {
    if (!entered) return;

    const snapPoints = [1.52, 1.74, 1.98, 2.24, 2.51];
    let rafId = 0;
    const animate = () => {
      const diff = targetProgress.current - currentProgress.current;
      if (Math.abs(diff) > 0.0004) {
        currentProgress.current += diff * 0.12;
        setProgress(currentProgress.current);
      } else if (targetProgress.current > 1.35) {
        const nearest = snapPoints.reduce((prev, curr) =>
          Math.abs(curr - targetProgress.current) < Math.abs(prev - targetProgress.current)
            ? curr
            : prev
        );
        if (Math.abs(nearest - targetProgress.current) > 0.002) {
          targetProgress.current = nearest;
        }
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetProgress.current = Math.min(2.51, Math.max(0, targetProgress.current + e.deltaY * 0.0008));
    };

    let lastTouchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        const y = e.touches[0].clientY;
        const delta = (lastTouchY - y) * 0.0015;
        lastTouchY = y;
        targetProgress.current = Math.min(2.51, Math.max(0, targetProgress.current + delta));
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        targetProgress.current = Math.min(2.51, targetProgress.current + 0.18);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        targetProgress.current = Math.max(0, targetProgress.current - 0.18);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [entered]);

  // Pre-ENTER screen
  if (!entered) {
    return (
      <main className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#2A5CA8] select-none">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-95">
          <span className="font-black tracking-[-0.08em] text-[#F0EEE6] text-[42vw] leading-none italic">
            RK
          </span>
        </div>

        <div className="relative z-10 flex h-[68vh] items-end justify-center">
          <img
            src="/images/portrait.webp"
            alt="Ravi Kishan"
            width={1024}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className="h-full w-auto max-w-[85vw] object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
            }}
          />
        </div>

        <div className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2">
          {!ready ? (
            <div className="flex items-center gap-4 text-sm font-black tracking-[0.2em] text-[#E8E62D]">
              <span className="h-[2px] w-10 bg-[#E8E62D]" />
              <span>{percent}%</span>
              <span className="h-[2px] w-10 bg-[#E8E62D]" />
            </div>
          ) : (
            <button
              onClick={() => setEntered(true)}
              className="group flex cursor-pointer items-center gap-4 text-sm font-black tracking-[0.25em] text-[#E8E62D] uppercase transition-transform hover:scale-110"
            >
              <span className="h-[2px] w-10 bg-[#E8E62D] transition-all group-hover:w-14" />
              <span>ENTER</span>
              <span className="h-[2px] w-10 bg-[#E8E62D] transition-all group-hover:w-14" />
            </button>
          )}
        </div>
      </main>
    );
  }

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
  const showcaseReveal = remap(progress, 1.05, 1.25);
  const shelfReveal = remap(progress, 1.32, 1.52);
  const nextPageReveal = remap(progress, 1.58, 1.74);
  const cinemaHonorsReveal = remap(progress, 1.76, 1.98);
  const publicServiceReveal = remap(progress, 2.01, 2.24);
  const officialContactReveal = remap(progress, 2.28, 2.51);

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
        className={`fixed top-0 left-0 right-0 z-[60] flex items-center justify-between border-b px-6 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase backdrop-blur-md transition-colors duration-300 md:px-12 ${
          isBlueText ||
          (cinemaHonorsReveal > 0.5 && publicServiceReveal < 0.5) ||
          officialContactReveal > 0.5
            ? 'border-white/15 bg-black/25 text-[#F0EEE6]'
            : 'border-black/10 bg-white/30 text-[#181818]'
        }`}
      >
        <div className="flex items-center gap-8 md:gap-16">
          <a href="#/cinema" className="transition-opacity hover:opacity-60">
            Cinema
          </a>
          <a href="#/politics" className="hidden transition-opacity hover:opacity-60 sm:inline">
            Politics
          </a>
        </div>

        <a
          href="#/"
          onClick={() => {
            targetProgress.current = 0;
            currentProgress.current = 0;
            setProgress(0);
            sessionStorage.setItem('rk_progress', '0');
          }}
          className="text-lg font-black tracking-tighter italic transition-transform hover:scale-105"
          aria-label="Ravi Kishan Home"
        >
          RK
        </a>

        <div className="flex items-center gap-8 md:gap-16">
          <a href="#/personal" className="hidden transition-opacity hover:opacity-60 sm:inline">
            Personal
          </a>
          <a href="#/cinema" className="transition-opacity hover:opacity-60">
            Explore
          </a>
        </div>
      </header>

      {/* PHASE A (0.00 - 0.35): Blue Splash + Clouds rising from bottom + Silhouettes */}
      <div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        style={{ opacity: 1 - creamMix }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: 0.9 - cloudRise * 0.75,
            transform: `scale(${1 + cloudRise * 0.85})`,
          }}
        >
          <span className="font-black tracking-[-0.08em] text-[#F0EEE6] text-[42vw] leading-none italic">
            RK
          </span>
        </div>

        <div
          className="absolute inset-x-0 top-[42%] z-10 flex flex-col items-center"
          style={{
            opacity: 1 - creamMix,
            transform: `translateY(${-cloudRise * 32}vh) scale(${1 - cloudRise * 0.55})`,
          }}
        >
          <span className="mb-1 self-start pl-[12vw] font-serif text-xs italic text-[#E8E62D] md:text-sm">
            1992 — Present
          </span>
          <h2 className="text-center font-black tracking-tighter text-[#E8E62D] text-[13vw] leading-[0.85] uppercase">
            THE JOURNEY
          </h2>
        </div>

        <div
          className="relative z-20 mt-28 flex h-[52vh] items-end justify-center pb-4"
          style={{
            transform: `translateY(${-cloudRise * 20}px) scale(${1 - cloudRise * 0.05})`,
          }}
        >
          <img
            src="/images/portrait.webp"
            alt="Ravi Kishan"
            className="h-full w-auto max-w-[85vw] object-contain"
            style={{
              maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
            }}
          />
        </div>




      </div>

      {/* PHASE B (0.25 - 1.00): Cream Hero + Scaling Name + Frame Wipe + Chapters */}
      <div
        className="relative z-20 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-12"
        style={{
          opacity: creamMix * (1 - showcaseReveal),
          pointerEvents: creamMix > 0.5 && showcaseReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        {/* Rotating Radial Prism Light-Rays Behind Portrait (circulates on scroll) */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[180vmax] w-[180vmax] -translate-x-1/2 -translate-y-1/2 opacity-65 blur-md"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, #D92D20 0deg 12deg, #E8E62D 12deg 22deg, #2A9D8F 22deg 34deg, #2A5CA8 34deg 48deg, #9B2C8E 48deg 62deg, #F4A261 62deg 74deg, #D92D20 74deg 90deg)',
            transform: `rotate(${progress * 140}deg) scale(${0.95 + creamMix * 0.15})`,
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, transparent 82%)',
          }}
        />
          <div
            className="flex w-full max-w-[96vw] items-center justify-center gap-4 md:gap-8"
            style={{
              transform: `scale(${nameScale}) translateY(${chaptersReveal * -16}px)`,
              transformOrigin: 'center center',
            }}
          >
            <h1 className="font-black tracking-tighter text-[#D92D20] text-[12vw] leading-none uppercase md:text-[11vw]">
              RAVI
            </h1>

            <div className="relative aspect-square w-[22vw] max-w-[240px] min-w-[130px] shrink-0 border border-[#D92D20] p-1.5">
              <div className="relative h-full w-full overflow-hidden bg-[#111]">
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#0B4F4A] via-[#D92D20] to-[#1D3557]"
                  style={{ opacity: 1 - wipeReveal }}
                />
                <img
                  src="/images/portrait.webp"
                  alt="Ravi Kishan"
                  className="h-full w-full object-cover object-top"
                  style={{
                    clipPath: `circle(${Math.round(wipeReveal * 120)}% at 50% 65%)`,
                  }}
                />
              </div>
            </div>

            <h1 className="font-black tracking-tighter text-[#D92D20] text-[12vw] leading-none uppercase md:text-[11vw]">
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

      {/* PHASE C (1.05 - 1.25): Separate Full-Screen 3D Fanned-Book Section */}
      <section
        className="absolute inset-0 z-30 flex items-center justify-center pt-12"
        style={{
          opacity: showcaseReveal * (1 - shelfReveal),
          visibility: showcaseReveal > 0.01 && shelfReveal < 0.99 ? 'visible' : 'hidden',
          transform: `translateY(${(1 - showcaseReveal) * 40 - shelfReveal * 60}px)`,
          pointerEvents: showcaseReveal > 0.5 && shelfReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        <Suspense fallback={null}>
          <FannedBooksShowcase
            isActive={showcaseReveal > 0.5 && shelfReveal < 0.5}
            scrollProgress={showcaseReveal}
          />
        </Suspense>
      </section>

      {/* PHASE C2: Working Volumes bookshelf (from ThreeUI) */}
      <section
        className="fixed inset-0 z-[35] h-screen w-screen"
        style={{
          opacity: shelfReveal * (1 - nextPageReveal),
          visibility: shelfReveal > 0.01 && nextPageReveal < 0.99 ? 'visible' : 'hidden',
          pointerEvents: shelfReveal > 0.5 && nextPageReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        <Suspense fallback={null}>
          <CompleteShelfSection
            active={shelfReveal > 0.5 && nextPageReveal < 0.5}
            visible={shelfReveal > 0.01 && nextPageReveal < 0.99}
            onScroll={handleShelfScroll}
          />
        </Suspense>
      </section>

      {/* PHASE D (1.32 - 1.48): Light Blue Glimpses Page */}
      <section
        className="fixed inset-0 z-40 h-screen w-screen bg-[#DCEBFA]"
        style={{
          opacity: nextPageReveal * (1 - cinemaHonorsReveal),
          transform: `translateY(${(1 - nextPageReveal) * 40}px)`,
          pointerEvents: nextPageReveal > 0.5 && cinemaHonorsReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        <Suspense fallback={null}>
          <GlimpsesSection active={nextPageReveal > 0.35} />
        </Suspense>
      </section>

      {/* PHASE E (1.50 - 1.72): Cinema & Honors (slides in from right + subtle scale) */}
      <section
        className="fixed inset-0 z-50 h-screen w-screen bg-[#0D0D0F]"
        style={{
          opacity: cinemaHonorsReveal > 0.02 ? 1 : 0,
          transform: `translateX(${(1 - cinemaHonorsReveal) * 100}vw) scale(${0.94 + cinemaHonorsReveal * 0.06})`,
          pointerEvents: cinemaHonorsReveal > 0.5 && publicServiceReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        <Suspense fallback={null}>
          <CinemaHonorsPage />
        </Suspense>
      </section>

      {/* PHASE F (1.75 - 1.98): Public Service & Initiatives (curtain clip-path reveal) */}
      <section
        className="fixed inset-0 z-50 h-screen w-screen bg-[#FAF6EE]"
        style={{
          opacity: publicServiceReveal > 0.02 ? 1 : 0,
          clipPath: `inset(${(1 - publicServiceReveal) * 50}% 0% ${(1 - publicServiceReveal) * 50}% 0%)`,
          pointerEvents: publicServiceReveal > 0.5 && officialContactReveal < 0.5 ? 'auto' : 'none',
        }}
      >
        <Suspense fallback={null}>
          <PublicServicePage />
        </Suspense>
      </section>

      {/* PHASE G (2.02 - 2.25): Official Offices & Contact (zoom-in depth reveal) */}
      <section
        className="fixed inset-0 z-50 h-screen w-screen bg-[#F4F6F9]"
        style={{
          opacity: officialContactReveal,
          transform: `scale(${0.88 + officialContactReveal * 0.12})`,
          pointerEvents: officialContactReveal > 0.5 ? 'auto' : 'none',
        }}
      >
        <Suspense fallback={null}>
          <OfficialContactPage />
        </Suspense>
      </section>
    </main>
  );
}

