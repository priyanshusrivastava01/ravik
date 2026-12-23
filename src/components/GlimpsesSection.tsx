export function GlimpsesSection({ active = true }: { active?: boolean }) {
    return (
        <div className="relative flex h-full w-full items-start justify-center overflow-y-auto touch-pan-y bg-gradient-to-br from-[#DCEBFA] via-[#EAF3FC] to-[#CFE3F8] px-4 pt-20 pb-10 text-[#181818] md:items-center md:px-10 md:pt-16 md:pb-6">
            {/* Subtle aurora glows */}
            <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#2A5CA8]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#7EB6FF]/30 blur-3xl" />

            {/* Faint editorial dot-grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                    backgroundImage: 'radial-gradient(#2A5CA8 0.75px, transparent 0.75px)',
                    backgroundSize: '24px 24px',
                    maskImage: 'radial-gradient(ellipse at center, black 45%, transparent 85%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 45%, transparent 85%)',
                }}
            />

            {/* Oversized editorial watermark */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.12] select-none">
                <span className="font-serif text-[36vw] font-black italic tracking-tighter text-[#2A5CA8]">
                    RK
                </span>
            </div>

            <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5 rounded-2xl border border-white/75 bg-white/65 p-5 shadow-[0_20px_60px_rgba(42,92,168,0.12)] backdrop-blur-sm md:p-8">
                {/* Editorial Header + Key Milestones */}
                <div
                    className={`flex flex-col justify-between gap-3 border-b border-[#2A5CA8]/20 pb-3.5 transition-all duration-700 ease-out md:flex-row md:items-end ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                        }`}
                >
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.26em] text-[#2A5CA8] uppercase">
                            Editorial Chronicle · 1969 – Present
                        </p>
                        <h1 className="mt-1 font-serif text-2xl font-bold tracking-wide text-[#181818] md:text-3xl">
                            From Silver Screen to Parliament
                        </h1>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            { value: '700+ Films', label: 'Cinema' },
                            { value: '2× MP', label: 'Gorakhpur' },
                            { value: 'Filmfare & Sansad Ratna', label: 'Honors' },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-lg border border-[#2A5CA8]/20 bg-[#2A5CA8]/8 px-3 py-1.5 text-left"
                            >
                                <div className="text-[11px] font-bold tracking-wide text-[#181818]">
                                    {stat.value}
                                </div>
                                <div className="text-[9px] font-semibold tracking-[0.18em] text-[#2A5CA8] uppercase">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Two-Column Magazine Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                    <article
                        className={`flex flex-col justify-between gap-4 border-l-2 border-[#2A5CA8]/60 pl-4 transition-all duration-700 ease-out md:pl-5 ${active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                            }`}
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="font-serif text-lg font-semibold tracking-wide text-[#2A5CA8] md:text-xl">
                                    1. Cinema Journey
                                </h2>
                                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#2A5CA8]/12 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.15em] text-[#2A5CA8] uppercase">
                                    1992 – Present
                                </span>
                            </div>
                            <blockquote className="mt-2.5 space-y-2.5 font-serif text-xs italic leading-relaxed text-[#181818]/90 md:text-[13.5px] md:leading-relaxed">
                                <p>
                                    &ldquo;Ravi Kishan, born Ravindra Shukla on 17 July 1969, began his journey with a
                                    dream of making a mark in the world of cinema. Entering the Hindi film industry in
                                    the early 1990s, he faced the challenges of finding opportunities and establishing
                                    his identity. Through persistence and dedication, he gradually built his career,
                                    exploring diverse roles and proving his versatility as an actor.&rdquo;
                                </p>
                                <p>
                                    &ldquo;His breakthrough in Bhojpuri cinema with{' '}
                                    <span className="font-semibold not-italic text-[#2A5CA8]">Saiyaan Hamar</span> (2003)
                                    brought him widespread recognition and established him as one of the industry&apos;s
                                    leading stars. From Bhojpuri blockbusters to Hindi films and performances in Telugu
                                    cinema, Ravi Kishan continued expanding his artistic horizons. His journey reflects
                                    years of hard work, reinvention and an enduring connection with audiences across
                                    India.&rdquo;
                                </p>
                            </blockquote>
                        </div>

                        <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#2A5CA8]/20 bg-white/80 p-1.5 shadow-sm">
                            <img
                                src="/images/cinema-highlight.webp"
                                alt="Ravi Kishan Cinema Journey"
                                width={1920}
                                height={1080}
                                loading="lazy"
                                decoding="async"
                                className="h-auto max-h-48 w-full rounded-lg object-contain"
                            />
                        </div>
                    </article>

                    <article
                        className={`flex flex-col justify-between gap-4 border-l-2 border-[#181818]/35 pl-4 transition-all duration-700 delay-150 ease-out md:pl-5 ${active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                            }`}
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="font-serif text-lg font-semibold tracking-wide text-[#181818] md:text-xl">
                                    2. Political Journey
                                </h2>
                                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#181818]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.15em] text-[#181818]/80 uppercase">
                                    2014 – Present
                                </span>
                            </div>
                            <blockquote className="mt-2.5 space-y-2.5 font-serif text-xs italic leading-relaxed text-[#181818]/90 md:text-[13.5px] md:leading-relaxed">
                                <p>
                                    &ldquo;After establishing himself in Indian cinema, Ravi Kishan entered electoral
                                    politics in 2014, contesting the Lok Sabha election from Jaunpur. In 2017, he joined
                                    the Bharatiya Janata Party, beginning a new chapter in his public life. His
                                    transition from entertainment to politics represented a shift from portraying stories
                                    on screen to becoming involved in public representation and governance.&rdquo;
                                </p>
                                <p>
                                    &ldquo;In 2019, he won the Lok Sabha election from Gorakhpur, Uttar Pradesh, marking
                                    his entry into Parliament. He secured re-election in 2024, continuing his
                                    representation of the constituency for a second consecutive term. Today, his identity
                                    extends beyond cinema, encompassing his responsibilities as a parliamentarian and
                                    his continuing presence in Indian public life.&rdquo;
                                </p>
                            </blockquote>
                        </div>

                        <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#181818]/15 bg-white/80 p-1.5 shadow-sm">
                            <img
                                src="/images/politics/gorakhpur-2019.webp"
                                alt="Ravi Kishan Political Journey"
                                width={1936}
                                height={1216}
                                loading="lazy"
                                decoding="async"
                                className="h-auto max-h-48 w-full rounded-lg object-contain"
                            />
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
}
