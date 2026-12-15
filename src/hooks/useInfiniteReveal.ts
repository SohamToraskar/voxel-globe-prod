import { RefObject, useEffect, useRef, useState } from 'react';

/**
 * Progressive "load more on scroll" for long lists.
 * Reveals `pageSize` more items each time the sentinel (placed after the list) nears the
 * bottom of the scroll container, and resets (and scrolls back to top) whenever `resetKey` changes.
 */
export function useInfiniteReveal(
  total: number,
  pageSize: number,
  resetKey: string,
  scrollRootRef: RefObject<HTMLElement | null>
) {
  const [count, setCount] = useState(pageSize);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCount(pageSize);
    scrollRootRef.current?.scrollTo({ top: 0 });
  }, [resetKey, pageSize, scrollRootRef]);

  const hasMore = count < total;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    if (typeof IntersectionObserver === 'undefined') {
      setCount(total);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCount((c) => Math.min(total, c + pageSize));
        }
      },
      { root: scrollRootRef.current, rootMargin: '480px 0px' }
    );
    io.observe(el);
    // `count` is a dependency so the observer re-arms after each batch; if the sentinel is still
    // in view (tall screens), it immediately fires again until the viewport is filled.
    return () => io.disconnect();
  }, [hasMore, total, pageSize, count, resetKey, scrollRootRef]);

  return { visibleCount: Math.min(count, total), sentinelRef, hasMore };
}
