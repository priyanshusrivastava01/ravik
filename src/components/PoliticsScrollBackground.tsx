interface PoliticsScrollBackgroundProps {
  progress: number;
}

const MILESTONES = [
  { year: '2025', bg: '#4A2C22' }, // Warm Bronze Espresso (Sansad Ratna Award)
  { year: '2024', bg: '#2C4268' }, // Civic Slate Blue (Second Term Mandate)
  { year: '2021', bg: '#6E352C' }, // Heritage Terracotta (UP Gaurav Samman)
  { year: '2019', bg: '#8C431C' }, // Warm Saffron Ochre (Gorakhpur Victory)
  { year: '2017', bg: '#7A3E1E' }, // Burnt Amber (Joining BJP)
  { year: '2014', bg: '#334155' }, // Calm Steel Slate (Entered Politics)
];

export function PoliticsScrollBackground({ progress }: PoliticsScrollBackgroundProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const idx = Math.min(
    MILESTONES.length - 1,
    Math.max(0, Math.round(clamped * (MILESTONES.length - 1)))
  );
  const active = MILESTONES[idx];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-700 ease-out"
      style={{ backgroundColor: active.bg }}
    >
      {/* Subtle Warm Ambient Glow synced with saffron accent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 42%, rgba(251, 146, 60, 0.14) 0%, transparent 58%)',
        }}
      />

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
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.18)',
          }}
        >
          {active.year}
        </span>
      </div>
    </div>
  );
}
