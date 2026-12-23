import { memo, useEffect, useMemo, useRef } from 'react';
import '../shaders/community.css';
import { CompleteShelfLandingPage } from '../shaders/landing-pages/LandingPages';

interface CompleteShelfSectionProps {
  active: boolean;
  visible?: boolean;
  onScroll: (deltaY: number) => void;
}

/**
 * Hosts the Working Volumes bookshelf inside an iframe.
 * The shelf handles pointer, buttons, markers and page drags itself.
 * Vertical scroll, touch swipes and page keys are passed to the parent page timeline,
 * so scrolling through the site stays continuous across this section.
 */
export const CompleteShelfSection = memo(function CompleteShelfSection({
  active,
  visible = active,
  onScroll,
}: CompleteShelfSectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const visibleRef = useRef(visible);
  const onScrollRef = useRef(onScroll);
  activeRef.current = active;
  visibleRef.current = visible;
  onScrollRef.current = onScroll;

  const syncSuspend = () => {
    const win = hostRef.current?.querySelector('iframe')?.contentWindow;
    win?.postMessage(
      { type: 'threeui-shelf-suspend', suspended: !visibleRef.current },
      '*',
    );
  };

  useEffect(() => {
    syncSuspend();
  }, [visible]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let attachedDoc: Document | null = null;
    let detach: (() => void) | null = null;
    let timer: number | undefined;

    const attach = () => {
      const frame = host.querySelector('iframe');
      const win = frame?.contentWindow;
      const doc = frame?.contentDocument;
      if (!frame || !win || !doc || doc === attachedDoc) return;

      detach?.();
      attachedDoc = doc;
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }

      const onWheel = (event: WheelEvent) => {
        if (!activeRef.current) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const delta =
          Math.abs(event.deltaX) > Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;
        onScrollRef.current(delta);
      };

      let lastTouchY = 0;
      let lastTouchX = 0;
      const onTouchStart = (event: TouchEvent) => {
        if (!activeRef.current || event.touches.length === 0) return;
        lastTouchY = event.touches[0].clientY;
        lastTouchX = event.touches[0].clientX;
      };

      const onTouchMove = (event: TouchEvent) => {
        if (!activeRef.current || event.touches.length === 0) return;
        const y = event.touches[0].clientY;
        const x = event.touches[0].clientX;
        const dy = lastTouchY - y;
        const dx = lastTouchX - x;
        lastTouchY = y;
        lastTouchX = x;
        if (Math.abs(dy) > Math.abs(dx)) {
          event.preventDefault();
          onScrollRef.current(dy * 1.875);
        }
      };

      const onKeyDown = (event: KeyboardEvent) => {
        if (!activeRef.current) return;
        if (
          event.key === 'ArrowDown' ||
          event.key === 'PageDown' ||
          event.key === 'ArrowUp' ||
          event.key === 'PageUp'
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
          const direction =
            event.key === 'ArrowDown' || event.key === 'PageDown' ? 1 : -1;
          onScrollRef.current(direction * 180);
        }
      };

      win.addEventListener('wheel', onWheel, { capture: true, passive: false });
      win.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });
      win.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
      win.addEventListener('keydown', onKeyDown, { capture: true });
      syncSuspend();
      detach = () => {
        win.removeEventListener('wheel', onWheel, { capture: true });
        win.removeEventListener('touchstart', onTouchStart, { capture: true });
        win.removeEventListener('touchmove', onTouchMove, { capture: true });
        win.removeEventListener('keydown', onKeyDown, { capture: true });
      };
    };

    attach();
    if (!attachedDoc) {
      timer = window.setInterval(attach, 300);
    }

    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      detach?.();
    };
  }, []);

  const pointerStyle = useMemo(
    () => ({ pointerEvents: active ? ('auto' as const) : ('none' as const) }),
    [active],
  );

  return (
    <div ref={hostRef} className="h-full w-full" style={pointerStyle}>
      <CompleteShelfLandingPage className="h-full w-full" style={pointerStyle} />
    </div>
  );
});
