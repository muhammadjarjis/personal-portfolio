type Env = Record<string, string | undefined>;

// Explicit reads so Next.js can inline NEXT_PUBLIC_* in client bundles too.
const defaultEnv = (): Env => ({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

const clean = (value: string | undefined) => value?.trim() || undefined;

export const getSiteUrl = (env: Env = defaultEnv()): URL => {
  const explicit = clean(env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return new URL(explicit);
  const vercel = clean(env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
};

export const getContactEmail = (env: Env = defaultEnv()): string | undefined =>
  clean(env.NEXT_PUBLIC_CONTACT_EMAIL);

export const profile = {
  name: "Muhammad Jarjis",
  role: "Frontend Engineer",
  location: "Bandung, Indonesia",
  remote: true,
  linkedin: "https://linkedin.com/in/muhammadjarjis",
  github: "https://github.com/muhammadjarjis",
  cvPath: "/cv.pdf",
  stats: [
    { value: "4+", label: "years" },
    { value: "2,350+", label: "commits" },
    { value: "15+", label: "microservices" },
  ],
  experience: {
    role: "Frontend Developer",
    company: "Jejak.in",
    period: "Sep 2022 – Present",
    summary: "B2B SaaS, climate-tech (ESG and carbon MRV). Full-time, Tangerang Selatan.",
  },
  // Copied from cv/cv.html.
  skills: [
    { group: "Frontend", items: "React 18/19, Next.js (App & Pages Router), TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, shadcn/ui, SASS, responsive design" },
    { group: "State & Data", items: "TanStack Query (caching, pagination), Zustand, Redux Toolkit, Axios, REST APIs, 15+ microservice integrations, zod validation" },
    { group: "Security", items: "JWT auth with refresh tokens & httpOnly cookies, Next.js middleware route protection, RBAC & permission-gated UI, XSS prevention, input sanitization, CSP & security headers, CORS, SSRF-safe URL handling, dependency audits (npm audit, Dependabot)" },
    { group: "Enterprise", items: "Multi-tenancy, workspace switching, subscription gating, i18n (EN/ID), PDF report generation" },
    { group: "Data Viz & 3D", items: "ApexCharts, Chart.js, D3-Geo, OpenLayers, MapLibre GL, GeoServer WMS/WFS, Three.js / React Three Fiber, Potree, GSAP" },
    { group: "AI", items: "Vercel AI SDK & AI Gateway, structured LLM output with zod, rule-based fallbacks when the model is unavailable" },
    { group: "Design & UX", items: "Figma design-to-code, reusable component systems, UX collaboration with designers and product owners" },
    { group: "Testing & Tools", items: "Jest, Vitest, browser DevTools debugging, Git, Docker, CI/CD, Vercel" },
  ],
  education: [
    { school: "Telkom University", degree: "Bachelor's Degree, Informatics", period: "2018 – 2021" },
    { school: "Telkom University", degree: "Associate's Degree, Information Technology", period: "2015 – 2018" },
  ],
} as const;
