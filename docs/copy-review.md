# Copy review (Task 14)

All the copy the site shows, checked with antislop-copywriting. Mark each proposal **OK** or **no**, or write your own version. Answer the questions in part B. I apply only what you approve.

## A. Proposed edits

| # | Where | Now | Proposal | Reason |
|---|---|---|---|---|
| A1 | Footer, big CTA | Let's work together | Hiring a frontend engineer? Let's talk. | "Let's work together" is the default CTA on most portfolios. The proposal names who it is for and what to do. |
| A2 | Browser tab title and OG | `Muhammad Jarjis — Frontend Engineer`, `About — Muhammad Jarjis` | `Muhammad Jarjis, Frontend Engineer`, `About \| Muhammad Jarjis` | Em dashes in text are an AI tell. The dash after the name in the hero marquee stays: it is a visual separator, not a sentence. |
| A3 | CarbonAtlas, Key decisions | ...which closes the most common XSS token theft. | ...which stops token theft through XSS. | "Most common" is a claim with no source. |
| A4 | CarbonAtlas, Key decisions | ...so users never meet a dead end. | ...so users do not land on pages they cannot use. | "Never" is absolute. The proposal says exactly what happens. |
| A5 | Fading Emerald, Result | ...covering 25 years of fire data... | ...covering fire data from 2001 to 2026... | 2001 to 2026 inclusive is 26 years. Stating the range avoids the miscount. |
| A6 | Fading Emerald / Living Earth | colour, licence | color, license | The rest of the site uses US spelling. |
| A7 | Living Earth, Overview | ...a scroll story explains how we got here. | ...a scroll story shows how temperature, sea ice, CO₂ and Indonesian forest have changed. | "How we got here" is vague. The four chapters are already listed in "What I built". |
| A8 | About, first sentence | I like the part of frontend where the data is heavy, the rules are strict and the interface still has to feel simple. | Keep, or: I like frontend work where the data is heavy and the rules are strict, but the screen still has to look simple. | Optional. Three parallel items are a mild AI tell, but this line has a voice. Your call. |

## B. Facts I need you to confirm

| # | Claim | Where | Question |
|---|---|---|---|
| B1 | Stack: Vercel AI SDK, AI Gateway, zod | Is It a Scam?, Stack and What I built | Does the app really use these three? It comes from the CV, but this was still open. |
| B2 | 100% precision and 100% recall, 30-message holdout | Is It a Scam?, Result | Still accurate? Recruiters may ask, so it has to hold up. |
| B3 | "I own most of its frontend" / "~75% of the frontend codebase" | About, CarbonAtlas | Do both still hold today? |
| B4 | Experience: "Full-time, Tangerang Selatan" | Home, Experience strip | You are now based in Jakarta. Is the office still in Tangerang Selatan, or should this say Jakarta or Remote? |
| B5 | "sells to banks, energy and technology companies" | About | Is Jejakin OK with naming these sectors? No company names are used. |
| B6 | Living Earth, Fading Emerald and Is It a Scam? are dated 2026 | Case study headers | Is the year right for all three? |

## C. Already clean, no change proposed

- **Hero**: "Based in Jakarta · Open to remote", "Frontend Engineer", greeting, Download CV, Email me / LinkedIn.
- **Profile**: "I build frontends for products with complex data: enterprise dashboards, maps and apps that have to be secure." and "For four years I have built CarbonAtlas, a multi-tenant ESG platform, from its first commit. I care about access control, performance and interfaces that stay clear when the data gets heavy."
- **About**: paragraphs two and three (Jejakin, the 2,350+ commits, side projects).
- **404 page**: "Page not found. This page does not exist. The work and the CV are on the home page."
- **The four case studies**: everything outside the rows above. I found no buzzwords, no em dashes in the body, and no unsourced numbers apart from B2 and B3.

Full source of each piece of copy:
- [Hero.tsx](../src/components/Hero.tsx)
- [Profile.tsx](../src/components/Profile.tsx)
- [Footer.tsx](../src/components/Footer.tsx)
- [about/page.tsx](../src/app/about/page.tsx)
- [work/*.mdx](../src/content/work/)

## Owner decisions (2026-12-10)

- A1 to A6: approved and applied.
- A7 and A8: approved later the same day and applied.
- B1: confirmed.
- B4: the owner lives in Jakarta and works in Bintaro, Tangerang Selatan. The hero says Jakarta to keep it general and open to remote work. The Experience strip keeps the office location, Tangerang Selatan.
- B2, B3 and B6: confirmed by the owner.
- B5: the owner asked to frame Jejakin as climate tech (see jejakin.com/en). The client sector list (banking, energy, technology) is removed from the site; About and CarbonAtlas now describe what the platform does.
- B5 follow-up: the owner confirmed the client sectors (banking, energy, technology) are accurate. They are back in the CarbonAtlas case study and stay in the CV. About keeps the climate-tech framing.
