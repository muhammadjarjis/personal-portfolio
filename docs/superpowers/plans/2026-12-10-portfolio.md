# Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a motion-led personal portfolio for Muhammad Jarjis. It has a home page, `/about`, one MDX case study per project and a downloadable general CV.

**Architecture:** A Next.js 16 App Router site, fully server-rendered. All content is in the HTML; motion is client-side progressive enhancement through a few small client components (`src/motion/*`). Case studies are MDX files that export a typed `meta`; one loader reads them for the home list and for `/work/[slug]`.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText, DrawSVG), Lenis, `@next/mdx`, Vitest + Testing Library, Playwright, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-10-portfolio-design.md`

## Global Constraints

- Site language: English.
- First screen shows name, role, "Based in Bandung · Open to remote", a CV download (`/cv.pdf`) and a contact route, all in the server HTML, never hidden behind animation.
- No full-screen intro overlay. The greeting cycles once per session, next to the role line.
- No WebGL on the home page. Home-page LCP < 2.5 s (Lighthouse mobile preset).
- `prefers-reduced-motion: reduce`: no curtain, marquee, smooth scroll, SplitText or DrawSVG; everything is shown in its final state; links navigate normally.
- WCAG 2.1 AA contrast, full keyboard navigation, visible focus, skip link.
- Carbon ATLAS: no real screenshots, client names or internal data.
- Private repos (Is It a Scam?, Fading Emerald) show "Source private", not a GitHub link.
- Do not reuse dennissnellenberg.com copy, palette, type or wording.
- Do not add the `motion` (Framer) library, a CMS, a blog or a contact form backend.
- Site URL comes only from `NEXT_PUBLIC_SITE_URL` (fallback `https://${VERCEL_PROJECT_PRODUCTION_URL}`, then `http://localhost:3000`).
- The contact email comes only from `NEXT_PUBLIC_CONTACT_EMAIL`, which the owner sets in `.env.local` and in Vercel; the address is never hard-coded in the repo. If it is unset, the email button is hidden and LinkedIn stays visible.
- `.superpowers/` stays out of git.

## Review Focus

1. **Back/forward during a page transition.** The curtain must never stay covering the page after browser history navigation. → Task 6, test `curtain clears on popstate`.
2. **Cmd/Ctrl/Shift/middle-click on a `TransitionLink`.** It must open a new tab or window natively, with no curtain. → Task 6, test `modified click is not intercepted`.
3. **Touch devices (no hover).** The cursor preview must never appear or stick; rows show static thumbnails. → Task 9, test `coarse pointer renders thumbnails and no preview`.
4. **Live demo that fails to load in the iframe.** The "Open in new tab" link must stay visible next to the iframe. → Task 11, test `live embed keeps external link after load`.
5. **JavaScript disabled or failed.** Every page reads fully, and nav links work as plain anchors. → Task 7, Playwright test `home readable without JS`.

---

## File Structure

```
.gitignore                       # adds .superpowers/, .vercel, test output
.env.example                     # NEXT_PUBLIC_SITE_URL=, NEXT_PUBLIC_CONTACT_EMAIL=
public/cv.pdf                    # copy of cv/CV_Muhammad_Jarjis_Frontend_Engineer_General.pdf
public/illustrations/*.svg       # project + owner illustrations (Task 13)
src/app/layout.tsx               # fonts, metadata, Providers, Nav, Footer, skip link
src/app/page.tsx                 # Home: Hero, Profile, WorkList, Experience
src/app/about/page.tsx
src/app/work/[slug]/page.tsx     # case study, generateStaticParams
src/app/sitemap.ts, robots.ts, opengraph-image.tsx
src/app/globals.css              # Tailwind 4 @theme tokens
src/lib/site.ts                  # getSiteUrl(), profile constants
src/lib/time.ts                  # bandungTime()
src/content/types.ts             # ProjectMeta
src/content/projects.ts          # getProjects(), getProject()
src/content/work/*.mdx           # 4 case studies, each `export const meta`
src/mdx-components.tsx           # Figure, Stat, LiveDemo, LiveEmbed
src/components/{Nav,Footer,Hero,Profile,WorkList,Experience,LiveEmbed}.tsx
src/motion/gsap.ts               # registerPlugins(), EASE
src/motion/useReducedMotion.ts
src/motion/SmoothScroll.tsx      # Lenis + gsap ticker
src/motion/Transition.tsx        # TransitionProvider, TransitionLink, Curtain
src/motion/Marquee.tsx, Magnetic.tsx, SplitReveal.tsx, Greeting.tsx, CursorPreview.tsx
tests/unit/*.test.ts(x)          # Vitest
tests/e2e/*.spec.ts              # Playwright
```

