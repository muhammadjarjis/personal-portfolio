import { readIllustration } from "@/lib/illustrations";
import { DrawOnEnter } from "@/motion/DrawOnEnter";

type FigureProps = { src: string; alt: string; caption?: string; background?: string; wide?: boolean };

/** One of our line illustrations, inlined so its strokes can draw on enter. */
export const Figure = async ({ src, alt, caption, background = "var(--color-curtain)", wide = false }: FigureProps) => {
  const svg = await readIllustration(src);

  return (
    <figure className="my-12">
      <div
        role="img"
        aria-label={alt}
        tabIndex={wide ? 0 : undefined}
        className={`rounded-2xl p-8 sm:p-14 ${wide ? "overflow-x-auto" : "overflow-hidden"}`}
        style={{ background }}
      >
        <DrawOnEnter
          svg={svg}
          className={`mx-auto max-w-2xl [&_svg]:h-auto [&_svg]:w-full ${wide ? "min-w-[560px]" : ""}`}
        />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
};
