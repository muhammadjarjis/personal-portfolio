# Personal Portfolio — Design

Date: 2026-12-10
Owner: Muhammad Jarjis
Status: draft v2 (after builder check), awaiting owner approval

## 1. Intent

A personal portfolio site that gets recruiters from any industry to remember Muhammad Jarjis and get in touch or download the CV.

Muhammad Jarjis is a Frontend Engineer with 4+ years of experience. Based in Jakarta, open to remote work. The main body of work is CarbonAtlas at Jejakin, an enterprise ESG and carbon MRV SaaS. Built from the first commit, with ownership of about 75% of the frontend codebase. There are also three live side projects.

The owner wants a site that is "not ordinary": motion-heavy and illustrated, with a strong personal presence. At the same time, it must stay quick to scan for a recruiter.

## 2. Goals, non-goals, anti-goals

**Goals**
- A recruiter can see name, role, location/remote status, a CV download and a contact route within the first screen, with no wait for animation.
- The motion and craft itself proves frontend skill: page transitions, scroll-driven text, cursor-following previews, drawn SVG illustrations.
- Positioning is general. Every project shows transferable skill tags (for example `Enterprise SaaS · RBAC · Security`), so fintech, B2B SaaS, govtech and others recruiters can map it to their role.
- New projects can be added later without touching components (one content file per project).

**Non-goals**
- Blog, CMS, dark/light theme toggle, analytics dashboard, contact form backend.
- Bilingual site in v1 (see 7. Calls).

**Anti-goals** (the site fails if any of these is true, even when it technically works)
- It looks like a clone of dennissnellenberg.com. We take the *patterns* the owner liked (curtain page transitions, profile hero with photo and moving name, hover-preview project list), never its copy, layout specifics, colours, type or wording.
- Animation blocks reading: content hidden until an intro finishes, or scroll hijacked so that the page feels slow.
- It reads as "climate-tech only". Climate work is evidence, not the label.
- It exposes confidential employer material (see 4).
- It breaks for `prefers-reduced-motion`, keyboard users or slow phones.

## 3. Content

Sources: CV PDF (`~/Downloads/Lamaran-ESGpedia-Frontend/CV_Muhammad_Jarjis_Frontend_Engineer.pdf`) and GitHub READMEs.

| Project | Type | Link | Skill tags (proposal) |
|---|---|---|---|
| CarbonAtlas | Work (Jejakin, 2022–now) | none (employer product) | Enterprise SaaS · RBAC · Multi-tenant · Security · i18n · Maps |
| Fading Emerald | Side project | fading-emerald.vercel.app (repo private) | Interactive maps · MapLibre · 3D · Data viz |
| Living Earth | Side project | living-earth-beige.vercel.app (repo public) | Three.js · R3F · GSAP · Scroll story |
| Is It a Scam? | Side project | cek-penipuan.vercel.app (repo private) | AI integration · Security (PII redaction, SSRF guard) · OCR |

Order on the home page: CarbonAtlas first (strongest), then Is It a Scam? (non-climate, security and AI), then Fading Emerald, then Living Earth.

Headline stats from the CV: 4+ years, 2,350+ commits on CarbonAtlas, 15+ microservices integrated.

## 4. Constraints

- **CarbonAtlas is an employer product.** No real screenshots, client names or internal data. It is shown as a written case study (problem, role, technical decisions, outcome) with self-made illustrations and diagrams. The owner can relax this later.
- Two repos are private. Case studies link to the live demo; they show "source private" instead of a GitHub link.
- **Hero figure:** v1 uses a self-made illustration of the owner (half-body, same line style as the project illustrations, transparent SVG/WebP). It sits bottom-anchored in the same slot the photo will use. Later the owner supplies a half-body photo; the background is removed and it replaces the illustration by swapping one asset, with no layout change.
- **Domain:** `muhammadjarjis.com` (registered at Cloudflare, DNS only, no proxy). `www` redirects to the apex with a 308. v1 first shipped on the default `*.vercel.app` URL. The site URL comes from one env var (`NEXT_PUBLIC_SITE_URL`) used by `metadataBase`, OG URLs, canonical and `sitemap.xml`, so a custom domain only needs a new value later.
- **CV file:** `/cv.pdf` is the general-industry CV built from `cv/cv.html` (rendered to `cv/CV_Muhammad_Jarjis_Frontend_Engineer_General.pdf`). It contains only email, LinkedIn, GitHub and city (no phone or address). The ESG-tailored CV stays private.
- Performance budget on the home page: LCP < 2.5 s on a mid-range phone over 4G. No WebGL on the home page.
- Accessibility: WCAG 2.1 AA contrast, full keyboard navigation, visible focus. With `prefers-reduced-motion`, there are no transitions, marquee or smooth scroll; everything is shown in its final state.
- Site works without JavaScript for reading content (server-rendered); motion is progressive enhancement.

## 5. Approaches considered

