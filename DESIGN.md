# DESIGN.md: Talent2Empower

The design system for talent2empower.nl. It refines the original "Vibrant Kinetic" Stitch
export into a calm, human, expert look for worried parents, busy teachers and volunteer club
boards. Tokens live in `src/styles/theme.css`; components in `src/components/`. When this file
and the code disagree, fix one of them in the same PR.

Sources: `docs/PLAN.md` (design direction), `docs/audit-2026-09-24.md` (design findings), and
three references from `awesome-design-md`, adapted rather than copied: **Airbnb** (photography
carries the weight, one action colour, one shadow tier, the host card), **Intercom** (calm
editorial canvas, sentence-case eyebrows, FAQ rows, tight display tracking) and **Starbucks**
(brand colour assigned by role: heading, CTA, deep band, wash).

## 1. Design read

Redesign that preserves the brand, for a Dutch trust service around children, with a calm,
human, expert language. Dials: variance 4, motion 4, density 4. Trust and accessibility beat
novelty: quiet constraints win over aesthetics.

What the design must do, in order:

1. Let the StoryBrand message lead: hero with problem, guide, plan, one direct CTA, one
   transitional CTA, success, stakes, FAQ. Design never removes one of these.
2. Make the one next step obvious: one orange button per viewport, always the direct CTA.
3. Feel like people, not a platform: real photos (interim stock without children until then),
   plain Dutch, generous space.

## 2. Colour

One brand colour in roles, one action colour, one neutral family tinted towards teal. No neon,
no violet, no lavender, no dark mode. Contrast values are against white unless noted.
The table shows the default (turncoaching) theme; watersport and fotografie swap the `primary`
family for their own accent (section 12), while header and footer keep the brand teal.

| Role             | Token                           | Hex       | Contrast              | Use                                                                       |
| ---------------- | ------------------------------- | --------- | --------------------- | ------------------------------------------------------------------------- |
| Brand            | `primary`                       | `#006b5b` | 6.45:1                | Headings where colour helps, links, icons, step numbers, secondary button |
| Brand, deep      | `primary-strong`                | `#005144` | 9.3:1                 | The one dark band per page, footer, hover of teal                         |
| Wash             | `primary-wash` / `surface-tint` | `#e8f3f0` | teal text 5.6:1       | Hero and tinted sections, CTA panel                                       |
| Wash, strong     | `primary-wash-strong`           | `#d4eae4` | teal text 5.1:1       | Icon tiles, avatar placeholder                                            |
| Teal on dark     | `primary-on-dark`               | `#b8e4da` | 6.7:1 on deep         | Links and eyebrows on the deep band                                       |
| Action           | `action`                        | `#a33800` | white text 6.7:1      | **Only** the direct CTA button                                            |
| Action hover     | `action-hover`                  | `#8a2f00` | white text 8.4:1      | Hover/active of the direct CTA                                            |
| Ink              | `ink`                           | `#13211d` | 16.6:1                | Headings on light, strong text                                            |
| Ink soft         | `ink-soft`                      | `#2e3d39` | 11.4:1                | Running text                                                              |
| Ink muted        | `ink-muted`                     | `#56655f` | 6.1:1                 | Meta, helper text, placeholders                                           |
| On dark, soft    | `on-dark-soft`                  | `#c7d9d6` | 6.3:1 on deep         | Secondary text on the deep band                                           |
| Canvas / surface | `canvas`, `surface`             | `#ffffff` |                       | Page and cards                                                            |
| Surface soft     | `surface-soft`                  | `#f5f8f7` |                       | Alternating band                                                          |
| Line             | `line`                          | `#d3dfdb` | 1.4:1                 | Card hairline (decorative only)                                           |
| Line soft        | `line-soft`                     | `#e4ecea` |                       | FAQ and footer dividers                                                   |
| Line strong      | `line-strong`                   | `#74857f` | 3.9:1 (3.4:1 on wash) | Input borders                                                             |
| Error            | `error`                         | `#ba1a1a` | 6.5:1                 | Validation messages and borders                                           |

