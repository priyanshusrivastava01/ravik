import { useEffect, useMemo, useRef, useState } from 'react';
import {
  EVENT_ENTRIES,
  OTT_PROJECTS,
  PRESS_ARTICLES,
  VIDEO_ENTRIES,
  type OttProject,
  type VideoEntry,
} from '../data/exploreArchive';
import { useReveal, useSectionScrollVar } from '../hooks/useScrollChoreography';

/* ============================================================================
 * 1. WEB SERIES & OTT SECTION (#ott)
 * ========================================================================== */
export function OttShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionScrollVar(sectionRef, { disableOnMobile: true });
  const headerReveal = useReveal();
  const [selectedProject, setSelectedProject] = useState<OttProject | null>(null);
  const [filter, setFilter] = useState<'All' | 'Series' | 'Film' | 'Special'>('All');

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? OTT_PROJECTS
        : OTT_PROJECTS.filter((p) => p.category === filter),
    [filter],
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  return (
    <section
      id="ott"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-white/10 py-14 md:py-18"
    >
      {/* Horizontal parallax watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden overflow-hidden whitespace-nowrap font-serif text-[7.5vw] font-black italic leading-none tracking-tighter text-[#D4AF37]/[0.04] select-none md:block"
        style={{
          transform: 'translate3d(calc((var(--p, 0.5) - 0.5) * 120px), 0, 0)',
        }}
      >
        WEB SERIES · OTT · DIGITAL STREAMING
      </div>

      <div
        ref={headerReveal.ref}
        className={`mt-2 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 transition-all duration-700 ease-out md:flex-row md:items-end ${
          headerReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
        }`}
      >
        <div>
          <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37] uppercase">
            Digital Entertainment
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#F0EEE6] md:text-4xl">
            Web Series &amp; OTT
          </h2>
          <p className="mt-2 max-w-xl font-serif text-sm italic text-[#F0EEE6]/75">
            Streaming originals, digital series, and long-form performances across OTT
            platforms.
          </p>
        </div>

        {OTT_PROJECTS.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {(['All', 'Series', 'Film', 'Special'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.15em] uppercase transition ${
                  filter === cat
                    ? 'bg-[#D4AF37] text-[#0C0B0E]'
                    : 'border border-white/20 text-[#F0EEE6]/75 hover:border-[#D4AF37]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
          {filtered.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121116] text-left transition hover:border-[#D4AF37]/60 ${
                idx === 0 ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="flex h-72 w-full items-center justify-center bg-black/50 p-3">
                <img
                  src={project.posterUrl}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-white/10 p-4">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#D4AF37] uppercase">
                  {project.platform} · {project.year}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#F0EEE6]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-[#F0EEE6]/70">Role: {project.role}</p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#16131A] via-[#111014] to-[#0B0A0D] p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
              Verified Catalogue Curated
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F0EEE6]">
              Digital &amp; Streaming Projects
            </h3>
            <p className="mt-2 font-serif text-sm italic leading-relaxed text-[#F0EEE6]/75">
              Verified OTT series titles, streaming platform links, character notes, and
              official posters are being compiled so only accurate credits appear here.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#/cinema"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/12 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-[#F7E39B] uppercase transition hover:bg-[#D4AF37]/25"
              >
                <span>View Cinema Timeline</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/45 p-2">
              <img
                src="/images/cinema/mirzapur-2026.webp"
                alt="Cinema & Digital Showcase"
                loading="lazy"
                decoding="async"
                className="h-48 w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#121116] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                  {selectedProject.platform} · {selectedProject.year}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#F0EEE6]">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-xs text-[#F0EEE6]/70">
                  Role: {selectedProject.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="cursor-pointer rounded-full border border-white/25 px-3 py-1 text-xs font-semibold text-[#F0EEE6] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Close ✕
              </button>
            </div>
            <p className="mt-4 font-serif text-sm italic leading-relaxed text-[#F0EEE6]/80">
              {selectedProject.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
 * 2. VIDEOS & SHOWREEL SECTION (#videos)
 * ========================================================================== */
export function VideosShowreelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionScrollVar(sectionRef, { disableOnMobile: true });
  const stageReveal = useReveal();

  const [category, setCategory] = useState<
    'All' | 'Showreel' | 'Film Trailers' | 'Interviews' | 'Public Appearances'
  >('All');
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);

  const filteredVideos = useMemo(
    () =>
      category === 'All'
        ? VIDEO_ENTRIES
        : VIDEO_ENTRIES.filter((v) => v.category === category),
    [category],
  );

  const featuredVideo = filteredVideos[0] ?? VIDEO_ENTRIES[0];

  useEffect(() => {
    if (!activeVideo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo]);

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-white/10 py-14 md:py-18"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37] uppercase">
            Motion &amp; Screen
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#F0EEE6] md:text-4xl">
            Videos &amp; Showreel
          </h2>
          <p className="mt-2 max-w-xl font-serif text-sm italic text-[#F0EEE6]/75">
            Official highlights, public outreach reels, and curated video moments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              'All',
              'Showreel',
              'Film Trailers',
              'Interviews',
              'Public Appearances',
            ] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.15em] uppercase transition ${
                category === cat
                  ? 'bg-[#D4AF37] text-[#0C0B0E]'
                  : 'border border-white/20 text-[#F0EEE6]/75 hover:border-[#D4AF37]/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Video Stage */}
      <div
        ref={stageReveal.ref}
        style={{
          clipPath: stageReveal.visible ? 'inset(0% 0% 0% 0%)' : 'inset(8% 0% 8% 0%)',
        }}
        className={`mt-8 transition-[clip-path,opacity,transform] duration-700 ease-out ${
          stageReveal.visible ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'
        }`}
      >
        {filteredVideos.length > 0 && featuredVideo ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setActiveVideo(featuredVideo)}
              className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-black text-left transition hover:border-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] lg:col-span-8"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#08070A]">
                <img
                  src={featuredVideo.thumbnailUrl}
                  alt={featuredVideo.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-black/70 text-xl text-[#F7E39B] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    ▶
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                    Featured · {featuredVideo.category} · {featuredVideo.year}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#F0EEE6] sm:text-2xl">
                    {featuredVideo.title}
                  </h3>
                </div>
              </div>
            </button>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                  Now Playing
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F0EEE6]">
                  {featuredVideo.title}
                </h3>
                <p className="mt-3 font-serif text-sm italic leading-relaxed text-[#F0EEE6]/75">
                  {featuredVideo.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(featuredVideo)}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#F7E39B] uppercase transition hover:bg-[#D4AF37]/25"
              >
                <span>Watch Video</span>
                <span aria-hidden="true">▶</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
              {category}
            </p>
            <p className="mt-2 font-serif text-sm italic text-[#F0EEE6]/75">
              Verified {category.toLowerCase()} video links will appear here once supplied.
            </p>
          </div>
        )}
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#100F13] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                  {activeVideo.category} · {activeVideo.year}
                </p>
                <h3 className="font-serif text-lg font-semibold text-[#F0EEE6]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="cursor-pointer rounded-full border border-white/25 px-3.5 py-1 text-xs font-semibold text-[#F0EEE6] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Close ✕
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {activeVideo.youtubeId ? (
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              ) : activeVideo.videoUrl ? (
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.thumbnailUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
 * 3. EVENTS & CAMPAIGNS SECTION (#events)
 * ========================================================================== */
export function EventsCampaignsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionScrollVar(sectionRef);
  const [tab, setTab] = useState<'past' | 'upcoming'>('past');

  const events = useMemo(
    () => EVENT_ENTRIES.filter((e) => e.status === tab),
    [tab],
  );

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-white/10 py-14 md:py-18"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37] uppercase">
            On The Ground
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#F0EEE6] md:text-4xl">
            Events &amp; Campaigns
          </h2>
          <p className="mt-2 max-w-xl font-serif text-sm italic text-[#F0EEE6]/75">
            Public meetings, youth sports movements, and constituency outreach across
            Gorakhpur and New Delhi.
          </p>
        </div>

        <div className="flex gap-2">
          {(
            [
              { key: 'past', label: 'Past Highlights' },
              { key: 'upcoming', label: 'Upcoming' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                tab === item.key
                  ? 'bg-[#D4AF37] text-[#0C0B0E]'
                  : 'border border-white/20 text-[#F0EEE6]/75 hover:border-[#D4AF37]/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {events.length > 0 ? (
        <div className="relative mt-10">
          {/* Animated vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 hidden w-[2px] bg-white/10 md:left-1/2 md:block md:-translate-x-1/2"
          >
            <div
              className="h-full w-full origin-top bg-gradient-to-b from-[#D4AF37] via-[#C85A17] to-transparent"
              style={{ transform: 'scaleY(var(--p, 0.5))' }}
            />
          </div>

          <div className="space-y-10">
            {events.map((ev, idx) => (
              <EventTimelineRow key={ev.id} event={ev} index={idx} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-8 text-center">
          <p className="text-[10px] font-bold tracking-[0.24em] text-[#D4AF37] uppercase">
            Schedule
          </p>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#F0EEE6]">
            No Upcoming Events Listed
          </h3>
          <p className="mx-auto mt-2 max-w-md font-serif text-xs italic leading-relaxed text-[#F0EEE6]/70">
            No upcoming public events or rallies are currently scheduled here. For
            official event invitations or press inquiries, please use the Concierge
            section on the Home Page.
          </p>
        </div>
      )}
    </section>
  );
}

function EventTimelineRow({
  event,
  index,
}: {
  event: (typeof EVENT_ENTRIES)[number];
  index: number;
}) {
  const { ref, visible } = useReveal();
  const isEven = index % 2 === 0;

  return (
    <article
      ref={ref}
      className={`relative grid grid-cols-1 items-center gap-6 transition-all duration-700 ease-out md:grid-cols-12 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div
        className={`overflow-hidden rounded-2xl border border-white/10 bg-[#121116] md:col-span-5 ${
          isEven ? 'md:col-start-1' : 'md:order-2 md:col-start-8'
        }`}
      >
        <img
          src={event.imageUrl}
          alt={event.title}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full object-cover"
        />
      </div>

      <div
        className={`md:col-span-5 ${
          isEven ? 'md:col-start-8' : 'md:order-1 md:col-start-1 md:text-right'
        }`}
      >
        <span className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
          {event.category} · {event.dateOrPeriod}
        </span>
        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#F0EEE6]">
          {event.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#F0EEE6]/60">{event.location}</p>
        <p className="mt-3 font-serif text-sm italic leading-relaxed text-[#F0EEE6]/80">
          {event.description}
        </p>
      </div>
    </article>
  );
}

/* ============================================================================
 * 4. MEDIA & PRESS SECTION (#press)
 * ========================================================================== */
export function MediaPressSection() {
  const headerReveal = useReveal();
  const [filter, setFilter] = useState<'All' | 'Cinema' | 'Parliament' | 'Interview'>(
    'All',
  );

  const articles = useMemo(
    () =>
      filter === 'All'
        ? PRESS_ARTICLES
        : PRESS_ARTICLES.filter((a) => a.category === filter),
    [filter],
  );

  return (
    <section
      id="press"
      className="scroll-mt-20 border-t border-white/10 py-14 md:py-18"
    >
      <div
        ref={headerReveal.ref}
        className={`border-y-2 border-white/20 py-5 transition-all duration-700 ease-out ${
          headerReveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
              The Press Dispatch · Editorial Coverage
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#F0EEE6] md:text-4xl">
              Media &amp; Press
            </h2>
          </div>

          {PRESS_ARTICLES.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {(['All', 'Cinema', 'Parliament', 'Interview'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.15em] uppercase transition ${
                    filter === cat
                      ? 'bg-[#D4AF37] text-[#0C0B0E]'
                      : 'border border-white/20 text-[#F0EEE6]/75 hover:border-[#D4AF37]/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {articles.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {articles.map((article, idx) => (
            <a
              key={article.id}
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#D4AF37]/60 ${
                idx === 0 ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                  {article.publication} · {article.date}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#F0EEE6] group-hover:text-[#F7E39B]">
                  {article.headline}
                </h3>
                <p className="mt-2 font-serif text-xs italic leading-relaxed text-[#F0EEE6]/75">
                  {article.summary}
                </p>
              </div>
              <span className="mt-4 text-[11px] font-bold tracking-[0.18em] text-[#D4AF37] uppercase">
                Read Article ↗
              </span>
            </a>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 border-b border-white/10 pb-8 md:grid-cols-12">
          <div className="border-white/10 md:col-span-7 md:border-r md:pr-6">
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
              Press Archive
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F0EEE6]">
              Verified Newspaper &amp; Interview Archive
            </h3>
            <p className="mt-2 font-serif text-sm italic leading-relaxed text-[#F0EEE6]/75">
              This broadsheet column is structured for verified print features, film
              interviews, and parliamentary press coverage with direct external links.
            </p>
          </div>
          <div className="flex flex-col justify-between md:col-span-5">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                Media &amp; Press Desk
              </p>
              <p className="mt-2 font-serif text-xs leading-relaxed text-[#F0EEE6]/75">
                For official interviews, press releases, and verified media kit requests,
                reach out directly through the Official Offices &amp; Concierge desk.
              </p>
            </div>
            <a
              href="#/"
              className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase transition hover:opacity-75"
            >
              <span>Go to Press Concierge</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
