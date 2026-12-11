import { heroData } from '../data/heroData';

interface StoryPageProps {
  slug: string;
}

export function StoryPage({ slug }: StoryPageProps) {
  const item =
    heroData.warriorGallery.find((entry) => entry.slug === slug) ??
    heroData.warriorGallery[0];

  return (
    <main className="flex min-h-screen w-full flex-col justify-between bg-zinc-950 px-6 py-10 text-white md:px-16">
      <div>
        <a
          href="#/"
          aria-label="Back"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-base text-zinc-300 transition hover:border-amber-400 hover:text-amber-400"
        >
          ←
        </a>
      </div>

      <div className="mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 py-10 md:grid-cols-12">
        <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-zinc-900/60 p-2 shadow-2xl md:col-span-5">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        <div className="md:col-span-7">
          <h1
            style={{ fontFamily: '"Mako Kaiju", sans-serif' }}
            className="text-4xl tracking-wider uppercase md:text-5xl"
          >
            {item.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-zinc-300 md:text-lg">
            {item.story}
          </p>
        </div>
      </div>

      <div />
    </main>
  );
}
