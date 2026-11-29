# Portfolio v2 — round 7: focus, speed and a real light theme

Arun's feedback on the live v2 (`c3c377d`): (1) the hero has too much content and no focus point, (2) dark mode is good
but light mode is worse, (3) the About page carries far more than it needs, (4) the home page scrolls too much,
(5) the intro takes too long and the logo beat after the name isn't needed, (6) the floating header should open on
hover from any section, (7) fix the earlier audit items, keep the code clean (no hard-coded values) and keep these
notes. Measured with Playwright before and after (1440 × 900 desktop, iPhone 13).

---

## 1. Before → after

| | Before (v2, `c3c377d`) | After (round 7) |
|---|---|---|
| Intro | Enter gate + sound on, greetings, nicknames, name, logo beat, tile streams — **~15 s**, on every new tab and on deep links | Greetings → name, **~3.5 s**, home only, once per visitor, never on deep links; no gate, no sound |
| Home height (desktop) | 17,224 px · **19 screens**, 9 sections | 4,728 px · **5.3 screens**, 5 sections |
| Home height (phone) | 16,306 px | 7,030 px |
| Hero | 17 competing items: clock, status HUD, legend, "drag to rotate", 2 statements, 3 stats, 2 CTAs, scroll story (2.3 screens) | One screen: availability pill → headline → one line of proof → **View work** / Résumé / Ask my AI |
| About page | 7,733 px · 14 headings, half repeating the home page | 2,801 px · **3.1 screens**, 4 parts |
| Light mode | Half-built: cream page with black slabs (About card, case cards, journey, crawl, footer); red CTAs read as errors | Every band follows the theme; calm warm-neutral page, deep burgundy accent |
| Header | Folded pill only unfolds at the very top | Hovering the pill (≥1280 px) unfolds the full bar from any section |

## 2. Decisions & status

| Item | Decision | Status |
|---|---|---|
| Intro | Remove the gate and the logo beat; greetings → name → fade (`Loader.tsx`). Home only, once per visitor (`localStorage`), skipped on deep links, reduced motion and repeat visits. The head script hides the overlay **before paint** (`data-intro="off"`), so it never flashes. Click / Esc / Skip still end it. | ✅ |
| Sound | Off by default (`lib/intro.ts`); unused power-up / chime / hand-off code removed | ✅ |
| Hero | Headline **"I design AI products people trust — and build them."**; sub states the honest numbers (3+ years SaaS/FinTech, 5+ in design); globe plays globe → portrait on its own after the intro (no scroll-jacking); on phones the globe sits under the text | ✅ EN / TA / HI |
| Home structure | Hero → **Selected work** (3 cards: Orion, Shareline, Harbor; order in `content/projects.ts → homeFeatured`) → Experience (compact list) → About strip → Contact | ✅ |
| Moved off home | Project index + UI archive → `/case-studies`; How I work → `/about`; **story crawl deleted**; "What are you hiring for" rows merged into the footer; giant wordmark removed | ✅ |
| Experience | Compact rows (dates · role & company · up to 3 points), no sticky road; "Lead" changed to "Design" (honest scope); Embarckle now says he designed client websites | ✅ EN / TA / HI |
| About page | Intro + story (photo card) → how I work (4 cards) → education & toolbox → contact. Removed: company cards, "Design DNA", "Chennai. For now.", "Enough about me", second hire rows, Python course | ✅ |
| Light theme | New tokens in `globals.css`: paper `#f5f3ee`, ink `#16110f`, accent `#7a1218`, stage `#ece7de`; `.dark-stage` no longer forces dark colours; case-study stages use `on-night` tokens instead of hard-coded white / champagne | ✅ both themes checked |
| Header hover | `Nav.tsx`: `wide` / `scrolled` / `peek` state; hovering the pill unfolds the bar, leaving folds it after 220 ms; the scrolled bar gets a solid background | ✅ |
| Music | Opt-in: hidden until "Play music" in the footer; × closes it; choice remembered | ✅ |
| Chat button | On phones it waits until the hero (which has its own "Ask my AI") has scrolled away, so it no longer covers hero text | ✅ |
| Harbor label | **"Client work · Shipped"** for both Harbor cases (confirmed by Arun in round 7.2; `caseLabel()` helper) | ✅ web + mobile |
| Unfinished projects | `draft: true` on AI search for IR, AI Design Canvas, Feedback portal: hidden from home, nav, `/case-studies`, sitemap and routes (404); still known to the portfolio assistant as "case study in progress" | ✅ content plan in §4 |
| Résumé | Explicit choice instead of IP guessing: header/hero → International (`/api/resume?v=international`), footer lists **International** and **India**; old `…Resume-2026-10.pdf` (wrong LinkedIn, old numbers) deleted | ✅ |
| Sitemap | Adds `/about`, `/case-studies`, `/design-system`; drafts excluded | ✅ |
| Clean code | Shared keys in `lib/preferences/keys.ts` (`INTRO_KEY_SERVER`, `INTRO_OFF`); timing / breakpoint constants named at the top of each component; colours only through tokens (`--c-on-crimson` added); dead components removed (`Crawl`, `Work`, `WorkGrid`, `HowIWork`, `ProcessSteps`, `AboutClient`, `FitText`) and their unused strings in all three languages | ✅ |

