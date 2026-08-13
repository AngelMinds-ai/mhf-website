# Mental Help Foundation — Image-Led Homepage Blueprint

Grounded in the 5 reference studies and the existing build (`src/app/page.tsx`, `src/components/home/`, slots in `IMAGE-GUIDE.md`). All copy stays frozen; sections are reordered and wrapped in media only. One deliberate departure from the current build must be flagged: `IMAGE-GUIDE.md` says program cards are "colour-coded, no imagery by design" — the client brief overrides this; program cards become photo cards.

---

## 1. New section order

**Governing pattern (evidenced across all 5 references):** photos route to *people and stories*, flat type/icons route to *numbers and abstractions*, and imagery is withdrawn at the final conversion point. The page alternates full-bleed photo → flat band → photo (StrongMinds rhythm), is front-loaded with imagery (Mind: first viewport 85–90% image), and every photo card is a door to an interior route (Clubhouse "What's New" grid).

| # | Section | Fold | Rationale from references |
|---|---|---|---|
| 1 | **Hero** ("It's simple. Mental health is health.") | Above fold | Full-bleed photo, one message, one-two CTAs (Mind, StrongMinds). ~90% image at first paint = "emotion on first paint". |
| 2 | **Get Help strip** (crisis note copy relocated from ClosingCta area, duplicated is fine — it's a safety element) | Above fold on desktop, first scroll on mobile | Mind's image-free triage band directly under the hero: someone in crisis gets a fast door before any storytelling. Deliberately the *least* imaged section. |
| 3 | **MessageBand** (5 messages) | — | Flat typographic marquee = StrongMinds' "palate cleanser" after the emotional hero. Zero imagery, brand green on cream. |
| 4 | **NEW: Directory Grid A — "Two branches, six countries"** (wraps existing Network intro copy; Network map + 4 facts fold into this section's tail) | — | The org restructure (Mental Help America / Mental Help Africa, Cameroon flagship) becomes the homepage's primary photo directory — Friendship Bench's image-anchored global network + Clubhouse's uniform photo-tile routing. |
| 5 | **ProgramsGrid → Directory Grid B** (6 programs as photo cards) | — | Clubhouse card grammar: uniform image + heading + teaser + whole-card link. Frozen program blurbs become the teasers. |
| 6 | **StoryShift** (old/new story) | — | 50/50 split panel with one portrait photo (Mind promo-panel pattern). Emotional beat between the two directories. |
| 7 | **Pathway** (5 steps) | — | Icon-led, not photo-led (see §4). Mind uses illustrations for *actions*; StrongMinds keeps process navigation typographic. |
| 8 | **Directory Grid C — "Act" row**: Get Help / Get Involved / Donate cards (wraps Audiences intro; the 6 Audiences offers render as a sub-list inside/below) | — | Beyond Blue's intent-triage row: Get support / Support someone / Give back. This guarantees every major route has a photo-led card as the brief demands. |
| 9 | **Determinants** (6 determinants) | — | Icons + type only (StrongMinds stat-band register: evidence, not emotion). Links to `/strategic-plan`. |
| 10 | **StrangersCareSpotlight** (donate-focused, deep green band) | — | The page's video/hero-story slot (StrongMinds video facade pattern). Keeps existing blob mask. |
| 11 | **Founder statement** | — | Arch-mask portrait + pull-quote = Mind's testimonial pattern (only place a face is paired with first-person words). Existing `team-portrait.jpg` slot. |
| 12 | **Choices** (choose/refuse) | — | Pure typography, two-column. No media — words carry the manifesto (Friendship Bench mission block). |
| 13 | **Ambition 2032** | — | Full-bleed "second hero" proof band with stat overlay — StrongMinds' "2 Million People" pattern: fuse the future stat to an image of collective joy. |
| 14 | **ClosingCta + crisis note** | — | Imagery withdrawn at conversion (Clubhouse red colorbar, Friendship Bench Givebutter section). Flat marigold band, text + buttons only. |

**Moves/merges:** Network's map + 4 facts merge into §4 (map stays the generated SVG, demoted to a supporting graphic below the country cards). Audiences merges into §8 as the text layer under the three Act cards. Nothing is deleted; no copy is rewritten.

---

## 2. Per-section media spec

Conventions: all images via `next/image`; masks are CSS `clip-path`/`border-radius` per the existing arch/blob system; "overlay" = text sits on the photo.

| Slot slug | Section | Subject (per IMAGE-GUIDE dignity rules) | Desktop ratio & mask | Text overlay | Mobile behavior |
|---|---|---|---|---|---|
| `hero` | 1 Hero | Two people mid-conversation on a bench/step, golden hour, community setting; subjects in LEFT half, visually quiet right half | Full-bleed 21:9 (~2.3:1), no mask; giant arch-shaped cream cutout panel on the right carrying the H1 (arch = the brand mask doing the "text hood" job, Mind-style) | Yes — but inside the solid cream arch panel, never raw on photo | **Dedicated portrait crop** (4:5, ~1200×1500) via `<picture>`/art-directed `next/image`; text panel becomes a full-width cream block below the photo, photo gets `priority` |
| `get-help` (strip) | 2 Get Help strip | No photo. Squiggle motif + one spot illustration (person on phone), green line-art | Full-width flat band, cream on green | n/a | Identical; single column; tap targets ≥48px |
| `branch-america` | 4 Grid A | US community scene: peer-support circle or two people talking on a porch, US-recognisable, warm | 16:9 card image, **arch mask** (rounded top), image top / text below | No | Cards stack 1-col; image 16:9 preserved |
| `branch-africa` | 4 Grid A | Cameroon community gathering, joyful group energy (flagship), outdoor daylight | 16:9, arch mask, mirrored arch direction from America card | No | Stacks below America card |
| `country-cameroon` | 4 Grid A (flagship, double-width) | Program delivery in Cameroon — training circle or support handover, eye contact | 16:9 spanning 2 grid columns, **blob mask** | Small "Flagship" marigold pill on image corner (badge, not copy) | First card in a horizontal snap carousel, 4:3 |
| `country-us` | 4 Grid A | Recognisable US setting, one-on-one conversation | 4:3, arch mask | No | Carousel card, 4:3 |
| `country-ghana` / `country-kenya` / `country-nigeria` / `country-south-africa` | 4 Grid A | One authentic per-country community photo each (setting must match claim); until real photography exists, ship these four as flat green cards with country name + squiggle — **never a wrong-country stock photo** | 4:3, alternating arch/blob masks | No | Carousel cards, 4:3 |
| `program-my-mental-health` | 5 Grid B | Group watching/recording community education content on a phone | 4:3, arch mask, program accent color as 4px top rule under image | No | 2-col grid, images crop to 1:1 |
| `program-angelminds` | 5 Grid B | One-on-one supportive conversation, two chairs, tea | 4:3, blob mask | No | 1:1 |
| `program-strangers-care` | 5 Grid B | Verified relief delivery, clipboard visible, dignity intact | 4:3, arch mask | No | 1:1 |
| `program-helpme2` | 5 Grid B | Recovery support group mid-session, hopeful body language (retire the logo-mark card) | 4:3, blob mask | No | 1:1 |
| `program-bridgeminds` | 5 Grid B | Two orgs' staff co-signing/shaking hands, lanyards visible | 4:3, arch mask | No | 1:1 |
| `program-mindfru` | 5 Grid B | Counsellor using the app *with* a person present | 4:3, blob mask | No | 1:1 |
| — (StoryShift) | 6 | Single direct-gaze portrait, calm, "new story" side | 3:4 portrait, tall arch mask beside the two text columns | No | Portrait above text, max-height 60vh |
| `get-help` (card) | 8 Grid C | **Illustration, not photo** — green line spot-illustration of a person talking on a phone (Beyond Blue rule: vulnerable pathways get anonymous illustration, no real face to compare yourself to) | 1:1 illustration in a cream card | No | 3 cards stack 1-col |
| `get-involved` | 8 Grid C | AngelMinds training circle — volunteers, facilitator, flip chart (existing slot) | 4:3, arch mask | No | Stacks |
| `donate` | 8 Grid C | Outcome photo — family/student *after* stabilisation, at school/market (existing donate-page slot subject) | 4:3, blob mask, marigold card background, marigold button | No | Stacks; donate card renders **first** on mobile |
| — (Spotlight) | 10 | Existing `africa-volunteering.jpg` slot: dignified handover, Cameroon | Blob mask on deep green band (as built) + optional video facade (§5) | No — text beside, Clubhouse adjacent-panel pattern | Blob image above text, 4:3 |
| — (Founder) | 11 | Founder portrait, eye level, warm background (existing slot) | 3:4, arch mask, blush band (as built) | No | Portrait above quote |
| — (Ambition 2032) | 13 | Collective joy: group walking/laughing toward camera, wide shot, sky | Full-bleed 2.4:1, no mask; dark gradient scrim bottom-up | Yes — white Fraunces stat headline on the quiet upper/sky region, StrongMinds second-hero style | Dedicated 4:5 portrait crop; text overlay persists (scrim guarantees contrast) |
| — (ClosingCta) | 14 | None — flat marigold band | — | n/a | Identical |

---

## 3. Directory grid design

Shared card grammar (Clubhouse/Beyond Blue): whole card is one `<Link>`; image (masked) → Fraunces heading → one-line Nunito teaser (frozen copy) → marigold "→" affordance. Hover: image scales 1.03 inside the mask, squiggle underline animates under the heading. Every image `alt` describes the human scene, not the destination.

**Grid A — Where we work** (routes: `/where-we-work/america`, `/where-we-work/africa`, `/where-we-work/[country]`)
- Desktop: row 1 = two 16:9 branch cards, 2-col, gap 2rem. Row 2 = 4-col grid where `country-cameroon` spans 2 cols (flagship weight), the other 5 fill 1 col each across two rows; map SVG + 4 Network facts as a quiet strip beneath.
- Mobile: branch cards stack; countries become a horizontal **scroll-snap carousel** (`snap-x snap-mandatory`, cards `w-[78vw]`, Cameroon first) — avoids a 7-image vertical wall.

**Grid B — Programs** (routes: `/programs#slug` or `/programs/[slug]`)
- Desktop: 3×2, equal 4:3 images, alternating arch/blob masks checkerboard-style so the grid doesn't read as templated.
- Mobile: 2×3 with 1:1 crops (Beyond Blue aspect-ratio-utility approach) — six programs visible in ~2.5 viewports instead of 6.

**Grid C — Act** (routes: `/get-help`, `/get-involved`, `/donate`)
- Desktop: 3-up. Left = illustrated get-help card; middle = get-involved photo card; right = donate card on marigold. Audiences' 6 frozen offers render as a compact 2×3 text-link list directly below (Mind's "I want…" list pattern — second, sentence-level routing device).
- Mobile: stacked, donate first, get-help second (fastest thumb reach), get-involved third; Audiences list collapses to single column.

---

## 4. Icon system

Rule from references: **photo = people/proof, illustration = actions, icon = numbers/abstractions.**

- **Where icons beat photos:** Pathway's 5 steps (process, no honest photo exists per step), Determinants' 6 factors (abstract concepts — housing, income, etc.), Network's 4 facts, and the get-help strip. Do **not** icon the programs or countries — those must be photos per the brief.
- **Style:** single-weight 2px stroke line icons in brand green `#2E6B27` on cream, drawn with the same slightly hand-wavered line quality as the existing squiggle motif (take Lucide as the base grid, redraw the ~15 needed icons with a 1–2% node jitter so they feel of-the-brand, export as inline SVG with `currentColor`). Marigold `#E9B44C` used only as a small filled accent shape behind the active/hovered icon — mirrors Mind's single-colour illustration discipline.
- **Determinants** render as icon + label tiles (2×3 desktop, 2-col mobile), StrongMinds stat-band register: flat cream band, no photos, so the section reads as evidence.

---

## 5. Video slots

Notable: two of five references (Beyond Blue, Mind) have **zero homepage video** — calm-by-design for mental-health audiences. So: no autoplay hero video.

1. **StrangersCareSpotlight (primary slot):** 60–90s program explainer using the **facade pattern** (StrongMinds/Friendship Bench): the blob-masked photo doubles as poster (direct-gaze subject), green play-button SVG overlay, real player (YouTube-nocookie iframe or self-hosted `<video>`) injected only on click. Zero cost when unclicked; poster is the graceful fallback and the permanent state until real footage exists.
2. **Hero (optional, phase 2):** a 6–8s muted ambient loop (slow pan of the bench conversation), `<video autoplay muted loop playsinline poster={hero.jpg}>`, ≤1.5MB, desktop only, disabled under `prefers-reduced-motion` and below 768px where the portrait JPG always serves. The poster IS the hero image, so fallback is invisible to users.

No other video slots — motion elsewhere comes from the marquee band and gentle scroll-reveals.

---

## 6. Mobile parity rules (375px)

1. **Art-direct, don't crop-hope:** `hero` and Ambition 2032 ship dedicated 4:5 portrait crops via `<picture>`/two `next/image`s toggled at `md:` (StrongMinds and Beyond Blue both hand-built portrait heroes — the one asset they each invested in). All other slots survive via `object-cover` + `aspect-ratio` boxes.
2. **Priority budget:** exactly one `priority` image (`hero`); everything else `loading="lazy"` with blur placeholders (`placeholder="blur"`). Correct `sizes` on every image (`(max-width:768px) 100vw` for full-bleeds, `50vw`/`33vw` for grid cards) so 375px devices never download desktop widths.
3. **Weight caps:** hero portrait ≤180KB, card images ≤90KB at served size, page total image transfer at 375px ≤1.2MB first load. AVIF/WebP via `next/image` defaults.
4. **Never overlay raw text on photos on mobile** except Ambition 2032 (which has a guaranteed scrim). Hero text drops below the image into a cream block — the Mind "text hood" guarantee at any viewport.
5. **Stack order is editorial, not DOM-accidental:** image above its text in every split section; donate card first in Grid C; Cameroon first in the country carousel.
6. **Carousels over walls:** any grid >4 images (countries) becomes scroll-snap horizontal on mobile; grids of ≤6 (programs) go 2-col with 1:1 crops.
7. **Masks are cheap everywhere:** arch/blob via `clip-path`/`border-radius` on the image container, never pre-masked PNGs — one asset serves both breakpoints.
8. **Reduced motion:** marquee, hover-zooms, ambient video, and scroll-reveals all gate on `prefers-reduced-motion: reduce`; static state must be fully composed (no content that only appears on animation).
9. **Crisis access parity:** the get-help strip and closing crisis note remain flat text bands at all widths — nothing image-heavy may ever delay or obscure them (LCP of the strip is type, not media).

**Asset checklist (new photography needed beyond existing slots):** `branch-america`, `country-us`, `country-ghana`, `country-kenya`, `country-nigeria`, `country-south-africa`, `program-helpme2` (photo replacing logo mark), Ambition 2032 wide + portrait, hero portrait crop. Everything else maps to files already listed in `/Users/macbook/projects/arcads-claude-code/mentalhelp/IMAGE-GUIDE.md` (`public/img/`). Homepage composition to modify: `/Users/macbook/projects/arcads-claude-code/mentalhelp/src/app/page.tsx`; components live in `/Users/macbook/projects/arcads-claude-code/mentalhelp/src/components/home/`.