---

### Task 1: Scaffold, repo and CV

**Files:**
- Create: the project via `create-next-app`, `.gitignore`, `.env.example`, `vitest.config.ts`, `playwright.config.ts`, `public/cv.pdf`
- Keep: `docs/`, `cv/`

- [ ] **Step 1:** In `/Users/jarjis/personal-portfolio`, run `git init -b main`. Because the folder is not empty, scaffold into a temp dir and copy in: `npx create-next-app@latest /tmp/pf --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --turbopack --no-git`, then `rsync -a /tmp/pf/ ./`.
- [ ] **Step 2:** Install with `npm i gsap lenis @next/mdx @mdx-js/react` and `npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @playwright/test @types/mdx`. Add the scripts `"test": "vitest run"` and `"e2e": "playwright test"`.
- [ ] **Step 3:** Append `.superpowers/`, `.vercel`, `test-results/` and `playwright-report/` to `.gitignore` (`.env*.local` is already ignored by the scaffold). Then run `cp cv/CV_Muhammad_Jarjis_Frontend_Engineer_General.pdf public/cv.pdf`.
- [ ] **Step 4:** Playwright config: `webServer: { command: "npm run build && npm start", url: "http://localhost:3000", env: { NEXT_PUBLIC_CONTACT_EMAIL: "test@example.com" } }`, with projects `chromium` and `mobile` (`devices["Pixel 7"]`).
- [ ] **Step 5: Verify.** Run `npm run build && npm test -- --passWithNoTests`. Expected: build succeeds.
- [ ] **Step 6: Commit and connect the remote.**
```bash
git add -A && git commit -m "chore: scaffold Next.js 16 site, add design spec, plan and general CV"
git remote add origin https://github.com/muhammadjarjis/personal-portfolio.git
git push -u origin main
```

### Task 2: Site config, metadata, sitemap

**Files:**
- Create: `src/lib/site.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `tests/unit/site.test.ts`
- Modify: `src/app/layout.tsx` (metadata)

**Interfaces:**
- Produces: `getSiteUrl(env?: Record<string,string|undefined>): URL`, `getContactEmail(env?): string | undefined`, and `profile` (`as const`) with `name, role, location: "Bandung, Indonesia", remote: true, linkedin: "https://linkedin.com/in/muhammadjarjis", github: "https://github.com/muhammadjarjis", cvPath: "/cv.pdf", stats: [{value:"4+",label:"years"},{value:"2,350+",label:"commits"},{value:"15+",label:"microservices"}]`.

- [ ] **Step 1: Failing tests.**
```ts
expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://example.dev" }).href).toBe("https://example.dev/")
expect(getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "pf.vercel.app" }).href).toBe("https://pf.vercel.app/")
expect(getSiteUrl({}).href).toBe("http://localhost:3000/")
expect(getContactEmail({})).toBeUndefined()
expect(getContactEmail({ NEXT_PUBLIC_CONTACT_EMAIL: " a@b.co " })).toBe("a@b.co")
```
- [ ] **Step 2:** Run `npm test site`. Expected: FAIL.
- [ ] **Step 3:** Implement. Layout `metadata` gets `metadataBase: getSiteUrl()`, title template `"%s — Muhammad Jarjis"`, a description and `openGraph`. `sitemap.ts` lists `/` and `/about` (the work slugs are added in Task 12).
- [ ] **Step 4:** Run `npm test site`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: site url config and metadata`.

### Task 3: Content model and draft case studies

