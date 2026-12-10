import type { MDXComponents } from "mdx/types";

// Figure, Stat, LiveDemo and LiveEmbed are added in Task 11.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
