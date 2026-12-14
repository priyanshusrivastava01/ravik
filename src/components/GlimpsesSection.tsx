export function GlimpsesSection({ active = true }: { active?: boolean }) {
    return (
        <div className="relative flex h-full w-full items-center justify-center overflow-y-auto bg-gradient-to-br from-[#DCEBFA] via-[#EAF3FC] to-[#CFE3F8] px-6 pt-16 pb-6 text-[#181818] md:px-12">
            {/* Subtle aurora glows */}
            <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#2A5CA8]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#7EB6FF]/25 blur-3xl" />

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
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.14] select-none">
                <span className="font-serif text-[36vw] font-black italic tracking-tighter text-[#2A5CA8]">
                    RK
                </span>
            </div>
            <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-4 rounded-2xl border border-white/60 bg-white/40 p-6 shadow-sm backdrop-blur-md md:p-8">
                <div
                    className={`border-b border-[#2A5CA8]/20 pb-2.5 transition-all duration-700 ease-out ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                        }`}
                >
                    <h1 className="font-serif text-2xl font-bold tracking-wide text-[#181818] md:text-3xl">
                        From Silver Screen to Parliament
                    </h1>
                </div>

                <article
                    className={`border-l-2 border-[#2A5CA8]/50 pl-4 transition-all duration-700 ease-out md:pl-6 ${active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                        }`}
                >
                    <h2 className="font-serif text-lg font-semibold tracking-wide text-[#2A5CA8] md:text-xl">
                        1. Cinema Journey
                    </h2>
                    <blockquote className="mt-2 space-y-2 font-serif text-xs italic leading-relaxed text-[#181818]/90 md:text-[14px] md:leading-relaxed">
                        <p>
                            &ldquo;Ravi Kishan, born Ravindra Shukla on 17 July 1969, began his journey with a
                            dream of making a mark in the world of cinema. Entering the Hindi film industry in
                            the early 1990s, he faced the challenges of finding opportunities and establishing
                            his identity. Through persistence and dedication, he gradually built his career,
                            exploring diverse roles and proving his versatility as an actor.&rdquo;
                        </p>
                        <p>
                            &ldquo;His breakthrough in Bhojpuri cinema with <span className="not-italic font-medium">Saiyaan Hamar</span> (2003)
                            brought him widespread recognition and established him as one of the industry&apos;s
                            leading stars. From Bhojpuri blockbusters to Hindi films and performances in Telugu
                            cinema, Ravi Kishan continued expanding his artistic horizons. His journey reflects
                            years of hard work, reinvention and an enduring connection with audiences across
                            India.&rdquo;
                        </p>
                    </blockquote>
                </article>

                <article
                    className={`border-l-2 border-[#181818]/30 pl-4 transition-all duration-700 delay-150 ease-out md:pl-6 ${active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                        }`}
                >
                    <h2 className="font-serif text-lg font-semibold tracking-wide text-[#181818] md:text-xl">
                        2. Political Journey
                    </h2>
                    <blockquote className="mt-2 space-y-2 font-serif text-xs italic leading-relaxed text-[#181818]/90 md:text-[14px] md:leading-relaxed">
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
                </article>
            </div>
        </div>
    );
}