**Files:**
- Create: `src/content/types.ts`, `src/content/projects.ts`, `src/content/work/{carbon-atlas,is-it-a-scam,fading-emerald,living-earth}.mdx`, `src/mdx-components.tsx` (stub), `tests/unit/projects.test.ts`
- Modify: `next.config.ts` (`withMDX`, add `mdx` to `pageExtensions`)

**Interfaces:**
- Produces:
```ts
type ProjectMeta = { slug: string; title: string; year: string; role: string; summary: string;
  tags: string[]; liveUrl?: string; repoUrl?: string; sourcePrivate: boolean;
  illustration: string; accent: string; order: number; kind: "work" | "side" }
getProjects(): Promise<ProjectMeta[]>          // sorted by order asc
getProject(slug: string): Promise<{ meta: ProjectMeta; Content: React.ComponentType } | null>
```
- The loader reads the slugs from `src/content/work/*.mdx` with `fs.readdir` and loads each one with `import(\`./work/${slug}.mdx\`)`. To add a project, you add one MDX file and nothing else.

- [ ] **Step 1: Failing tests.**
```ts
expect((await getProjects()).map(p => p.slug)).toEqual(["carbon-atlas","is-it-a-scam","fading-emerald","living-earth"])
expect(await getProject("nope")).toBeNull()
for (const p of await getProjects()) { if (p.sourcePrivate) expect(p.repoUrl).toBeUndefined() }
expect((await getProject("carbon-atlas"))!.meta.liveUrl).toBeUndefined()
```
- [ ] **Step 2:** Run `npm test projects`. Expected: FAIL.
- [ ] **Step 3:** Implement the loader. Write the four MDX drafts with `meta` values from spec §3 (the tags as listed there). Each body uses the sections Overview → Problem → What I built → Key decisions → Result → Stack, drafted from the CV and the repo READMEs. Only Living Earth has a `repoUrl` (`https://github.com/muhammadjarjis/living-earth`).
- [ ] **Step 4:** Run `npm test projects`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: MDX case study content model`.

### Task 4: Visual identity (owner gate)

**Files:**
- Modify: `src/app/globals.css` (`@theme` tokens `--color-bg`, `--color-ink`, `--color-accent`, `--color-curtain`, `--font-display`, `--font-text`) and `src/app/layout.tsx` (`next/font`)

- [ ] **Step 1:** Draft 2 palette + type pairings per spec §6.5: a neutral light base, one strong accent, and a dark footer and curtain. Neither may reuse the reference site's palette or type. Check every text/background pair for ≥ 4.5:1 contrast (≥ 3:1 for large text) with the `check_contrast` tool.
- [ ] **Step 2:** Show both as a hero mockup in the visual companion. **Stop and get the owner's pick.**
- [ ] **Step 3:** Write the chosen tokens and fonts. Run `npm run build`. Expected: success.
- [ ] **Step 4:** Commit: `feat: visual identity tokens`.

### Task 5: Motion foundation

**Files:**
- Create: `src/motion/gsap.ts`, `src/motion/useReducedMotion.ts`, `src/motion/SmoothScroll.tsx`, `src/app/providers.tsx`, `tests/unit/reduced-motion.test.tsx`

**Interfaces:**
- Produces: `registerPlugins(): void`, `useReducedMotion(): boolean` and `<Providers>`, which wraps SmoothScroll and TransitionProvider (Task 6).
  - `registerPlugins` is idempotent. It registers ScrollTrigger, SplitText, DrawSVGPlugin and CustomEase `EASE = "portfolio"` = `"0.76,0,0.24,1"`.

- [ ] **Step 1: Failing test.** Mock `matchMedia` so that `(prefers-reduced-motion: reduce)` matches, then check `useReducedMotion()` is `true`. Fire a change event to `false`, then check the hook re-renders with `false`.
- [ ] **Step 2:** Run `npm test reduced-motion`. Expected: FAIL.
- [ ] **Step 3:** Implement. `SmoothScroll` starts Lenis only when reduced motion is false, drives it from `gsap.ticker`, and calls `ScrollTrigger.update` on Lenis scroll.
- [ ] **Step 4:** Run `npm test reduced-motion`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: motion foundation (gsap, lenis, reduced motion)`.

### Task 6: Page transition

