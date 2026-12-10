"use client";

import { useMediaQuery } from "./useMediaQuery";

// The server cannot know the preference, so it assumes reduced motion: nothing animates before hydration.
export const useReducedMotion = (): boolean => useMediaQuery("(prefers-reduced-motion: reduce)", true);
