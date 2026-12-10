"use client";

import Image from "next/image";
import { type MouseEvent, useState } from "react";

type LiveEmbedProps = { src: string; title: string; poster: string };

/**
 * A screenshot of a live demo that turns into the real thing on request.
 * Without JS, "Try it live" is a plain link. "Open in new tab" stays visible in case the iframe fails.
 */
export const LiveEmbed = ({ src, title, poster }: LiveEmbedProps) => {
  const [live, setLive] = useState(false);

  const load = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setLive(true);
  };

  return (
    <figure className="not-prose my-12">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ink/15 bg-curtain">
        {live ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            allow="fullscreen"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            className="size-full"
          />
        ) : (
          <>
            <Image src={poster} alt={`Screenshot of ${title}`} fill sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
            <a
              href={src}
              onClick={load}
              className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-bg px-6 py-3 text-ink shadow-lg"
            >
              Try it live
            </a>
          </>
        )}
      </div>
      <figcaption className="mt-3 flex justify-between gap-4 text-sm text-muted">
        <span>{title}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          Open in new tab
        </a>
      </figcaption>
    </figure>
  );
};