**Files:**
- Create: `src/motion/Transition.tsx`, `tests/unit/transition.test.tsx`

**Interfaces:**
- Consumes: `useReducedMotion`, `EASE`.
- Produces: `<TransitionProvider>`, `<TransitionLink href label? ...anchorProps>` and `<Curtain>`. `TransitionLink` always renders a real `<a href>`; `label` is the page name shown on the curtain and defaults to the link text.

- [ ] **Step 1: Failing tests.** Mock `next/navigation` `useRouter().push`, and stub gsap timelines so they resolve immediately.
  - `plain click plays curtain then pushes`: `push` is called once with `"/about"`, after the curtain got `data-state="covering"`.
  - `reduced motion pushes immediately`: the curtain state never changes and `push` is called.
  - `modified click is not intercepted`: with `metaKey`, `ctrlKey`, `shiftKey` or `button: 1`, `push` is not called and `defaultPrevented` stays false.
  - `curtain clears on popstate`: `popstate` while `data-state="covering"` sets `data-state="idle"`.
  - `same-route click does nothing`: a link to the current pathname does not push.
- [ ] **Step 2:** Run `npm test transition`. Expected: FAIL.
- [ ] **Step 3:** Implement.
  - Curtain-in takes 0.5 s: an SVG path morphs its curved top edge to flat, and the curtain shows `label`.
  - On a new pathname (`usePathname` effect), curtain-out takes 0.5 s and curves the other way.
  - Focus moves to `<main>` after navigation.
- [ ] **Step 4:** Run `npm test transition`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: curtain page transitions`.

### Task 7: Layout shell and hero

**Files:**
- Create: `src/components/Nav.tsx`, `Footer.tsx`, `Hero.tsx`, `src/motion/Marquee.tsx`, `Greeting.tsx`, `src/lib/time.ts`, `tests/unit/time.test.ts`, `tests/unit/greeting.test.tsx`, `tests/e2e/home.spec.ts`
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`

**Interfaces:**
- Consumes: `profile`, `getContactEmail`, `TransitionLink`, `useReducedMotion`.
- Produces: `bandungTime(date: Date): string` and `<Hero figureSrc="/illustrations/owner.svg" />`.
  - `bandungTime` returns `"HH:mm WIB"` in Asia/Jakarta time.
  - `Hero` renders the figure with `next/image` and `priority`. This is the LCP element.

- [ ] **Step 1: Failing tests.**
  - `bandungTime(new Date("2026-12-10T01:05:00Z"))` returns `"08:05 WIB"`.
  - Greeting: with an empty `sessionStorage`, it cycles and sets `greeted=1`. With `greeted=1`, it renders only the final word `"Hello"` and does not animate.
  - e2e `first screen`: at 390×844 and at 1440×900, the name, role, "Bandung", a link to `/cv.pdf` and a `mailto:` link are all within the viewport on load.
  - e2e `home readable without JS` (`javaScriptEnabled: false`): the hero text, all 4 project titles and the footer links are visible, and clicking "About" lands on `/about`.
  - e2e `skip link`: the first Tab focuses "Skip to content".
- [ ] **Step 2:** Run `npm test time greeting && npm run e2e -- home`. Expected: FAIL.
- [ ] **Step 3:** Implement.
  - Nav: logo, Work (`/#work`), About, Contact (`#contact`), and a CV button (`download`).
  - Footer (`id="contact"`): a big CTA, a `mailto:` button built from `getContactEmail()`, LinkedIn, GitHub, CV, and `bandungTime` updated every minute.
  - Hero: as in spec §6.2.1.
  - Marquee: speed and direction follow `ScrollTrigger` velocity; static under reduced motion.
  - Until Task 13, use a temporary owner placeholder SVG at the final 3:4 aspect ratio.