## 3. Verification

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ no errors |
| `eslint src` | ✅ 0 errors; 4 warnings, all pre-existing (`Blocks.tsx` `brand`, `ds/docs/demos.tsx` HoverCard imports) |
| `next build` | ✅ |
| Console / page errors (home, first visit) | ✅ none |
| Intro: first visit / repeat visit / deep link | ✅ ~3.5 s (4.2 s incl. load) / none / none |
| Header hover after scrolling | ✅ unfolds; folds again on leave |
| Phones: horizontal scroll | ✅ none on `/en`, `/en/about`, `/en/case-studies` |
| axe WCAG 2.2 AA | ✅ **0 violations** — 12 pages × 2 themes, EN / TA / HI (`docs/v2-round7-axe-report.txt`). Fixed on the way: the dimmed "scroll-lit" questions on case-study pages (`text-ink/25` → `text-ink-3`, now ≥ 3:1 before they light up) |

Open after round 7 (resolved in round 7.2, §5): Magnil "+30%", the small-print targets label, the two-page résumés.

## 4. Security fix (round 7.1)

| Item | Detail | Status |
|---|---|---|
| Cause | `next@16.4.3` is in the affected range (16.0.0–16.4.4) of 7 moderate advisories — `use cache` / root-param cache leaks and poisoning (GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8, GHSA-rhh4-g77r-r9qj, GHSA-vvgp-ww4w-46vf), SVG bypass in image optimisation (GHSA-7qx7-33qx-rqx2), HttpOnly cookie exposure on Edge routes (GHSA-f3mh-rxg3-f5g2), cross-client response injection when self-hosting (GHSA-pc58-hwjq-p385). It also made `next dev` / `next build` stop once on start-up to print the warning. | — |
| Fix | `next` and `eslint-config-next` 16.4.3 → **16.4.6** (patch release, pinned exactly); `npm audit fix` for a dev-only `minimatch` advisory (GHSA-g3hv-75wg-m249) pulled in by the lint tooling | ✅ |
| Result | `npm audit`: **0 vulnerabilities** (production and dev); `package-lock.json` in sync, so `npm ci` works again | ✅ |
| Checks | `tsc` ✅ · `eslint` 0 errors ✅ · `next build` first run, no warning ✅ · `next dev` starts and serves `/en`, `/about`, `/case-studies`, a case study, `/ta`, `/hi` with a clean browser console ✅ | ✅ |
| Known dev-only note | `next/font` logs "Failed to find font override values for Atkinson Hyperlegible Next" (the optional readable font in the accessibility panel) — harmless, the font has `adjustFontFallback: false`; listed for the next round | open |

## 5. Round 7.2 — claims, résumé, link previews, clean build

Arun confirmed (round 7.2): the counts below can be explained in an interview; Magnil's "+30%" cannot; Harbor (web + mobile) is shipped.

