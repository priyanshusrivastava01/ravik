import { useState } from 'react';

export function CinemaHonorsPage() {
  return (
    <div className="relative flex h-full w-full items-start justify-center overflow-y-auto touch-pan-y bg-[#0B0A0C] px-4 pt-20 pb-10 text-[#F0EEE6] md:items-center md:px-12 md:pt-16 md:pb-6">
      {/* Cinematic gold & crimson spotlight atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 28%, rgba(212, 175, 55, 0.16) 0%, transparent 45%), radial-gradient(circle at 82% 76%, rgba(168, 72, 24, 0.18) 0%, transparent 48%), linear-gradient(180deg, #0D0B0E 0%, #09080A 100%)',
        }}
      />

      {/* Subtle dot-grain texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: 'radial-gradient(rgba(240,238,230,0.9) 1px, transparent 0)',
          backgroundSize: '4px 4px',
        }}
      />

      {/* Oversized faint editorial watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <span className="font-serif text-[20vw] font-black italic tracking-tighter text-[#D4AF37]/[0.045]">
          CINEMA
        </span>
      </div>

      {/* Subtle cinema film-strip accents on wide screens */}
      <div className="pointer-events-none absolute inset-y-16 left-4 hidden flex-col justify-between opacity-25 lg:flex">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={`l-${i}`} className="h-3.5 w-2 rounded-[2px] border border-[#D4AF37]/70" />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-16 right-4 hidden flex-col justify-between opacity-25 lg:flex">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={`r-${i}`} className="h-3.5 w-2 rounded-[2px] border border-[#D4AF37]/70" />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D4AF37]/25 pb-3.5">
          <div>
            <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37] uppercase">
              Silver Screen Legacy · 1992 – Present
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-wide text-[#F0EEE6] md:text-4xl">
              Cinema &amp; Honors
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['Bhojpuri', 'Hindi', 'Telugu'].map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F0EEE6]/85 uppercase"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        {/* Luxury Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Left Hero Stat Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#1B1710]/90 via-[#12100E]/90 to-[#0E0C0B]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:col-span-4">
            <div>
              <span className="inline-block text-[10px] font-bold tracking-[0.24em] text-[#D4AF37]/80 uppercase">
                Career Milestone
              </span>
              <p className="mt-2 bg-gradient-to-r from-[#F7E39B] via-[#D4AF37] to-[#B8862B] bg-clip-text font-serif text-6xl font-bold leading-none text-transparent md:text-7xl">
                300+
              </p>
              <p className="mt-2 text-xs font-semibold tracking-[0.24em] text-[#F0EEE6]/75 uppercase">
                Feature Films
              </p>

              <p className="mt-5 border-l-2 border-[#D4AF37]/50 pl-3.5 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/80 md:text-[13px]">
                &ldquo;Spanning over three decades across Bhojpuri, Bollywood, and Telugu cinema,
                delivering both commercial blockbusters and acclaimed dramatic roles.&rdquo;
              </p>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
              {[
                { label: 'Filmfare & IIFA', value: 'Laapataa Ladies · 2024' },
                { label: 'Revival Icon', value: 'Saiyaan Hamar · 2003' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold tracking-[0.12em] text-[#D4AF37] uppercase">
                    {item.label}
                  </span>
                  <span className="text-[#F0EEE6]/75">{item.value}</span>
                </div>
              ))}

              <a
                href="#/cinema"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/12 px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-[#F7E39B] uppercase transition-all hover:bg-[#D4AF37]/25"
              >
                <span>Explore Full Filmography</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Feature Showcase Cards */}
          <div className="grid grid-cols-1 gap-4 md:col-span-8 md:grid-cols-2">
            <article className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-[#D4AF37]/45">
              <div>
                <span className="font-serif text-[11px] font-bold tracking-[0.22em] text-[#D4AF37]/75 uppercase">
                  01 · Regional Icon
                </span>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#F7E39B] md:text-xl">
                  Elevating Bhojpuri Cinema
                </h3>
                <p className="mt-2 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/80 md:text-[13px]">
                  &ldquo;Following his landmark breakthrough in Saiyaan Hamar (2003), he became a
                  driving force in taking regional cinema to national and global audiences.&rdquo;
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-black/50 p-1.5">
                <img
                  src="/images/cinema-award.webp"
                  alt="Cinema Award"
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-48 w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </article>

            <article className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-[#D4AF37]/45">
              <div>
                <span className="font-serif text-[11px] font-bold tracking-[0.22em] text-[#D4AF37]/75 uppercase">
                  02 · Critical Acclaim
                </span>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#F7E39B] md:text-xl">
                  Awards &amp; Recognition
                </h3>
                <p className="mt-2 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/80 md:text-[13px]">
                  &ldquo;Honored across regional and national film platforms for iconic characters
                  and enduring screen presence.&rdquo;
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-black/50 p-1.5">
                <img
                  src="/images/cinema-highlight.webp"
                  alt="Filmography Highlight"
                  width={1920}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-48 w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PublicServicePage() {
  return (
    <div className="relative flex h-full w-full items-start justify-center overflow-y-auto touch-pan-y bg-[#FAF5EB] px-4 pt-20 pb-10 text-[#181818] md:items-center md:px-12 md:pt-16 md:pb-6">
      {/* Warm saffron & ivory radial depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(200, 90, 23, 0.12) 0%, transparent 46%), radial-gradient(circle at 84% 78%, rgba(217, 119, 6, 0.13) 0%, transparent 48%), linear-gradient(180deg, #FCF8F0 0%, #F5ECDC 100%)',
        }}
      />

      {/* Architectural dot-grid with soft edge fade */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(#C85A17 0.75px, transparent 0.75px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at center, black 42%, transparent 84%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 42%, transparent 84%)',
        }}
      />

      {/* Oversized faint editorial watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <span className="font-serif text-[19vw] font-black italic tracking-tighter text-[#C85A17]/[0.05]">
          SERVICE
        </span>
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5">
        {/* Editorial Header + Key Public Service Metrics */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#C85A17]/25 pb-3.5">
          <div>
            <p className="text-[10px] font-bold tracking-[0.28em] text-[#C85A17] uppercase">
              Gorakhpur · Lok Sabha Constituency
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-wide text-[#181818] md:text-4xl">
              Public Service &amp; Initiatives
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { value: '2× MP', label: '2019 & 2024' },
              { value: 'Sansad Ratna', label: 'Awardee · 2025' },
              { value: '120+ Questions', label: 'Lok Sabha' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[#C85A17]/25 bg-white/75 px-3 py-1.5 shadow-sm"
              >
                <p className="font-serif text-sm font-bold leading-tight text-[#C85A17]">
                  {stat.value}
                </p>
                <p className="text-[9px] font-semibold tracking-[0.16em] text-[#181818]/65 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Initiative Cards (below photos on mobile, above on desktop) */}
        <div className="order-2 grid grid-cols-1 gap-4 md:order-1 md:grid-cols-3">
          {[
            {
              index: '01',
              tag: 'Sports & Youth',
              title: 'Saansad Khel Mahakumbh',
              desc: '“A massive grassroots sports and folk-culture movement promoting wrestling, kabaddi, hockey, and local arts across Gorakhpur.”',
            },
            {
              index: '02',
              tag: 'Education',
              title: 'Digital Empowerment',
              desc: '“Student tablet distribution drives aligned with Digital India and Viksit Bharat to boost digital literacy and youth opportunity.”',
            },
            {
              index: '03',
              tag: 'Heritage',
              title: 'Discover Gorakhpur',
              desc: '“Targeted cultural and heritage campaigns showcasing Gorakhpur’s deep historical, spiritual, and cultural identity.”',
            },
          ].map((item) => (
            <article
              key={item.index}
              className="rounded-2xl border border-[#C85A17]/20 border-t-2 border-t-[#C85A17] bg-white/75 p-4 shadow-[0_12px_32px_rgba(120,60,15,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C85A17]/45"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#C85A17] uppercase">
                  {item.tag}
                </span>
                <span className="font-serif text-xs font-bold text-[#C85A17]/60">
                  {item.index}
                </span>
              </div>
              <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#181818]">
                {item.title}
              </h3>
              <p className="mt-2 font-serif text-xs italic leading-relaxed text-[#181818]/80 md:text-[13px]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>

        {/* Framed Ground-Impact Photos (above cards on mobile, below on desktop) */}
        <div className="order-1 grid grid-cols-1 gap-4 sm:grid-cols-2 md:order-2">
          <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#C85A17]/20 bg-white/80 p-2 shadow-[0_14px_36px_rgba(120,60,15,0.1)]">
            <div className="flex items-center justify-center overflow-hidden rounded-xl bg-[#FAF5EB]">
              <img
                src="/images/khel-mahakumbh.webp"
                alt="Saansad Khel Mahakumbh"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="h-auto max-h-48 w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[10px] font-bold tracking-[0.18em] text-[#181818]/70 uppercase">
              <span>Saansad Khel Mahakumbh</span>
              <span className="text-[#C85A17]">Gorakhpur</span>
            </div>
          </div>

          <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#C85A17]/20 bg-white/80 p-2 shadow-[0_14px_36px_rgba(120,60,15,0.1)]">
            <div className="flex items-center justify-center overflow-hidden rounded-xl bg-[#FAF5EB]">
              <img
                src="/images/gorakhpur-initiative.webp"
                alt="Gorakhpur Initiative"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="h-auto max-h-48 w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[10px] font-bold tracking-[0.18em] text-[#181818]/70 uppercase">
              <span>Digital Empowerment</span>
              <a
                href="#/politics"
                className="text-[#C85A17] transition-opacity hover:opacity-70"
              >
                Explore Politics →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const INQUIRY_TYPES = [
  'Film & Brand',
  'Event Appearance',
  'Press & Media',
  'Constituency',
] as const;

export function OfficialContactPage() {
  const [intent, setIntent] = useState<(typeof INQUIRY_TYPES)[number]>('Film & Brand');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const targetEmail =
    intent === 'Constituency'
      ? 'ravindra.shukla@mpls.sansad.in'
      : 'ravikishanshukla@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(targetEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${intent}] Inquiry from ${name || 'Website Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\nCategory: ${intent}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="relative flex h-full w-full items-start justify-center overflow-y-auto touch-pan-y bg-black px-4 pt-20 pb-12 text-white md:items-center md:overflow-hidden md:px-14 md:pt-16 md:pb-6">
      <video
        src="/videos/public-service.webm"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/78 md:bg-black/38" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/25 pb-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] md:text-3xl">
              Official Offices &amp; Concierge
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Left: Offices, One-Click Copy & Badge (below form on mobile, left on desktop) */}
          <div className="order-2 flex flex-col gap-3 rounded-2xl border border-white/15 bg-black/82 p-4 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.65)] md:order-1 md:col-span-5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 md:border-0 md:bg-transparent md:p-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#F5C451]">
                  Gorakhpur Constituency Office
                </h3>
                <span className="text-[9px] font-bold uppercase text-white/75">
                  UP
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-white/90">
                Lake View 46, Taramandal Lake View Colony, Gorakhpur, UP – 273017
              </p>
              <p className="mt-1.5 text-[11px] text-white/90">
                <a href="tel:+915512272211" className="underline hover:text-[#F5C451]">
                  +91-551-2272211
                </a>{' '}
                &bull;{' '}
                <a href="tel:+919820075621" className="underline hover:text-[#F5C451]">
                  +91-9820075621
                </a>
              </p>
            </div>

            <div className="p-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#F5C451]">
                  New Delhi Office
                </h3>
                <span className="text-[9px] font-bold uppercase text-white/75">
                  Parliament
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-white/90">
                28, North Avenue Duplex, New Delhi – 110001 &bull;{' '}
                <a href="tel:+911123092446" className="underline hover:text-[#F5C451]">
                  +91-11-23092446
                </a>
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center justify-between px-2 py-1 text-xs font-medium text-[#F5C451] transition hover:text-white"
            >
              <span className="truncate">{targetEmail}</span>
              <span className="ml-2 shrink-0 font-semibold">
                {copied ? 'Copied ✓' : 'Copy Email'}
              </span>
            </button>

            <div className="mt-2 flex items-center gap-3.5 rounded-xl border border-[#F5C451]/30 bg-black/50 p-3 backdrop-blur-sm">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#F5C451]/55 bg-gradient-to-b from-[#2A2018] to-[#120E0A] p-0.5 shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                <img
                  src="/images/namaste-cutout.webp"
                  alt="Ravi Kishan Official Portrait"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-serif text-base font-bold leading-tight text-white">
                  Ravi Kishan
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#F5C451] uppercase">
                  Member of Parliament · Gorakhpur
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">
                  Official Communications Desk
                </p>
              </div>
            </div>
          </div>

          {/* Right: Guided Concierge Form (above offices on mobile, right on desktop) */}
          <form
            onSubmit={handleSubmit}
            className="order-1 flex flex-col justify-between rounded-2xl border border-white/15 bg-black/82 p-4 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.65)] md:order-2 md:col-span-7 md:rounded-none md:border-0 md:bg-transparent md:p-2 md:shadow-none md:backdrop-blur-none"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-white/85">
                  Select Inquiry Type
                </p>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setIntent(item)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${intent === item
                      ? 'bg-[#F5C451] text-[#181818] shadow-sm'
                      : 'border border-white/30 bg-black/45 text-white hover:bg-white hover:text-[#181818]'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-white/25 bg-black/35 px-3 py-2 text-xs text-white placeholder-white/60 focus:border-[#F5C451] focus:bg-black/50 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or Phone"
                  className="w-full rounded-lg border border-white/25 bg-black/35 px-3 py-2 text-xs text-white placeholder-white/60 focus:border-[#F5C451] focus:bg-black/50 focus:outline-none"
                />
              </div>

              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Tell us about your ${intent.toLowerCase()} inquiry...`}
                className="mt-3 w-full resize-none rounded-lg border border-white/25 bg-black/35 px-3 py-2 text-xs text-white placeholder-white/60 focus:border-[#F5C451] focus:bg-black/50 focus:outline-none"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-[11px] text-white/80">
                Routes to <span className="font-medium text-[#F5C451]">{targetEmail}</span>
              </span>
              <button
                type="submit"
                className="rounded-full border border-white/45 bg-white/15 px-6 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md transition hover:bg-white hover:text-[#181818]"
              >
                {sent ? 'Inquiry Ready ✓' : 'Send Inquiry →'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
