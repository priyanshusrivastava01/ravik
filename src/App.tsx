import { useEffect, useState } from 'react';
import { EditorialHeroExperience } from './components/EditorialHeroExperience';
import { TheatricalStageScene } from './components/TheatricalStageScene';
import { WindCloudTransition } from './components/WindCloudTransition';
import { cinemaTimeline } from './data/cinemaTimeline';
import { personalTimeline } from './data/personalTimeline';
import { politicsTimeline } from './data/politicsTimeline';
import { SpeedometerTimelinePage } from './sections/SpeedometerTimelinePage';
import { StoryPage } from './sections/StoryPage';

type Route =
  | { type: 'home' }
  | { type: 'story'; slug: string }
  | { type: 'cinema' }
  | { type: 'politics' }
  | { type: 'personal' };

function parseHash(): Route {
  const hash = window.location.hash;
  if (hash === '#/cinema') return { type: 'cinema' };
  if (hash === '#/politics') return { type: 'politics' };
  if (hash === '#/personal') return { type: 'personal' };
  const storyMatch = hash.match(/^#\/story\/(.+)$/);
  if (storyMatch) return { type: 'story', slug: storyMatch[1] };
  return { type: 'home' };
}

export function App() {
  const [route, setRoute] = useState<Route>(() => parseHash());
  const [pageProgress, setPageProgress] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Allow normal scrolling on subpages, lock single-screen on home
  useEffect(() => {
    if (route.type === 'home') {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = 'auto';
      document.body.style.overflow = 'auto';
    }
  }, [route.type]);

  // Scroll progress for subpages
  useEffect(() => {
    if (route.type === 'home') return;
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setPageProgress(
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0
      );
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route.type]);



  if (route.type === 'story') {
    return <StoryPage slug={route.slug} />;
  }

  if (route.type === 'cinema') {
    return (
      <main className="relative h-screen w-full overflow-hidden bg-[#090807]">
        <TheatricalStageScene
          progress={pageProgress}
          className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        />
        <SpeedometerTimelinePage
          pageTitle="CINEMA"
          accentClass="text-amber-400"
          bgClass="bg-transparent"
          entries={cinemaTimeline}
          onProgressChange={setPageProgress}
        />
      </main>
    );
  }

  if (route.type === 'politics') {
    return (
      <main className="relative w-full overflow-x-clip bg-zinc-950">
        <WindCloudTransition
          progress={pageProgress}
          vertical
          color={[0.36, 0.16, 0.03]}
          nextColor={[0.04, 0.22, 0.18]}
          className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        />
        <SpeedometerTimelinePage
          pageTitle="POLITICS"
          accentClass="text-orange-400"
          bgClass="bg-transparent"
          entries={politicsTimeline}
          onProgressChange={setPageProgress}
        />
      </main>
    );
  }

  if (route.type === 'personal') {
    return (
      <main className="relative w-full overflow-x-clip bg-zinc-950">
        <WindCloudTransition
          progress={pageProgress}
          vertical
          color={[0.04, 0.22, 0.18]}
          nextColor={[0.05, 0.05, 0.08]}
          className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        />
        <SpeedometerTimelinePage
          pageTitle="PERSONAL"
          accentClass="text-amber-300"
          bgClass="bg-transparent"
          entries={personalTimeline}
          onProgressChange={setPageProgress}
        />
      </main>
    );
  }

  return <EditorialHeroExperience />;
}

export default App;