- [ ] **Step 4:** Run the same commands. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: layout shell and hero`.

### Task 8: Profile section and magnetic buttons

**Files:**
- Create: `src/components/Profile.tsx`, `src/motion/SplitReveal.tsx`, `src/motion/Magnetic.tsx`, `tests/unit/magnetic.test.tsx`

**Interfaces:**
- Produces: `<SplitReveal as="p">text</SplitReveal>` and `<Magnetic strength={0.3}>child</Magnetic>`. `SplitReveal` splits by word with SplitText, scrubbed by ScrollTrigger; under reduced motion or without JS it renders plain text.

- [ ] **Step 1: Failing test.** `Magnetic` does nothing (no `quickTo` call) under reduced motion or with `pointer: coarse`.
- [ ] **Step 2:** Run `npm test magnetic`. Expected: FAIL.
- [ ] **Step 3:** Implement. The Profile copy is a draft per spec §6.2.2, with a round "About me" `Magnetic` `TransitionLink`. Wrap the footer email button in `Magnetic`.
- [ ] **Step 4:** Run `npm test magnetic`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: profile section with split reveal and magnetic buttons`.

### Task 9: Selected work list and cursor preview

**Files:**
- Create: `src/components/WorkList.tsx`, `src/motion/CursorPreview.tsx`, `tests/unit/worklist.test.tsx`

**Interfaces:**
- Consumes: `getProjects()`, `TransitionLink`.
- Produces: `<WorkList projects={ProjectMeta[]} />`, a server component that renders a `CursorPreview` client child.

- [ ] **Step 1: Failing tests.**
  - It renders 4 rows in order. Each row is a `TransitionLink` to `/work/<slug>` showing the title, `tags.join(" · ")` and the year.
  - `coarse pointer renders thumbnails and no preview`: with `matchMedia("(hover: hover) and (pointer: fine)")` false, each row has an `<img>` thumbnail and there is no `[data-cursor-preview]`.
  - With a fine pointer, hovering a row sets the preview `data-slug` to that slug, and `mouseleave` on the list hides it.
- [ ] **Step 2:** Run `npm test worklist`. Expected: FAIL.
- [ ] **Step 3:** Implement.
  - The preview follows the cursor through `gsap.quickTo(x|y, {duration: 0.5, ease: "power3"})` and shows `illustration` on an `accent` background.
  - Non-hovered rows dim to opacity 0.4.
  - Keyboard focus on a row behaves like hover, with the preview anchored to the row's right edge.
- [ ] **Step 4:** Run `npm test worklist`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: selected work list with cursor preview`.

### Task 10: Experience strip

**Files:**
- Create: `src/components/Experience.tsx`
- Modify: `src/app/page.tsx`, `tests/e2e/home.spec.ts`

- [ ] **Step 1:** Add an e2e assertion that "Jejak.in", "Sep 2022", "2,350+" and "Telkom University" are all present. Run `npm run e2e -- home`. Expected: FAIL.
- [ ] **Step 2:** Implement from `profile.stats` plus the role and education. Run it again. Expected: PASS.
- [ ] **Step 3:** Commit: `feat: experience strip`.

### Task 11: Case study page and MDX components

**Files:**
- Create: `src/app/work/[slug]/page.tsx`, `src/components/LiveEmbed.tsx`, `tests/unit/live-embed.test.tsx`, `tests/e2e/work.spec.ts`
- Modify: `src/mdx-components.tsx` (`Figure`, `Stat`, `LiveDemo`, `LiveEmbed`), and add `<LiveEmbed>` to `src/content/work/{living-earth,fading-emerald}.mdx`

**Interfaces:**
- Consumes: `getProject`, `getProjects`.
- Produces: `<LiveEmbed src title poster />`. Both live demos send no `X-Frame-Options` or CSP frame headers (checked 2026-12-10), so they can be embedded.

- [ ] **Step 1: Failing tests.**
  - `LiveEmbed`: before the click there is no `<iframe>` and the poster `<img>` shows. After clicking "Try it live", there is an `<iframe src>` with `title` and `loading="lazy"`.
  - `live embed keeps external link after load`: the "Open in new tab" link (`target="_blank" rel="noopener"`) is present both before and after the click.
  - e2e:
    - each of the 4 slugs returns 200 and shows its title as `h1`;
    - `/work/nope` returns 404;
    - Carbon ATLAS has no "Live" or "GitHub" link;
    - Is It a Scam? shows "Source private".
- [ ] **Step 2:** Run `npm test live-embed && npm run e2e -- work`. Expected: FAIL.
- [ ] **Step 3:** Implement.
  - Routing: `generateStaticParams` from `getProjects`, with `dynamicParams = false`.
  - Header: title, role, year, tags, and links (Live / GitHub / "Source private").
  - `Figure` runs DrawSVG on enter; static under reduced motion.
  - The page ends with a "Next project" `TransitionLink`.
  - Per-page `generateMetadata`.
- [ ] **Step 4:** Run the same commands. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: case study pages and MDX components`.

