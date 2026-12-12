export const SOCIAL_MEDIA_CONFIG = {
  youtubeVideo: {
    title: 'Featured Video',
    label: '01 · YouTube',
    url: 'https://youtu.be/mxrGbC-05lY?si=7sIKvM0yekzudKay',
  },
  instagramPost: {
    label: '02 · Instagram',
    url: 'https://www.instagram.com/p/DVs8_pLkx2d/',
    embedUrl: 'https://www.instagram.com/p/DVs8_pLkx2d/embed',
  },
  xPost: {
    label: '03 · X (Twitter)',
    url: 'https://x.com/ravikishann/status/2130853905924071878?a=nPVa9iBenvpkVtIJV44&s=20',
    embedUrl: 'https://platform.twitter.com/embed/Tweet.html?id=2130853905924071878',
  },
};

function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export function SocialMediaSection() {
  const videoId = getYouTubeId(SOCIAL_MEDIA_CONFIG.youtubeVideo.url);

  return (
    <div className="relative flex h-full w-full flex-col items-center overflow-y-auto bg-[#F0EEE6] px-6 pt-20 pb-12 md:px-14">
      <div className="mx-auto w-full max-w-2xl">
        {/* Editorial Headline */}
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D92D20]/40 pb-2.5">
          <h2 className="font-black tracking-tighter text-[#D92D20] text-3xl leading-none uppercase md:text-5xl">
            ON AIR
          </h2>
          <span className="font-serif text-xs italic text-[#181818]/75 md:text-sm">
            Recent Video &amp; Official Posts
          </span>
        </div>

        {/* Vertical Column Stack of Embedded Posts */}
        <div className="flex flex-col gap-6">
          {/* 1. YouTube Video */}
          <div className="overflow-hidden border border-[#D92D20] bg-[#F0EEE6] p-1.5">
            <div className="relative bg-[#111]">
              {videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={SOCIAL_MEDIA_CONFIG.youtubeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full border-0"
                />
              ) : null}
            </div>
          </div>

          {/* 2. Instagram Post Embed */}
          <div className="overflow-hidden border border-[#D92D20] bg-[#F0EEE6] p-1.5">
            <div className="relative h-[440px] w-full overflow-hidden bg-white">
              <iframe
                src={SOCIAL_MEDIA_CONFIG.instagramPost.embedUrl}
                title="Instagram Post"
                className="h-[520px] w-full max-w-full border-0"
                scrolling="no"
              />
            </div>
          </div>

          {/* 3. X (Twitter) Post Embed */}
          <div className="overflow-hidden border border-[#D92D20] bg-[#F0EEE6] p-1.5">
            <div className="relative h-[520px] w-full overflow-hidden bg-white">
              <iframe
                src={SOCIAL_MEDIA_CONFIG.xPost.embedUrl}
                title="X Post"
                scrolling="no"
                className="h-[560px] w-full max-w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
