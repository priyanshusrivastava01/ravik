import { useState } from 'react';

export function CinemaHonorsPage() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-y-auto bg-[#0D0D0F] px-6 pt-16 pb-6 text-[#F0EEE6] md:px-14">
      {/* Warm gold & amber mesh glow + subtle film grain */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#D4AF37]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-amber-700/15 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)',
          backgroundSize: '3px 3px',
        }}
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#F0EEE6] md:text-3xl">
              Cinema &amp; Honors
            </h2>
          </div>
          <p className="text-xs uppercase tracking-widest text-[#F0EEE6]/50">
            Bhojpuri &bull; Hindi &bull; Telugu
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12">
          <div className="flex flex-col justify-between p-2 md:col-span-4">
            <div>
              <p className="font-serif text-4xl font-bold text-[#D4AF37] md:text-5xl">300+</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#F0EEE6]/70">
                Feature Films
              </p>
            </div>
            <p className="mt-4 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/80">
              &ldquo;Spanning over three decades across Bhojpuri, Bollywood, and Telugu cinema,
              delivering both commercial blockbusters and acclaimed dramatic roles.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:col-span-8 md:grid-cols-2">
            <div className="p-2">
              <h3 className="font-serif text-base font-semibold text-[#D4AF37]">
                Elevating Bhojpuri Cinema
              </h3>
              <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/80">
                &ldquo;Following his landmark breakthrough in Saiyaan Hamar (2003), he became a
                driving force in taking regional cinema to national and global audiences.&rdquo;
              </p>
            </div>

            <div className="p-2">
              <h3 className="font-serif text-base font-semibold text-[#D4AF37]">
                Awards &amp; Recognition
              </h3>
              <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/80">
                &ldquo;Honored across regional and national film platforms for iconic characters
                and enduring screen presence.&rdquo;
              </p>
            </div>

            <div className="overflow-hidden">
              <img
                src="/images/cinema-award.webp"
                alt="Cinema Award"
                loading="lazy"
                decoding="async"
                className="h-auto max-h-44 w-full object-contain"
              />
            </div>
            <div className="overflow-hidden">
              <img
                src="/images/cinema-highlight.webp"
                alt="Filmography Highlight"
                loading="lazy"
                decoding="async"
                className="h-auto max-h-44 w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PublicServicePage() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-y-auto bg-[#FAF6EE] px-6 pt-16 pb-6 text-[#181818] md:px-14">
      {/* Architectural dot-grid with soft edge fade */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#C85A17 0.75px, transparent 0.75px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse at center, black 45%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 45%, transparent 85%)',
        }}
      />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#C85A17]/20 pb-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#181818] md:text-3xl">
              Public Service &amp; Initiatives
            </h2>
          </div>

          <div className="flex gap-5">
            <div className="px-2 py-1">
              <p className="font-serif text-lg font-bold text-[#C85A17]">2&times; MP</p>
              <p className="text-[10px] uppercase tracking-wider text-[#181818]/60">2019 &amp; 2024</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <article className="p-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C85A17]">
              Sports &amp; Youth
            </span>
            <h3 className="mt-1 font-serif text-base font-semibold text-[#181818]">
              Saansad Khel Mahakumbh
            </h3>
            <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#181818]/80">
              &ldquo;A massive grassroots sports and folk-culture movement promoting wrestling,
              kabaddi, hockey, and local arts across Gorakhpur.&rdquo;
            </p>
          </article>

          <article className="p-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C85A17]">
              Education
            </span>
            <h3 className="mt-1 font-serif text-base font-semibold text-[#181818]">
              Digital Empowerment
            </h3>
            <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#181818]/80">
              &ldquo;Student tablet distribution drives aligned with Digital India and Viksit
              Bharat to boost digital literacy and youth opportunity.&rdquo;
            </p>
          </article>

          <article className="p-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C85A17]">
              Heritage
            </span>
            <h3 className="mt-1 font-serif text-base font-semibold text-[#181818]">
              Discover Gorakhpur
            </h3>
            <p className="mt-1.5 font-serif text-xs italic leading-relaxed text-[#181818]/80">
              &ldquo;Targeted cultural and heritage campaigns showcasing Gorakhpur&apos;s deep
              historical, spiritual, and cultural identity.&rdquo;
            </p>
          </article>
        </div>

        <div className="grid grid-cols-2 gap-3.5 pt-1">
          <div className="overflow-hidden">
            <img
              src="/images/khel-mahakumbh.webp"
              alt="Saansad Khel Mahakumbh"
              loading="lazy"
              decoding="async"
              className="h-auto max-h-44 w-full object-contain"
            />
          </div>
          <div className="overflow-hidden">
            <img
              src="/images/gorakhpur-initiative.webp"
              alt="Gorakhpur Initiative"
              loading="lazy"
              decoding="async"
              className="h-auto max-h-44 w-full object-contain"
            />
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
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black px-6 pt-16 pb-6 text-white md:px-14">
      <video
        src="/videos/public-service.webm"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/30" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/25 pb-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] md:text-3xl">
              Official Offices &amp; Concierge
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Left: Offices, One-Click Copy & Photo Space */}
          <div className="flex flex-col gap-3 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] md:col-span-5">
            <div className="p-2">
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

            <div className="overflow-hidden">
              <img
                src="/images/official-portrait.webp"
                alt="Ravi Kishan Official Portrait"
                loading="lazy"
                decoding="async"
                className="h-auto max-h-36 w-full object-contain"
              />
            </div>
          </div>

          {/* Right: Guided Concierge Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between p-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] md:col-span-7"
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
