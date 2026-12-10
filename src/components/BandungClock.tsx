"use client";

import { useEffect, useState } from "react";
import { bandungTime } from "@/lib/time";

/** Rendered after mount only, so prerendered HTML never holds a stale time. */
export const BandungClock = () => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(bandungTime(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{time ? `${time}, ` : ""}</span>;
};
