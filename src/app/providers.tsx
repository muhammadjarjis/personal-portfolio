"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/motion/SmoothScroll";

// TransitionProvider (Task 6) wraps children here.
export const Providers = ({ children }: { children: ReactNode }) => (
  <>
    <SmoothScroll />
    {children}
  </>
);
