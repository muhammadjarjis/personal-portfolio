"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Live result of a media query. `serverValue` is used for SSR and the first hydration pass. */
export const useMediaQuery = (query: string, serverValue: boolean): boolean => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
};

/** True for a mouse or trackpad; false on touch screens. */
export const useFinePointer = (): boolean => useMediaQuery("(hover: hover) and (pointer: fine)", false);
