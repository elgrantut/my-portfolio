import { useSyncExternalStore } from 'react';

// Hydration-safe media query: the server snapshot (false) is what SSR renders
// and what the first client render must match. React then re-renders with the
// real matchMedia result after hydration. Reading window.matchMedia in a
// useState initializer instead would render different markup on server vs
// client whenever the query already matches.
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onStoreChange);
      return () => media.removeEventListener('change', onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