### Task 12: About page and full sitemap

**Files:**
- Create: `src/app/about/page.tsx`, `src/app/opengraph-image.tsx` (name, role and accent on the bg token, 1200×630), `src/app/icon.svg` (monogram "MJ")
- Modify: `src/app/sitemap.ts` (add the work slugs from `getProjects`), `tests/e2e/home.spec.ts`

- [ ] **Step 1:** Add e2e tests and run them. Expected: FAIL.
  - `/about` shows the CV skill groups (Frontend, State & Data, Security, Enterprise, Data Viz & 3D, AI, Design & UX, Testing & Tools) and the CV link.
  - `/sitemap.xml` contains `/work/carbon-atlas`.
- [ ] **Step 2:** Implement. The story is a draft, the skills are copied from `cv/cv.html`, and the owner figure is reused. Run the tests. Expected: PASS.
- [ ] **Step 3:** Commit: `feat: about page and full sitemap`.

### Task 13: Illustrations (owner gate)

**Files:**
- Create: `public/illustrations/{owner,carbon-atlas,is-it-a-scam,fading-emerald,living-earth,carbon-atlas-architecture}.svg`

- [ ] **Step 1:** Draw all of them in one line style.
  - Single stroke weight, `stroke="currentColor"`, no fills except the accent.
  - Every path that DrawSVG animates uses `pathLength="1"`.
  - The owner figure is half-body, 3:4 and bottom-anchored. It stays generic unless the owner sends a reference photo.
  - The Carbon ATLAS diagram shows frontend modules → API gateway → microservices, with no client names.
- [ ] **Step 2:** Show them in the visual companion. **Stop and get the owner's approval.**
- [ ] **Step 3:** Run `npm run build && npm run e2e`. Expected: PASS.
- [ ] **Step 4:** Commit: `feat: illustrations`.

### Task 14: Copy review (owner gate)

- [ ] **Step 1:** Collect all draft copy (hero, profile, footer CTA, about story, 4 case studies) into one list. Run the `antislop:antislop-copywriting` skill on it.
- [ ] **Step 2:** **Stop and get the owner's edits.** Apply them.
- [ ] **Step 3:** Commit: `content: owner-reviewed copy`.

### Task 15: QA and deploy

**Files:**
- Create: `tests/e2e/a11y.spec.ts`, `tests/e2e/reduced-motion.spec.ts`
- Install: `npm i -D @axe-core/playwright`

- [ ] **Step 1: Tests.**
  - a11y: `AxeBuilder` on `/`, `/about` and `/work/carbon-atlas` reports 0 serious or critical violations.
  - reduced motion (`reducedMotion: "reduce"`): clicking "About" navigates without `[data-state="covering"]` ever appearing, and the marquee track has `getAnimations().length === 0`.
  - The mobile project passes the Task 7 `first screen` test.
- [ ] **Step 2:** Run `npm run e2e`. Expected: PASS. Fix any failures in the component that owns them.
- [ ] **Step 3:** Run `npx lighthouse http://localhost:3000 --preset=perf --form-factor=mobile --only-categories=performance,accessibility`. Expected: LCP < 2.5 s and accessibility ≥ 95.
- [ ] **Step 4: Deploy.**
  - Ask the owner to set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel and in `.env.local` themselves.
  - Run `vercel link`, then `vercel --prod`.
  - Set `NEXT_PUBLIC_SITE_URL` to the production `*.vercel.app` URL.
  - Verify: `curl -sI https://<prod>/cv.pdf` returns `200` and `application/pdf`.
- [ ] **Step 5:** Commit `chore: a11y and reduced-motion tests, deploy`, then run `git push`.
