import { useEffect, useRef, useState, type RefObject } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isMobileViewport = () =>
  typeof window !== 'undefined' && window.innerWidth < 768;

/* ============================================================================
 * 1. SINGLETON SCROLL COORDINATOR (1 passive listener, 1 rAF, batched reads/writes)
 * ========================================================================== */
type RootTarget = {
  el: HTMLElement;
  current: number;
  target: number;
  lastWritten: number;
};

type SectionTarget = {
  el: HTMLElement;
  current: number;
  target: number;
  lastWritten: number;
  rectTop: number;
  rectHeight: number;
};

const rootTargets = new Set<RootTarget>();
const sectionTargets = new Set<SectionTarget>();
let scrollRafId = 0;
let scrollTicking = false;
let listenersAttached = false;

function measureAll() {
  const vh = window.innerHeight || 1;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const rootProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

  for (const rt of rootTargets) {
    rt.target = rootProgress;
  }

  for (const st of sectionTargets) {
    const rect = st.el.getBoundingClientRect();
    st.rectTop = rect.top;
    st.rectHeight = rect.height;
    const total = vh + rect.height;
    st.target = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, total)));
  }
}

function stepScroll() {
  let needsMore = false;
  const vh = window.innerHeight || 1;

  for (const rt of rootTargets) {
    const diff = rt.target - rt.current;
    if (Math.abs(diff) > 0.001) {
      rt.current += diff * 0.16;
      needsMore = true;
    } else {
      rt.current = rt.target;
    }
    if (Math.abs(rt.current - rt.lastWritten) >= 0.002) {
      rt.el.style.setProperty('--scroll-p', rt.current.toFixed(4));
      rt.lastWritten = rt.current;
    }
  }

  for (const st of sectionTargets) {
    const inOrNearViewport = st.rectTop <= vh + 120 && st.rectTop + st.rectHeight >= -120;
    if (!inOrNearViewport && (st.lastWritten === 0 || st.lastWritten === 1)) {
      st.current = st.target;
      continue;
    }
    const diff = st.target - st.current;
    if (Math.abs(diff) > 0.0015) {
      st.current += diff * 0.16;
      needsMore = true;
    } else {
      st.current = st.target;
    }
    if (Math.abs(st.current - st.lastWritten) >= 0.0025) {
      st.el.style.setProperty('--p', st.current.toFixed(4));
      st.lastWritten = st.current;
    }
  }

  if (needsMore) {
    scrollRafId = requestAnimationFrame(stepScroll);
  } else {
    scrollTicking = false;
    scrollRafId = 0;
  }
}

function onSharedScroll() {
  measureAll();
  if (!scrollTicking) {
    scrollTicking = true;
    scrollRafId = requestAnimationFrame(stepScroll);
  }
}

function syncGlobalListeners() {
  const hasAny = rootTargets.size > 0 || sectionTargets.size > 0;
  if (hasAny && !listenersAttached) {
    listenersAttached = true;
    window.addEventListener('scroll', onSharedScroll, { passive: true });
    window.addEventListener('resize', onSharedScroll, { passive: true });
  } else if (!hasAny && listenersAttached) {
    listenersAttached = false;
    cancelAnimationFrame(scrollRafId);
    scrollRafId = 0;
    scrollTicking = false;
    window.removeEventListener('scroll', onSharedScroll);
    window.removeEventListener('resize', onSharedScroll);
  }
}

export function useRootScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty('--scroll-p', '0');
      return;
    }

    const entry: RootTarget = { el, current: 0, target: 0, lastWritten: -1 };
    rootTargets.add(entry);
    syncGlobalListeners();
    measureAll();
    entry.current = entry.target;
    el.style.setProperty('--scroll-p', entry.current.toFixed(4));
    entry.lastWritten = entry.current;

    return () => {
      rootTargets.delete(entry);
      syncGlobalListeners();
    };
  }, [ref]);
}

export function useSectionScrollVar(
  ref: RefObject<HTMLElement | null>,
  { disableOnMobile = false }: { disableOnMobile?: boolean } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || (disableOnMobile && isMobileViewport())) {
      el.style.setProperty('--p', '0.5');
      return;
    }

    const entry: SectionTarget = {
      el,
      current: 0.5,
      target: 0.5,
      lastWritten: -1,
      rectTop: 0,
      rectHeight: 0,
    };
    sectionTargets.add(entry);
    syncGlobalListeners();
    measureAll();
    entry.current = entry.target;
    el.style.setProperty('--p', entry.current.toFixed(4));
    entry.lastWritten = entry.current;

    return () => {
      sectionTargets.delete(entry);
      syncGlobalListeners();
    };
  }, [ref, disableOnMobile]);
}

/* ============================================================================
 * 2. SINGLETON INTERSECTION OBSERVER FOR REVEALS (0 scroll listeners)
 * ========================================================================== */
const revealCallbacks = new Map<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver() {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const cb = revealCallbacks.get(entry.target);
          if (cb) {
            revealCallbacks.delete(entry.target);
            sharedObserver?.unobserve(entry.target);
            cb();
          }
        }
      }
    },
    { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
  );
  return sharedObserver;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setVisible(true);
      return;
    }

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
    };

    const observer = getSharedObserver();
    revealCallbacks.set(el, reveal);
    observer.observe(el);

    const rafId = requestAnimationFrame(() => {
      if (revealed) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top <= vh + 80 && rect.bottom >= -80) {
        revealCallbacks.delete(el);
        observer.unobserve(el);
        reveal();
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      revealCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return { ref, visible };
}
