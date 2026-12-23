import { useRef } from 'react';
import { EditorialGallery } from '../components/EditorialGallery';
import { useRootScrollProgress } from '../hooks/useScrollChoreography';

export function ExplorePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useRootScrollProgress(rootRef);

  return (
    <div
      ref={rootRef}
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#0C0B0E] text-[#F0EEE6] selection:bg-[#E8E62D] selection:text-[#0C0B0E]"
    >
      {/* Sticky Minimal Navigation + Gold Scroll Progress Rail */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0C0B0E]/90 text-[11px] font-semibold tracking-[0.2em] uppercase backdrop-blur-md">
        <div className="flex items-center justify-between gap-2 px-3.5 py-3.5 text-[9.5px] tracking-[0.12em] sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.2em] md:px-12">
          <div className="flex items-center gap-3 sm:gap-6 md:gap-12">
            <a href="#/cinema" className="transition-opacity hover:opacity-60">
              Cinema
            </a>
            <a href="#/politics" className="transition-opacity hover:opacity-60">
              Politics
            </a>
          </div>

          <a
            href="#/"
            className="text-base font-black tracking-tighter italic transition-transform hover:scale-105 sm:text-lg"
            aria-label="Ravi Kishan Home"
          >
            RK
          </a>

          <div className="flex items-center gap-3 sm:gap-6 md:gap-12">
            <a href="#/personal" className="transition-opacity hover:opacity-60">
              Personal
            </a>
            <a href="#/explore" className="text-[#E8E62D]">
              Explore
            </a>
          </div>
        </div>
        {/* GPU-composited scroll progress indicator */}
        <div className="h-[2px] w-full bg-white/5">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#D4AF37] via-[#F7E39B] to-[#C85A17]"
            style={{ transform: 'scaleX(var(--scroll-p, 0))' }}
          />
        </div>
      </header>

      {/* Main Content: Photo Gallery Only */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 md:px-12">
        <EditorialGallery />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-white/10 bg-black/45 px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-serif text-xl font-black italic tracking-tight text-[#F0EEE6]">
              RK · Ravi Kishan
            </p>
            <p className="mt-1 text-[11px] tracking-[0.18em] text-[#F0EEE6]/55 uppercase">
              Cinema · Public Service · Personal
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-6 text-[11px] font-semibold tracking-[0.2em] text-[#F0EEE6]/75 uppercase"
          >
            <a href="#/" className="transition hover:text-[#D4AF37]">
              Home
            </a>
            <a href="#/cinema" className="transition hover:text-[#D4AF37]">
              Cinema
            </a>
            <a href="#/politics" className="transition hover:text-[#D4AF37]">
              Politics
            </a>
            <a href="#/personal" className="transition hover:text-[#D4AF37]">
              Personal
            </a>
            <a href="#/explore" className="text-[#D4AF37]">
              Explore
            </a>
          </nav>

          <p className="text-[11px] text-[#F0EEE6]/45">© 2026 Ravi Kishan</p>
        </div>
      </footer>
    </div>
  );
}
