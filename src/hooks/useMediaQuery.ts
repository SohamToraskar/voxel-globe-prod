import { useEffect, useState } from 'react';

/** Reactive CSS media query match. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** Phone / small-tablet viewport (matches the app's 767px mobile breakpoint). */
export function useIsMobileViewport(): boolean {
  return useMediaQuery('(max-width: 767px)');
}
