interface PersonalScrollBackgroundProps {
  progress: number;
}

const PERSONAL_MILESTONES = [
  { year: '1969', bg: '#2E4A44' }, // Warm Kerakat Sage Teal
  { year: '1993', bg: '#4A3348' }, // Warm Velvet Plum
  { year: '2023', bg: '#2B425E' }, // Honor Slate Blue
  { year: '2026', bg: '#5A4426' }, // Warm Temple Amber
];

export function PersonalScrollBackground({ progress }: PersonalScrollBackgroundProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const idx = Math.min(
    PERSONAL_MILESTONES.length - 1,
    Math.max(0, Math.round(clamped * (PERSONAL_MILESTONES.length - 1))),
  );
  const active = PERSONAL_MILESTONES[idx];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-700 ease-out"
      style={{ backgroundColor: active.bg }}
    >
      {/* Subtle Warm Ambient Glow synced with amber accent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 64% 40%, rgba(251, 191, 36, 0.14) 0%, transparent 58%)',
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
