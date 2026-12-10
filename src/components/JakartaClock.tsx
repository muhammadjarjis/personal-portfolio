"use client";

import { useEffect, useState } from "react";
import { jakartaTime } from "@/lib/time";

/** Rendered after mount only, so prerendered HTML never holds a stale time. */
export const JakartaClock = () => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(jakartaTime(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{time ? `${time}, ` : ""}</span>;
};
