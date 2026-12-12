interface PoliticsScrollBackgroundProps {
  progress: number;
}

const MILESTONES = [
  { year: '2014', bg: '#0F172A' },
  { year: '2017', bg: '#9A3412' },
  { year: '2019', bg: '#064E3B' },
  { year: '2021', bg: '#7F1D1D' },
  { year: '2024', bg: '#1E3A8A' },
  { year: '2025', bg: '#09090B' },
];

export function PoliticsScrollBackground({ progress }: PoliticsScrollBackgroundProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const idx = Math.min(
    MILESTONES.length - 1,
    Math.floor(clamped * MILESTONES.length)
  );
  const active = MILESTONES[idx];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-700 ease-out"
      style={{ backgroundColor: active.bg }}
    >
      {/* Subtle Paper / Film Grain */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 0.75px, transparent 0.75px)',
          backgroundSize: '8px 8px',
        }}
      />

      {/* Giant Outlined Year Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translateX(${(0.5 - clamped) * 140}px)`,
          transition: 'transform 200ms ease-out',
        }}
      >
        <span
          className="font-black tracking-tighter text-[28vw] leading-none select-none"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.16)',
          }}
        >
          {active.year}
        </span>
      </div>

      {/* Bottom Timeline Ruler */}
      <div className="absolute inset-x-8 bottom-6 md:inset-x-16">
        <div className="relative h-[1px] w-full bg-white/20">
          <div
            className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-200"
            style={{ left: `${clamped * 100}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-medium tracking-[0.2em] text-white/45">
          {MILESTONES.map((m, i) => (
            <span
              key={m.year}
              className={i === idx ? 'font-bold text-white/90' : ''}
            >
              {m.year}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