Rules:

- **Orange is for the direct CTA only.** Never for headings, icons, badges or backgrounds. At
  most one orange button per viewport.
- **Never put the orange button on the deep band** (1.4:1 against `#005144`). The closing CTA
  sits in a wash panel; on the deep band use the white `on-dark` button.
- **At most one deep band per page** (plus the footer). No navy, no random dark sections.
- Page rhythm by colour block: wash hero, white body, at most one deep band, wash CTA panel,
  deep footer.
- No gradients except the photo scrim behind hero text on a full-bleed photo.

## 3. Typography

Two families, both self-hosted variable fonts (`@fontsource-variable`): **Epilogue** for
display and headings (`font-display`), **Plus Jakarta Sans** for everything else
(`font-sans`). No monospace, no all-caps labels, no Title Case: Dutch sentence case everywhere
(headings, buttons, nav).

| Token          | Size (390 → 1280px) | Line height | Weight | Tracking | Use                           |
| -------------- | ------------------- | ----------- | ------ | -------- | ----------------------------- |
| `text-display` | 36 → 56px           | 1.12        | 700    | -0.02em  | The page H1, one per page     |
| `text-h2`      | 28 → 40px           | 1.2         | 700    | -0.015em | Section headings              |
| `text-h3`      | 20 → 24px           | 1.3         | 600    | -0.01em  | Card, step and guide headings |
| `text-h4`      | 18px                | 1.55        | 600    | 0        | FAQ questions, small headings |
| `text-body-lg` | 18 → 20px           | 1.6         | 400    | 0        | Hero lead, section intros     |
| `text-body`    | 16 → 17px           | 1.65        | 400    | 0        | Running text                  |
| `text-small`   | 14px                | 1.55        | 400    | 0        | Meta, legal line              |
| `text-label`   | 14px                | 1.4         | 600    | +0.01em  | Eyebrows, form labels         |

Rules:

- H1 max two lines on desktop; hero lead about 20 words.
- Paragraphs max 65 characters wide (`max-w-[65ch]`); intros max 52ch.
- Headings get `text-wrap: balance`, `hyphens: auto` and `overflow-wrap: break-word` globally
  (long Dutch compounds).
- **Eyebrows**: `Eyebrow` component, sentence case, teal, at most one per three sections.
  Most sections need none.
