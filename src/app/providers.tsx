"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/motion/SmoothScroll";
import { TransitionProvider } from "@/motion/Transition";

export const Providers = ({ children }: { children: ReactNode }) => (
  <TransitionProvider>
    <SmoothScroll />
    {children}
  </TransitionProvider>
);
