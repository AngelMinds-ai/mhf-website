# Mental Help Foundation — website redesign

A full front-end rebuild of `mentalhelpfoundation.org`, rewritten around the
**Strategic Plan 2026–2032 (Master Edition, v4.0, July 2026)**.

```bash
npm run dev    # http://localhost:3210 (see .claude/launch.json)
npm run build
npm run lint
```

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript ·
Tailwind CSS v4 · lucide-react · motion · svg-dotted-map. 28 fully static routes.

---

## What changed versus the live site

The live site described three regional entities (America / Canada / Africa) and
a loose set of activities. The strategic plan describes something different and
much stronger: **six named programs forming one pathway across six countries.**
The site is now built on that.

| Live site | This rebuild |
| --- | --- |
| 3 regional blurbs | 6 operating countries with individual country strategies |
| "What we do" list | 6 programs, each with promise, mechanism, evidence and boundaries |
| Awareness-first framing | Pathway framing: Understand → Reach → Stabilise → Connect → Strengthen |
| No stated limits | Scope boundary, handoff standard and crisis routing on every relevant page |
| Elementor / WordPress | Static Next.js, no CMS lock-in |

Programs: **My Mental Health** (awareness and media), **AngelMinds** (trusted
community support), **Strangers Care** (psychosocial relief), **HelpMe2**
(addiction response), **BridgeMinds Alliance** (partner access), **MindFru**
(professional technology).

---

## Content architecture

All copy lives in typed content files, not in JSX. Editing these updates every
page, the navigation, the footer and the sitemap at once.

- `src/content/site.ts` — organisation facts, navigation, values, pathway,
  message house, audience offer, strategic choices, 2032 ambition, shared
  systems, handoff standard, crisis guidance, scope boundary.
- `src/content/programs.ts` — the six programs.
- `src/content/countries.ts` — the six operating countries.

### Two content decisions worth reviewing

**1. Canada.** Removed from the site on 2026-08-12 at the founder's request:
the Canadian entity is not yet registered. Once registration completes, add a
Canada entry back to `src/content/countries.ts` (`status: "core"`, region
`"North America"`) and it appears automatically in the footer, /where-we-work,
the world map and the sitemap — nothing else needs to change.

**2. Crisis numbers.** Only the US 988 Suicide & Crisis Lifeline is published,
because it is the one number that could be verified. Every other country routes
to local emergency services. Publishing an unverified helpline would be exactly
the failure the plan's own handoff standard forbids. Add verified national
numbers to `crisis` in `src/content/site.ts` when the country teams supply them.

---

## Design system

Tokens live in `src/app/globals.css`. Components reference **roles**
(`paper`, `ink`, `brand`, `line`, `deep`) rather than raw colours.

The 2026-08-12 "warm foundation" redesign (see `docs/DESIGN-DIRECTION.md`,
synthesized from Friendship Bench, Beyond Blue, Clubhouse International, WFMH,
United for GMH, Mind, NAMI and StrongMinds):

- **Light-only.** The dark colour scheme was removed deliberately — no
  established mental-health charity ships a dark theme, and crisis information
  must look the same for everyone. Dark surfaces are rationed to the footer and
  at most one deep-green band per page.
- Brand green sampled from the MHF mark; **marigold (`--sun-400`) is the giving
  colour** — Donate buttons only, gold on forest ink (the StrongMinds/WFMH
  pattern); clay is reserved for crisis and urgency.
- Fraunces (display, `SOFT 75` axis for rounded serifs) + Nunito Sans (text),
  both self-hosted via `next/font`.
- Organic shape language: arch and blob image masks, a hand-drawn squiggle
  under eyebrows (`.rule`) and headings (`.underline-thread`) — no dot grids,
  beams, marquees or spotlight effects.
- Warm paper background and a subtle grain layer, so large flat areas do not
  read as a template.
- A static crisis strip sits above the header on every page (`CrisisStrip` in
  `src/components/layout/Header.tsx`).

### Motion policy — deliberate

**No JavaScript-driven animation gates content visibility.** Scroll reveals use
a CSS `animation-timeline: view()` layered on top of an already-visible default
state (`src/components/ui/Reveal.tsx`), and the mobile navigation toggles
visibility with no transition at all.

This was a real bug during development: framer-motion reveals left every
below-the-fold section at `opacity: 0` whenever the frame loop was throttled.
On a site where someone may be looking for crisis information, text must never
depend on an animation completing.

`motion` remains in the tree, but **only for decoration** — the number ticker.
Anything that carries meaning renders visible first.

## Component layer (`src/components/magicui/`)

Adapted from the Magic UI registry, rebuilt against MHF tokens. The 2026-08-12
redesign **removed** `DotPattern`/`GridPattern`, `MagicCard`, `BorderBeam`,
`ShinyText` and `ScrollProgress` — dot grids, beams, glare and spotlight
effects read as developer-tool decoration, the opposite of the warm foundation
language. What survives:

| Component | What changed and why |
| --- | --- |
| `NumberTicker` | Server-renders the **final** value, then rewinds and counts up. The original ships `{startValue}`, so without JavaScript every figure on the page reads "0". |
| `DottedMap` / `WorldMap` | Server component; the point cloud resolves at build time and the marker pulse uses SMIL, so the map is static SVG with no client JavaScript. |

---

## Imagery

Photography and the logo were pulled from the live site and are self-hosted in
`public/img` and `public/brand` — these are the Foundation's own licensed assets,
so nothing here is placeholder or invented.

**Open item:** there is no authentic field photography from Cameroon, Kenya,
Ghana, Nigeria or South Africa. The current set is the organisation's existing
stock library. Country pages and program pages have image slots ready; supplying
real, consented field photographs would be the single biggest visual upgrade —
subject to the plan's own rule that beneficiary location, movement or
identifying details are never published.

---

## Backend — not built yet

The front end is complete and deployable as static output. What remains:

1. **Enquiry intake.** `src/components/ui/EnquiryForm.tsx` currently composes a
   structured message and hands it to the visitor's mail client, so it works
   today and stores nothing. Replace `handleSubmit` with a server action writing
   to an intake store; the existing field names are the intended payload shape.
   Triage, consent capture and case linkage follow the plan's handoff standard.
2. **Case management** for Strangers Care: verification records, use-of-funds
   plans, reconciliation and closure — the plan requires all four.
3. **Donations.** Currently deep-links to the existing Zeffy form. A native
   integration would allow per-campaign use-of-funds reporting.
4. **AngelMinds training** — cohorts, assessments, active-status verification.
5. **CMS** for My Mental Health articles and campaigns.

Note that items 1–4 handle sensitive personal data about people in crisis. The
plan's data-protection, retention and access-control requirements should be
designed in from the first schema, not retrofitted.
