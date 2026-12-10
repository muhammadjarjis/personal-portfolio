import { readFile } from "node:fs/promises";
import path from "node:path";

const SAFE_SRC = /^\/illustrations\/[a-z0-9-]+\.svg$/;

/** Reads one of our own SVGs from /public/illustrations so it can be inlined. Cached for cacheComponents prerendering. */
export const readIllustration = async (src: string) => {
  "use cache";
  if (!SAFE_SRC.test(src)) throw new Error(`Illustration src must be /illustrations/<name>.svg, got "${src}"`);
  return readFile(path.join(process.cwd(), "public", src), "utf8");
};
