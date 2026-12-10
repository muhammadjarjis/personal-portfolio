import type { MDXComponents } from "mdx/types";
import { Figure } from "@/components/Figure";
import { LiveEmbed } from "@/components/LiveEmbed";

const Stat = ({ value, label }: { value: string; label: string }) => (
  <span className="inline-flex flex-col gap-1">
    <span className="font-display text-4xl font-extrabold font-stretch-expanded text-accent sm:text-5xl">{value}</span>
    <span className="text-muted">{label}</span>
  </span>
);

const Stats = ({ children }: { children: React.ReactNode }) => (
  <div className="my-10 flex max-w-3xl flex-wrap gap-x-14 gap-y-6">{children}</div>
);

const LiveDemo = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="my-10 flex max-w-3xl items-center justify-between gap-6 rounded-2xl bg-curtain p-6 text-bg sm:p-8"
  >
    <span className="font-display text-xl font-extrabold font-stretch-expanded sm:text-2xl">{label}</span>
    <span className="shrink-0 text-curtain-muted">Opens in a new tab</span>
  </a>
);

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-16 mb-4 max-w-3xl font-display text-2xl font-extrabold font-stretch-expanded sm:text-3xl" {...props} />
  ),
  p: (props) => <p className="my-4 max-w-3xl text-lg leading-relaxed" {...props} />,
  ul: (props) => <ul className="my-4 max-w-3xl list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-accent" {...props} />,
  strong: (props) => <strong className="font-semibold" {...props} />,
  a: (props) => <a className="underline underline-offset-4" {...props} />,
  Figure,
  LiveEmbed,
  LiveDemo,
  Stat,
  Stats,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
