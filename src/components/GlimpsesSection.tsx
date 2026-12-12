import { useState } from 'react';

export interface GlimpseItem {
  id: string;
  index: string;
  title: string;
  imageUrl: string;
  quote: string;
}

export const GLIMPSES: GlimpseItem[] = [
  {
    id: 'bhojpuri',
    index: '01',
    title: 'Bhojpuri Cinema',
    imageUrl: '/images/cinema/saiyaan-hamar.webp',
    quote:
      'Rising from humble beginnings to become one of the defining faces of modern Bhojpuri cinema, his work helped elevate regional storytelling onto a national stage. Through charismatic performances, mass appeal, and an authentic connection with grassroots audiences, he turned regional cinema into a cultural phenomenon while opening doors for a new generation of artists and filmmakers.',
  },
  {
    id: 'bollywood',
    index: '02',
    title: 'Bollywood',
    imageUrl: '/images/cinema/tere-naam.webp',
    quote:
      'Transitioning seamlessly into mainstream Hindi cinema, he carved out a distinct identity with memorable, high-impact roles across critically acclaimed dramas and commercial entertainers. Working alongside celebrated directors and ensemble casts, his versatility and screen presence consistently stood out, proving his range well beyond regional boundaries.',
  },
  {
    id: 'south',
    index: '03',
    title: 'South Indian Cinema',
    imageUrl: '/images/cinema/race-gurram.webp',
    quote:
      'Expanding his creative footprint into South Indian films, he embraced diverse languages, cinematic styles, and larger-than-life storytelling. His performances in Telugu, Tamil, and Kannada productions earned wide appreciation from new audiences, reflecting his adaptability and genuine respect for every film industry he steps into.',
  },
  {
    id: 'politics',
    index: '04',
    title: 'Public Service & Politics',
    imageUrl: '/images/politics/gorakhpur-2019.webp',
    quote:
      'Building on decades of public trust and deep cultural roots, he stepped into active politics to serve the people directly. As an elected representative, his focus remains on grassroots development, cultural preservation, youth empowerment, and bringing meaningful infrastructure and opportunities to his constituency.',
  },
  {
    id: 'journey',
    index: '05',
    title: 'The Journey',
    imageUrl: '/images/portrait.webp',
    quote:
      'From an aspiring artist navigating early struggles in Mumbai to becoming a pan-Indian actor and a dedicated public representative, his journey is defined by resilience, reinvention, and an unwavering bond with the people. Every chapter reflects a rare ability to evolve with the times while staying grounded in his values and roots.',
  },
];

export function GlimpsesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const active = GLIMPSES[activeIdx];

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#6B0808] px-6 pt-16 pb-10 md:px-14">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Left: Giant Headline + Hover Photo Pop-up */}
        <div className="relative md:col-span-5">
          <h2 className="font-black tracking-tighter text-[#111] text-5xl leading-[0.88] uppercase md:text-7xl">
            FIVE
            <br />
            WORLDS
            <br />
            ONE VOICE
          </h2>
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-64 w-48 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border-2 border-[#F0EEE6] shadow-2xl transition-all duration-300">
            <img
              src={active.imageUrl}
              alt={active.title}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right: Numbered Interactive List + Cursive Quote */}
        <div className="flex flex-col gap-5 md:col-span-7">
          <div className="flex flex-col gap-1">
            {GLIMPSES.map((item, i) => (
              <button
                key={item.id}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(i)}
                className={`flex cursor-pointer items-baseline justify-between border-b py-2.5 text-left transition-colors ${
                  activeIdx === i
                    ? 'border-[#F0EEE6] text-[#F0EEE6]'
                    : 'border-[#F0EEE6]/20 text-[#F0EEE6]/60 hover:text-[#F0EEE6]'
                }`}
              >
                <span className="text-base font-bold uppercase md:text-lg">
                  <span className="mr-3 font-serif text-xs italic text-[#E8E62D]">
                    {item.index}
                  </span>
                  {item.title}
                </span>
                <span className="text-xs">→</span>
              </button>
            ))}
          </div>

          <blockquote className="min-h-[120px] border-l-2 border-[#E8E62D] pl-4 font-serif text-sm leading-relaxed italic text-[#F0EEE6]/95 md:text-base">
            “{active.quote}”
          </blockquote>
        </div>
      </div>
    </div>
  );
}
