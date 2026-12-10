export type ProjectMeta = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  sourcePrivate: boolean;
  illustration: string;
  accent: string;
  order: number;
  kind: "work" | "side";
};
