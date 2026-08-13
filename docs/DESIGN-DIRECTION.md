# Mental Help Foundation — Design Direction
## From "dark tech startup" to "warm, human, established foundation"

All copy unchanged. This is a reskin of tone, palette usage, and decoration — the token layer in `src/app/globals.css` is already 70% right; the problem is how often `tone='deep'` fires and the Magic-UI effect vocabulary layered on top.

---

## 1. Cross-site patterns (what all 8 references actually do)

1. **Light-first pages; dark is rationed to at most one band + footer.** White or tinted-light bodies everywhere: NAMI runs a blue-tinted off-white `#F4F8FE` page background, Mind is white with pastel section bands, WFMH/Clubhouse/StrongMinds are white with light panels. Dark appears exactly once mid-page as an emphasis band (Beyond Blue's `#23276C` events band, Friendship Bench's dark impact band, StrongMinds' `#1E6184` panels) plus a dark footer (Mind, Beyond Blue, StrongMinds `#494F56`). **Nobody opens interior pages on a dark hero.**
2. **One warm "hot" color reserved exclusively for Donate.** StrongMinds marigold `#F4B438` (the only colored nav item), WFMH gold `#e5b637` (the only filled header button), Clubhouse maroon `#9b243e` pinned block, Beyond Blue magenta `#E50650`, Mind mint `#71f5c4`. The donate color appears nowhere else in the chrome, so it always pops without shouting.
3. **Humanist/rounded sans or soft type; zero techy geometric-grotesk, zero monospace.** Raleway (Friendship Bench, Clubhouse), Quicksand (WFMH), Montserrat+Inter (Beyond Blue), Work Sans at 600 (NAMI), custom rounded MindMeridian (Mind). Warmth comes from letterforms and sentence case, not bold weights.
4. **Documentary photography of real, named people — circle/organic masks.** Named grandmothers (Friendship Bench), named members + locations (Clubhouse), named beneficiaries in hand-painted blob masks (StrongMinds), circle-crop card photos (NAMI filenames literally say "-Circle"), portrait bubbles with offset pastel dots (Beyond Blue). Never gradients-as-imagery, never glassmorphism.
5. **Giant warm-colored stat numerals with tiny caps captions.** Friendship Bench 58px yellow numerals, Clubhouse 900-weight orange numbers, StrongMinds animated "2 Million+ / $13 / 74%", NAMI's dedicated `clamp(40→64px)` stat size. Impact walls, not dashboards.
6. **Pill or gently rounded buttons.** StrongMinds 50px-radius pills, NAMI full pills, Mind 6–8px, Beyond Blue 12px, Friendship Bench arrow-suffixed text links. Zero-radius is the outlier (UGMH, a campaigning org).
7. **Crisis help as a first-class header affordance — styled soft, not alarm-red.** Mind's "Get help now" is soft pink `#ffcdd9` placed *before* Donate; Beyond Blue's "Urgent help" persists in the sticky header; NAMI embeds "call or text 988" in every megamenu panel and closes the homepage with a call/text/crisis tile trio. (Friendship Bench, Clubhouse, WFMH, StrongMinds lack this — noted in their own studies as a gap, not a pattern.)
8. **Trust plumbing does the persuading:** EIN/charity numbers printed in footers (Friendship Bench, UGMH, Mind, StrongMinds), donation-use breakdowns (Clubhouse 81/6/13, Mind 83p/£1), named founders/beneficiaries, physical addresses, report PDFs in nav.
9. **Lowercase/sentence-case editorial eyebrows** — Clubhouse's "breaking news", WFMH's orange h6 labels, NAMI's "We're here to help" — never uppercase-tracked system chips.

---

## 2. Palette

Keep the existing semantic-role architecture (`paper/ink/brand/line/deep`); change values minimally and **change which roles get used where**. Green stays the brand family (logo brain-tree); **marigold is promoted from decoration-only to THE donate/action color** (the StrongMinds/WFMH pattern — gold-on-green is warm, African-charity native, and unmistakably not-SaaS). Clay is demoted to editorial emphasis + crisis tint.

### Backgrounds
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FBF7EF` (keep) | page background — warm cream, never white |
| `--paper-raised` | `#FFFFFF` | cards only |
| `--paper-sunken` | `#F4EDDF` (keep) | alternating section bands |
| `--tint-green` | `#EAF2E4` | soft brand-tinted band (mission, programs) |
| `--tint-sun` | `#FBF1DA` | warm highlight band (newsletter, get-involved) |
| `--tint-clay` | `#F8E9E0` | crisis-note surfaces, gentle-urgency asides |
| `--deep` = forest-800 | `#123723` (keep) | **footer + max ONE homepage band** |

### Ink / text
| Pair | Ratio |
|---|---|
| ink `#26332B` on paper `#FBF7EF` | **≈12.3:1** (AAA) |
| ink on white | ≈13.3:1 (AAA) |
| ink-muted `#4E5D52` on paper | ≈6.5:1 (AA all sizes) |
| on-deep `#FFFFFF` on forest-800 | ≈13:1 (AAA) |

### Brand green
| Token | Hex | Ratio on paper | Use |
|---|---|---|---|
| brand-600 | `#2E6B27` (keep, logo-sampled) | ≈6.1:1 | headings-accent, primary buttons (white text ≈6.5:1) |
| brand-700 | `#245A1F` | ≈7.7:1 | links, small text |
| brand-100 | `#DCEAD5` | — | pill tags, hover fills |

### Warm action + accents
| Token | Hex | Use |
|---|---|---|
| sun-400 | `#E9B44C` (keep) | **Donate button fill** — with forest-900 `#0D2A1A` text ≈8:1; also giant stat numerals on the dark band (≈7:1 on forest-800) and highlighter marks behind eyebrows |
| sun-500 | `#D9A032` | donate hover |
| clay-600 | `#A8461F` | editorial emphasis, secondary CTA outline (≈5.5:1 on paper) |
| clay-700 | `#8A3A1B` | clay text on paper ≈7.3:1 |

**Rule of discipline (Beyond Blue/Mind pattern):** green does 95% of the work; marigold appears in exactly three places — the Donate button, the impact numerals, and eyebrow highlights. Clay appears only in crisis/urgency contexts. Program accent hues (`accents.ts`) survive but only as thin top-bars and tag tints on light cards.

---

## 3. Typography

**Keep Fraunces (display serif) — do not switch to a sans.** Justification: the references prove warmth comes from *soft letterforms + sentence case*, not from sans-serif per se. Fraunces with `SOFT 75` (already configured) is the serif equivalent of Quicksand's rounded terminals — human, storybook, distinctly "foundation," and it differentiates MHF from every reference while landing the same feel. Swapping to Montserrat/Work Sans would make the site more generic, not warmer. What must change is *how* it's used:

- **Headlines in sentence case, always.** No uppercase H1s, no tracked labels. ("Getting people out of depression" energy — plain declarative sentences.)
- **Body: Nunito Sans (keep, already loaded)** — it *is* the rounded humanist sans the references use (same family feeling as Raleway/Quicksand). Fix the stale README claim of Inter.
- **Weights:** Fraunces 500–600 max for headings (never 800+ black); Nunito Sans 400 body, 600 semibold for buttons — the NAMI/Beyond Blue "semibold not bold" rule.
- **Eyebrows:** sentence-case, Nunito Sans 600, brand-700, optionally on a `--tint-sun` highlighter mark (`box-decoration-break: clone; background: #FBF1DA; padding: 0 .35em`) — the Friendship Bench highlighter move, dialed down from electric yellow to warm marigold tint. The existing `.eyebrow` sentence-case rule in globals.css is already correct; enforce it by deleting the uppercase-tracked overrides in Pathway/Impact/Network.
- **Stat numerals:** Fraunces at the existing `clamp` display size, `font-variant-numeric: tabular-nums` — big warm serif numbers read "annual report," not "dashboard."

---

## 4. Shape & texture

- **Buttons: keep pills (`rounded-full`)** — validated by StrongMinds/NAMI. System: primary = brand-600 fill/white text; **donate = sun-400 fill/forest-900 text (the only gold element in the chrome)**; secondary = 2px brand-600 outline on paper; on-deep = white outline. Arrow-suffixed text links (`Support the mission →`) for tertiary CTAs — Friendship Bench pattern.
- **Cards:** white on tinted bands, `rounded-3xl` (keep), `1px var(--line)` border, soft warm shadow `0 2px 12px rgba(38,51,43,.06)`. Hover = tint-green fill + slightly deeper shadow (Beyond Blue card recipe). **No pointer-spotlight, no traveling beams.**
- **Photo masks: keep and expand `.mask-arch/.mask-blob/.mask-leaf`** — these are exactly StrongMinds' hand-painted blob masks and NAMI's circles. Portraits: circle crop + one offset pastel circle behind (tint-green large, sun-400 small dot) — the Beyond Blue "bubble" treatment, pure CSS.
- **Dividers:** keep `.rule`/`.underline-thread` hand-drawn squiggles (= StrongMinds' `circular-flourish.svg`). Add a 3px sun-400 short rule between editorial columns (StrongMinds' yellow divider rules). **No dot grids, no slanted SVG seams needed.**
- **Texture:** keep `.grain` on the dark band + footer only.
- **Radii scale:** pills for actions, 24–32px for cards, 12px for inputs/tags. Nothing sharp, nothing 0-radius.

---

## 5. Page anatomy

### Header (`Header.tsx`)
Cream `--paper` sticky header, 1px `--line` bottom border. Left: logo. Center: sentence-case nav links (brand-700, underline-thread on hover). Right, in order: **"Get help now"** pill — `--tint-clay` fill, clay-700 text (Mind's soft-pink crisis button, adapted warm) linking to `/get-help` — then **"Donate"** pill in sun-400/forest-900. Crisis before donate, both persistent (Mind + Beyond Blue). **Mobile menu: flip the full-screen overlay from `bg-deep` to `--paper`** with the same two pills pinned at the bottom.

### Crisis treatment
- Header pill (above) on every page.
- `CrisisNote`: strip the BorderBeam; restyle as `--tint-clay` card, 2px clay-600 left border or full border, static. It should read as a calm aside, not an attention-grabbing animated object — urgency ≠ animation (Mind proves soft works).
- Footer: repeat the 988 line + "elsewhere, contact local emergency services" as its own labeled block (NAMI's footer-as-help-access).
- Do **not** add unverified country hotlines (constraint).

### Homepage, section by section
1. **Hero (`Hero.tsx`)** — biggest single change. Delete aurora blobs, the animate-ping "launch badge," ShinyText, BorderBeam, and the glass quote overlay. New: `--paper` background, sentence-case eyebrow on a sun highlighter mark, Fraunces headline (existing copy), one short paragraph, **two CTAs**: "Donate" (sun pill) + arrow text-link for the second audience (Friendship Bench dual-CTA split). Photo (`hands-together.jpg`) right column in `.mask-arch` with the offset-circle bubble; the quote moves to a plain caption *below* the photo — small italic, clay-700, with attribution. Keep NumberTicker stat cards but restyle both as white cards on paper (kill the bg-deep one).
2. **Pathway (`Pathway.tsx`)** — flip from dark band to `--paper-sunken`. Steps become numbered white cards with Fraunces numerals in brand-100 circles; micro-labels go sentence-case. ProgramCards: remove MagicCard wrapper; keep accent top-bar + hover lift.
3. **Narrative bands** — already light; alternate `--paper` / `--tint-green` / `--paper-sunken` so color banding (Mind's `.bg-pale` rhythm) replaces dark/light whiplash.
4. **Impact (`Impact.tsx`)** — **this is the ONE permitted dark band.** StrangersCareSpotlight + the stat wall merge conceptually into a forest-800 "impact band": grain, white Fraunces heading, **giant sun-400 stat numerals** with small white captions (the Friendship Bench dark-impact-band exactly). Founder section stays light: circle portrait with bubble treatment, name + role plainly set. ClosingCta panel: flip from bg-deep to `--tint-sun` rounded panel, brand-600 primary button + sun donate button.
5. **Network (`Network.tsx`)** — flip to light. DottedMap stays (it's server-rendered and JS-free) but re-inked: brand-200 `#C7DDBC` dots on `--tint-green` band, brand-600 markers, **no glass panel, no white/[0.02]** — just the map sitting on the tint. Country pills become brand-100 tags. Stats move into the dark impact band above; if any remain here, they're plain Fraunces numerals in ink, no gap-px cell grid.
6. **PageHero (`PageHero.tsx`)** — change the DEFAULT to `tone='paper'`: cream band, sun-highlighted eyebrow, Fraunces title, breadcrumbs in brand-700. Delete DotPattern/GridPattern/ShinyText from it entirely. Interior pages must open light (every reference does).

### Footer (`Footer.tsx`)
Keep dark forest-800 + grain (validated: Mind/StrongMinds/Beyond Blue dark footers). Use `logo-mhf-dark.png` (currently unused). Add the trust plumbing row the references all have: registration/EIN line per entity when available, physical/contact addresses, the crisis block, social icons, and link columns. Sun-400 column headings (StrongMinds' marigold footer headings).

---

## 6. Imagery plan

Grade everything warm (slight +temp, lifted blacks); when darkening for text, use a warm gray multiply gradient (`#404040`, StrongMinds' trick), never black overlays. Every photo gets descriptive alt text naming role/context (Friendship Bench's authenticity signal). Until field photography lands (README open item), placeholder = current stock inside organic masks with a small honest caption style; never leave gray boxes.

| Slot | Recommended photo |
|---|---|
| Hero (`hands-together.jpg`) | Small group in conversation outdoors — two or three adults mid-laugh on a bench or under a tree, golden hour, community setting in Cameroon or Ghana; candid, eye-level, nobody posed at camera. Arch mask. |
| StrangersCareSpotlight (`africa-volunteering.jpg`) | Volunteer and participant one-on-one, seated, leaning in listening — hands and faces, warm daylight. On the dark band, mask-blob with thin sun-400 keyline. |
| Founder (`team-portrait.jpg`) | Proper founder portrait: outdoors or warm interior, soft light, genuine smile, circle crop + bubble treatment, name and role printed beside it (Clubhouse/Friendship Bench named-people rule). |
| About (`collaboration-hands.jpg`) | Team working session — real staff around a table with papers/flipchart, documentary angle, not stock-handshake. |
| Donate (`volunteers-donation.jpg`) | Outcome-of-giving image: a support-group circle or training session in progress — show what money buys, not money changing hands. |
| Get-involved (currently reuses donate image — split them) | Volunteers in motion: setting up a community event, matching t-shirts, mid-task, smiling at each other not the lens. |
| Partners (`team-office.jpg`) | Two organizations meeting — mixed group in discussion, whiteboard or documents visible, warm interior. |
| Program heroes (`programs.ts`) | my-mental-health: peer group talking in a circle, natural light. angelminds: caregiver + child/teen reading or talking (faces angled away if minors — never identifying beneficiaries, per constraint). strangers-care: volunteer listening to an elder outdoors. helpme2: keep the product PNG but frame it on a `--tint-green` panel inside a device-free rounded card, not a floating screenshot. bridgeminds: cross-org workshop, sticky notes, laughter. mindfru: person using phone on public transport or porch, relaxed — replace `phone-mockup-wide.jpg` when possible. |
| Country pages | One establishing photo per country: everyday community life (market, church steps, school yard) — place, not poverty; hope, not clinical need. |
| Cull | `phone-mockup.png`, `young-programmers.jpg`, default Next SVGs. |

---

## 7. Kill list

Remove or retheme — roughly in order of impact:

1. **`tone='deep'` as PageHero default** → default to paper (single biggest fix).
2. **Hero aurora blobs** (`.aurora`/`.aurora-slow` — already undefined CSS; delete the markup too).
3. **animate-ping status-dot badge + ShinyText** everywhere (Hero eyebrow, PageHero) — the "launch chip" is the single most startup-coded element. Delete `ShinyText.tsx` usage; eyebrow-on-highlighter replaces it.
4. **BorderBeam** — remove from Hero photo card AND CrisisNote; delete component usage entirely.
5. **MagicCard pointer-spotlight** on ProgramCard → plain card recipe (§4).
6. **DotPattern/GridPattern backdrops** in Hero, PageHero, Network — delete. (The components can stay in the tree for DottedMap's sake.)
7. **Glassmorphism**: `backdrop-blur` quote card, `white/[0.02]` panels, white-alpha borders → solid warm surfaces.
8. **Uppercase 0.14em-tracked micro-labels** in Pathway/Impact/Network → sentence-case eyebrows (globals.css already wants this).
9. **gap-px stat cell grids on bg-deep** (Network) → giant numerals on the one dark impact band.
10. **Dark homepage bands**: Pathway, Network, StrangersCare-as-separate-dark-band, ClosingCta, mobile menu overlay → light per §5. Budget: **one** dark band + footer.
11. **ScrollProgress.tsx** — unused, undefined CSS; delete the file.
12. **Dangling CSS refs** — after the above, `.aurora`, `.shiny-text`, `.scroll-progress` references are gone; nothing left undefined.

---

## 8. Keep list (do not break)

- **Motion policy:** scroll reveals stay CSS-only via `animation-timeline: view()` with fully-visible defaults (`Reveal.tsx`); no JS-gated visibility; crisis text never depends on animation.
- **NumberTicker server-renders the final value first** — keep; it's the one `motion` decoration that survives (count-up numerals are a reference-validated charity pattern — StrongMinds, Friendship Bench).
- **`prefers-reduced-motion` global clamp** in globals.css.
- **Semantic color roles only** (`paper/ink/brand/line/deep`), single `:root` block, **light-only** — no `dark:` variants.
- **Copy in typed content files** (`site.ts`, `programs.ts`, `countries.ts`) — restyle touches JSX/CSS only; zero copy edits.
- **Canada stays off** until the entity registers (`countries.ts:6-8`); also fix the four stale README references while in there.
- **Crisis numbers: verified US 988 only**; others route to local emergency services.
- **DottedMap/DotPattern remain zero-JS server components**; SMIL pulse on map markers is fine (retint, don't rebuild).
- **28 static routes / static export** — nothing here requires a server.
- **Keep as-is:** `.grain`, `.mask-arch/.mask-blob/.mask-leaf`, `.rule`/`.underline-thread`, Fraunces SOFT axis config, Nunito Sans, the single easing curve, brand-500 focus ring, mailto EnquiryForm, imagery licensing + beneficiary-safety rules.
- **Housekeeping while restyling:** update README (Inter→Nunito Sans, Canada paragraphs), delete unused assets, switch footer to `logo-mhf-dark.png`.

**One-line brief for the implementing developer:** cream paper everywhere; green does the talking; marigold only ever means "give" or "impact"; one dark forest band per page maximum; serif headlines in plain sentences; photos of real people in soft organic masks; nothing glows, beams, pulses, or tracks the pointer.