- Emphasis inside a headline: italic or bold of the same family, never a second typeface.
- The Dutch gedachtestreepje " – " is allowed (house rule, overrides the taste skill's dash ban).

## 4. Spacing and layout

8px base. Scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96.

| Token                              | Value                                        | Use                                                        |
| ---------------------------------- | -------------------------------------------- | ---------------------------------------------------------- |
| `container-max`                    | 1280px                                       | Content width                                              |
| `reading`                          | 768px                                        | Text-led sections (`Section width="narrow"`), legal pages  |
| `margin-mobile` / `margin-desktop` | 16px / 40px                                  | Side gutters                                               |
| `gutter`                           | 24px                                         | Grid gap                                                   |
| `header`                           | 72px                                         | Fixed header height, `scroll-padding-top`, `<main>` offset |
| Section padding                    | 64px mobile, 96px desktop (`py-16 md:py-24`) | Every `Section`                                            |
| Heading → body                     | 16px                                         |                                                            |
| Body → CTA                         | 32px                                         |                                                            |
| Section intro → content            | 48px                                         |                                                            |

Layout rules:

- At least four different layout families per page (split hero, plan steps, text + photo,
  FAQ rows, CTA panel, guide card). The same family at most once per page, zigzag
  (text/photo alternating) at most twice in a row.
- No three identical cards in a row as the default feature layout; prefer a 2-column split,
  an asymmetric 7/5 grid, or a list.
- Every multi-column layout collapses to one column below 768px, with the text first.
- Heroes use `min-h` in `svh` if they need height at all, never fixed `vh` heights.

## 5. Shape and depth

- **Radius:** 8px for buttons and inputs (`rounded-lg`), 16px for cards and images
  (`rounded-2xl`), 24px for large panels and hero photos (`rounded-3xl`), full round only for
  avatars and step numbers.
- **Shadow:** one tier, `shadow-soft` (`0 1px 2px rgba(0,81,68,.06), 0 8px 24px
rgba(0,81,68,.08)`), for the guide card, raised cards and the mobile menu. Everything else
  is flat, separated by a 1px `line` hairline or by space.
- No blur blobs, grid-line decorations, progress bars as decoration or glassmorphism.

## 6. Motion

Dial 4: calm movement that guides the eye (owner request, December 2026).

- **Home film** (`HomeHero`, source `motion/`): 15 s, silent, one per site. Starts after page load,
  rests out of view, has a pause button. The still is its first frame: Tifène, so no offering leads.
- **Scroll reveal** (`src/scripts/reveal.ts`): headings, cards and steps below the fold rise 20px,
  once. Nothing already on screen moves, and without JavaScript nothing is hidden.
- **Hero settle:** the full-bleed photo eases from 106% to 100%, once.

- Transitions of 150–200ms, `ease-out`, on `color`, `background-color`, `border-color`,
  `box-shadow` and `transform` only, on hover, active and focus-visible. Never
  `transition-all`.
- Press feedback: `translate-y-px` on buttons.
- No parallax, no bouncing cues, no hover lifts on cards.
- Everything is disabled under `prefers-reduced-motion: reduce` (global rule in
  `global.css`); smooth scrolling only under `no-preference`.

## 7. Focus and accessibility

- Global focus ring: 2px `primary` outline, 2px offset, with a 2px white gap
  (`global.css`). Inputs: border goes from 1px `line-strong` to 2px `primary`, no glow.
- Touch targets at least 44px; buttons 48px high.
- Every image has a truthful Dutch `alt`, or `alt=""` when decorative (hero backgrounds).
  Interim stock photos never pretend to show the team, clients or children.
- Icons (`Icon` component) are `aria-hidden`; the link or button carries the name.
- axe (WCAG 2.1 AA + best practice) must report 0 violations on every page, at 390 and
  1440px.

### Learned in the design review (D-06)

- The desktop nav needs about 850px: it shows from `lg` (1024px); below that the menu button
  opens the panel. The button sits before the nav in the DOM so Tab goes into the open menu.
- Every tap target is at least 44px high, text links included (`Button variant="link"`,
  footer links, breadcrumbs, the wordmark).
- A checkbox and its text form one `<label>`; links inside a form label open in a new tab
  and say so, so a half-filled form is never lost.
- Forms show a pending state on submit, keep what was typed after a server-side rejection
  (session storage) and move focus to the status message.
- Headings never hyphenate automatically; long-form text (legal pages, articles) does, and the
  body breaks words that are longer than the line.
- Ordered lists without markers get `role="list"` (Safari drops the list semantics).

## 8. Imagery

- Real photography first: begeleiders, real sessions, real classrooms and clubs, with consent
  (D-05). Until then: licensed stock without children, logos or text (`src/assets/LICENSES.md`).
- Self-hosted through `astro:assets` (`<Image>`, `<Picture>` or `Img`): AVIF/WebP, `srcset`,
  width/height; hero images eager with `fetchpriority="high"`, everything else lazy.
- Portfolio photos (turnfotografie) come from the photo pipeline (`npm run photos`): 640 to
  2400px in AVIF and WebP with a watermark, alt text from `src/data/fotografie-alt.json`.
  A photo in which a minor is recognisable is published only with written consent of a
  parent, and never in a hero or on the home page.
- No AI-generated people, no baked-in text, no third-party logos, no hover-only colour effects.
- Photos get `rounded-2xl` or `rounded-3xl`; no overlaid pills, badges or captions.

## 9. Components

All in `src/components/`. Pages compose these; they do not restyle them.

| Component   | What it is                                                  | Key rules                                                                                                                                                                                                                                         |
| ----------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`    | `<a>` with `href`, else `<button>`                          | Variants `primary` (orange, direct CTA only), `secondary` (2px teal outline), `on-dark` (white fill on the deep band), `link` (underlined text + arrow). 48px min height, 12×24 padding, 8px radius, 16–17px/600.                                 |
| `Section`   | `<section>` + container + rhythm                            | Tones `canvas`, `white`, `tint`, `dark` (max one per page); `width="narrow"` for text; `compact` for a band under the hero.                                                                                                                       |
| `PageHero`  | Hero in three variants (section 12)                         | `split` (text 7/12, photo 5/12), `fullbleed` (photo behind, scrim in the theme colour, white text) or `gallery` (text 5/12, mosaic of up to three photos). Max four text elements: optional eyebrow, H1, lead, CTAs (one direct + one secondary). |
| `Eyebrow`   | Sentence-case label                                         | Teal (`primary-on-dark` on dark); at most one per three sections.                                                                                                                                                                                 |
| `Card`      | Rounded 16px box                                            | Tones `white` (hairline), `tint`, `teal`; `raised` adds `shadow-soft`. Use only when the box groups something to compare or click.                                                                                                                |
| `Steps`     | Ordered plan, 3 or 4 steps                                  | Meaningful labels ("Kennismaken", "Plan op maat", "Begeleiding"), never "Stap 01"; numbers in 40px circles.                                                                                                                                       |
| `Faq`       | `details`/`summary` rows                                    | Question 18/600 ink, teal chevron, 1px `line` rules; emits FAQPage JSON-LD for answered items only (no `[AANVULLEN]` in structured data).                                                                                                         |
| `GuideCard` | The guide as a person                                       | Portrait (round, 112px), name, role, background, direct CTA; neutral avatar placeholder until O-06.                                                                                                                                               |
| `CtaPanel`  | Closing CTA                                                 | Wash panel, 24px radius; direct CTA (orange) plus optional transitional CTA (secondary).                                                                                                                                                          |
| `Icon`      | Inline SVG, Material Symbols outlined                       | Build-time only, `aria-hidden`, sized by `text-*` (default 24px).                                                                                                                                                                                 |
| `Img`       | One image tag for imported and public images                | Imported: `<Picture>` with AVIF + WebP. Public (photo pipeline): `<img>` with the pipeline's AVIF/WebP srcsets. `class` styles the `<picture>` (the grid item), `imgClass` the image.                                                             |
| `PhotoGrid` | Portfolio grid with lightbox                                | Links to the full photo (works without JS); with JS a native `<dialog>` with previous/next, arrow keys and Escape; focus returns to the photo. No autoplay carousels.                                                                             |
| Form fields | `.form-field`, `.form-label`, `.form-error` in `global.css` | Label above, error below, 56px high, 1px `line-strong` border, 2px teal on focus, errors in `error` with `aria-invalid`.                                                                                                                          |
| `Header`    | Fixed, 72px, brand colours                                  | Wordmark, one menu item per offering from `src/data/offerings.ts` (Begeleiding opens a submenu with its audiences), Over ons, Contact button; disclosure menu below `lg`. Escape closes the submenu first, then the menu.                         |
| `Footer`    | Deep brand teal                                             | Brand and e-mail, Begeleiding with its audiences, the other offerings, Talent2Empower (over ons, kennisbank, contact); legal links; no social icons until real profiles exist.                                                                    |

## 10. Do and don't

Do:

- One direct CTA label per audience, the same everywhere on the page and site
  ("Plan een kennismakingsgesprek", "Plan een adviesgesprek voor uw school", "Plan een gesprek
  over uw trainers").
- Use space and hairlines before reaching for a card.
- Write `[AANVULLEN: ...]` where a fact is missing, and let it show.

Don't:

- Mono or uppercase labels, Title Case, neon mint, violet, navy bands, `transition-all`,
  hover lifts, blur blobs, scroll reveal, fake stats, testimonials without consent, stock
  photos of children, logos of organisations that are not clients.

## 11. Token hygiene

The Stitch/Material token names (`surface-container-low`, `on-surface-variant`,
`primary-fixed`, `headline-md`, …) and the old helper classes (`bento-card`, `card-hover`,
`hero-gradient`) were removed in D-03. Only the names in sections 2–4 exist; a class that
refers to anything else does nothing, so check the build when you copy markup from an old
branch.

## 12. Offerings and themes

Talent2Empower is the umbrella for three offerings: turncoaching (for the
selection groups of clubs), watersport (windsurf- en wingfoillessen) and turnfotografie. One site, one design system; each offering gets its own
accent colour and hero variant, nothing else.

**What stays the same everywhere:** type, spacing, radii, components, neutrals, the orange
action colour, and the brand colours of the header and footer (`brand`, `brand-strong`,
`brand-on-dark`, `brand-wash`). They make it one site.

**What changes per offering:** only the `primary` family (`primary`, `primary-strong`,
`primary-wash`, `primary-wash-strong`, `primary-on-dark`, `surface-tint`), set by
`[data-theme]` in `src/styles/theme.css`. Pages set it on `<html>` through the `theme` prop of
`BaseLayout`; the hub cards on the home page set it on the card.

| Theme                    | Offering           | `primary`          | Contrast               | `primary-strong`         | Hero variant | Why                                                             |
| ------------------------ | ------------------ | ------------------ | ---------------------- | ------------------------ | ------------ | --------------------------------------------------------------- |
| `turncoaching` (default) | Turncoaching, home | `#006b5b` teal     | 6.45:1, 5.6:1 on wash  | `#005144`                | `fullbleed`  | The hall sets the scene; the text stays with the group.         |
| `watersport`             | Watersport         | `#0b5c86` sea blue | 7.3:1, 6.3:1 on wash   | `#073f5e` (white 11.2:1) | `fullbleed`  | Movement and outdoors; the photo is the message.                |
| `fotografie`             | Turnfotografie     | `#32373d` graphite | 12.0:1, 10.5:1 on wash | `#1b1f23` (white 16.6:1) | `gallery`    | Neutral, so the photos carry the colour; the work is the proof. |

Rules:

- **The home page is neutral.** Visitors also arrive from cofun.nl and dynamic-iq.nl, so it opens on
  the person and shows the offerings as equal cards, chosen by interest.
- **One theme per page.** Mixed accents only on the home hub, one per card.
- **The offering data is the single source.** `src/data/offerings.ts` feeds the menu, footer,
  home hub, contact subjects and each page's direct CTA; `src/data/offering-images.ts` holds
  the representative photo per offering.
- **One direct CTA per offering:** "Vraag coaching aan"
  (turncoaching), "Vraag een les aan" (watersport), "Plan een fotoshoot" (fotografie). Each links
  to `/contact/`.
- **Hero photos show no recognisable children.** A full-bleed hero needs a sharp photo of at
  least 1920px wide with room for the text on the left; the scrim keeps the text readable.
- **No second style per offering.** The dark "Vibrant Kinetic" pages on the live branch
  (glass panels, neon, uppercase labels, reveal on scroll) were rebuilt on this system in
  H-02 to H-04.

Adding an offering: add it to `offerings.ts`, add a `[data-theme]` block in `theme.css`
(check `primary` on white and on wash for at least 4.5:1, and white on `primary-strong`), add
its photo to `offering-images.ts`, add the subject to the contact form and to `AUDIENCES` in
`public/contact.php`, and pick a hero variant from the table above.