| Item | Decision | Status |
|---|---|---|
| Résumé | Rebuilt as **one page** for both versions by a committed generator (`scripts/build-resume.py`): honest summary (5+ years in design, 3+ in SaaS/FinTech), counts back in — **9 usability sessions, 11 audit issues, 4 products, 6+ clients, MVP in 6 weeks to 500+ beta users at 4.2/5** — Embarckle web design, links to the Orion / Shareline / Harbor case studies, skills cut to 4 lines; Helvetica (ATS-safe, text extracts cleanly) | ✅ both 1 page |
| Same counts on the site | Experience bullets and the retirement-MVP summary now carry the confirmed counts, so the résumé and the site agree | ✅ EN / TA / HI |
| Magnil | "+30% operational efficiency" removed (card summary, case meta, metrics block); the block now shows the scope (3 roles, 35+ screens, 12 weeks) | ✅ EN / TA / HI |
| Targets label | "Targets — not measured results" is now a visible accent pill above the metric cards, not small print below | ✅ |
| Harbor | Label "Client work · Shipped"; the provenance-label code is back to two cases (`aiConcept` removed). Flagged for Arun: the mobile case has a band titled "Concept: Ask Harbor in your pocket — added for this portfolio", and some screenshots carry "a portfolio concept" in the image itself | ✅ / ❓ confirm the band |
| Link previews | `src/app/[lang]/opengraph-image.tsx`: 1200×630 card (status, headline, name, address) pre-rendered per language at build time; `twitter:card = summary_large_image` | ✅ |
| Site address | One constant (`src/lib/site.ts`) used by metadata, sitemap, robots and the preview card | ✅ |
| Dev font warning | Turbopack's built-in Google-font loader ignored `adjustFontFallback: false` for Atkinson Hyperlegible Next and logged a warning on every compile; the font is now self-hosted with `next/font/local` (`src/fonts/`, SIL OFL note added) | ✅ no warning |
| Lint warnings | Unused `brand` prop on `BlockView`, unused `CaseStudy` type import, unused HoverCard imports in the DS demos removed | ✅ 0 warnings |

Verification (round 7.2): `tsc` ✅ · `eslint` **0 errors, 0 warnings** ✅ · `next build` ✅ (no warnings) · `npm audit` 0 ✅ · axe WCAG 2.2 AA **0 violations** (12 pages × 2 themes) ✅ · intro ~3.5 s, none on repeat / deep links ✅ · header hover ✅ · home 5.1 screens (desktop) ✅ · `next dev` runs with a clean console ✅

## 6. Next — content for the three hidden case studies (needs Arun's input)

Same structure as the published cases (hero → what success looks like → background → research → the design question
→ what I designed → validation → learnings), so they slot into `content/case-studies/` and drop `draft: true` when done.

| | AI search for Investor Relations (Euroland IR) | Feedback portal (Congruent Solutions) | AI Design Canvas (personal) |
|---|---|---|---|
| **Story in one line** | IR managers ask questions in plain language instead of digging through filings and data | One place to capture, organise and act on client and user feedback | Product requirements in, on-brand UI out — inside Figma, with several agents |
| **Label** | Client work · Shipped | Client work · Shipped | Personal project · in progress |
| **Already known** | Natural-language search over documents and financial data; part of the IR CRM tools; design system shared with Orion | Single view of feedback to prioritise improvements | Domain-aware, multi-agent; outputs on-brand designs in Figma |
| **Design question (draft)** | How do you make an AI answer about a company's numbers trustworthy enough to send to an investor? | How does a product team go from 100 scattered comments to 3 decisions? | How do you keep an AI's design output on-brand and editable instead of a dead screenshot? |
| **Likely chapters** | Query patterns → answer with sources → follow-ups → "no answer" state → permissions | Capture channels → tagging & dedupe → prioritisation view → closing the loop with the client | Requirement parsing → agent roles → brand tokens → Figma output → where it fails |
| **Screens needed** | Search box, answer with citations, empty / no-result, document preview (anonymised) | Inbox, feedback detail, board / priority view, client-facing status (anonymised) | Input, agent plan, generated frames, before/after edits |
| **Questions for Arun** | Your role and team size? Timeline? Who used it and roughly how many? Any real feedback or adoption signal? What was hard (accuracy, permissions)? | Role and team? Was it shipped and used internally / by clients? What did it replace (email, sheets)? One decision it changed? | How far is it built? Which tools (Figma plugin API, Claude)? Can we show a short recording? What doesn't work yet? |
| **Effort once answers arrive** | ~1 day | ~1 day | ~0.5 day (shorter "in progress" write-up) |