1. **Planet Console:** a large 3D globe hero, with projects as pins and the camera flying to each one. *Dropped.* It ties the identity to climate (anti-goal), puts WebGL on the first screen, and the owner preferred the profile-led direction.
2. **Field Notebook:** editorial, with paper texture and hand-drawn SVG. *Not picked as the main direction.* Its drawn-stroke illustration style is kept for the case studies.
3. **Product Film:** a bento grid of animated UI recreations. *Dropped:* too close to an "ordinary" portfolio.
4. **Profile with motion (chosen by the owner).** A photo-led hero with a moving name, curtain page transitions, a hover-preview project list, and 3D/maps moved into the case studies where they act as proof.

## 6. Design

### 6.1 Pages and routes
- `/`: Home: hero, short profile, project list, experience summary, contact footer.
- `/work/[slug]`: one case study per project, from MDX.
- `/about`: longer profile: story, skills grouped as in the CV, education, photo.
- Contact is the footer on every page (email `mailto:`, LinkedIn, GitHub, CV download). There is no separate contact page.
- `/cv.pdf`: static copy of the CV.

### 6.2 Home sections
1. **Hero.** The owner figure (illustration in v1, photo later) is centred and anchored to the bottom. The full name scrolls as a large horizontal marquee behind/under the figure; its speed and direction follow scroll velocity. On the left: a "Based in Jakarta · Open to remote" pill with a small spinning wireframe globe. On the right: the role line. In the nav: Work, About, Contact, and a CV button. All text is in the initial HTML.
2. **Profile.** One or two sentences of positioning (general, for example "I build frontends for products with complex data: enterprise dashboards, maps and apps that have to be secure"). The text reveals word by word on scroll (SplitText). Beside it, a magnetic round "About me" button.
3. **Selected work.** Large rows with the title, skill tags and year. On hover, a floating preview card follows the cursor with eased movement and shows the project's illustration. Rows that are not hovered dim. On touch devices there is no cursor card; each row shows a small static thumbnail instead.
4. **Experience strip.** Jejakin role and dates, the 3 headline stats, and education.
5. **Footer / contact.** A big call to action ("Let's build something" style wording; final copy is the builder's), a magnetic email button, links, and local time in Jakarta.

### 6.3 Motion system
- **Page transition:** a solid curtain with a curved top edge rises, shows the destination page name, then exits upward, curving the other way. It is implemented as a `TransitionLink` that plays the curtain-in animation, then calls `router.push()`; the new page plays curtain-out on mount. Duration is about 1 s in total. There is no full-screen intro overlay: the hero (figure, name, role, CV button) renders immediately, so it does not delay LCP. Instead, a small greeting next to the role line cycles once through a few languages ("Halo", "Hello", …), once per session.
- **Smooth scroll:** Lenis, synced to the GSAP ticker.
- **Text:** SplitText word/line reveals on headings and profile text.
- **Magnetic buttons:** primary buttons follow the cursor slightly (`gsap.quickTo`).
- **Illustrations:** each project has one self-made SVG illustration in a shared line style (drawn-stroke, from approach 2). It animates with DrawSVG when it enters view in the case study, and is reused as the hover preview on home.
- Easing: one shared custom ease for all big moves (curtain, marquee settle), defined once.
- Reduced motion: all of the above are disabled; links navigate normally.

### 6.4 Case study template (MDX)
Frontmatter: `title, slug, year, role, tags[], liveUrl?, repoUrl?, sourcePrivate, illustration, accent, order`.
Body sections: Overview → Problem → What I built → Key decisions (2–4, each with the trade-off) → Result/numbers → Stack.
Optional embedded components: `<Figure>` (illustration/diagram), `<Stat>`, `<LiveDemo>` (link card). For Living Earth and Fading Emerald, `<LiveEmbed>` shows a static screenshot with a "Try it live" button. Clicking loads the live Vercel demo in an `<iframe>`. Nothing from the original repos is ported, so the site does not need MapLibre/three for this; without JS the button is a plain link.

### 6.5 Visual identity
The builder proposes this for owner sign-off before building pages. It must not reuse the reference site's palette or type. Starting point: a neutral light base with one strong accent and a contrasting dark footer and curtain. One display typeface and one text typeface, via `next/font`.

### 6.6 Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText, DrawSVG) · Lenis · `@next/mdx` · deployed on Vercel. These match the owner's existing repos. The `motion` library is not used; GSAP covers every need.

## 7. Calls made by Claude (owner can override)
- Site language: **English** (the CV is English and the owner is open to remote). Indonesian is a later addition.
- No separate contact page; the footer is the contact.
- Project order as in section 3.
- No intro overlay; a small greeting that cycles once per session.
- Live demos are embedded by `<iframe>` on click, not re-implemented.
- Touch devices get static thumbnails instead of the cursor preview.

## 7a. Decided by the owner
- Direction 4 (profile with motion), general positioning, recruiter audience.
- Owner illustration in the hero until a photo is ready.
- Default Vercel domain until a custom domain exists.

## 8. Left to the builder
- Exact copy for the hero, profile and footer (draft, then owner review).
- Palette and typefaces (proposal, then owner review).
- Drawing the four project SVG illustrations, the owner illustration (from a reference photo, if the owner provides one) and the CarbonAtlas architecture diagram.
- Case study text, drafted from the CV and the READMEs, then owner review.
- Meta/OG image, favicon, `sitemap.xml`.
