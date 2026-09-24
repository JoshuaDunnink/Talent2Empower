# Upgrade plan: talent2empower.nl

Phase 2 of the website-regisseur workflow. Based on [`audit-2026-09-24.md`](audit-2026-09-24.md),
which grades every page on messaging (StoryBrand, copy checklist, weak language, Cialdini,
Challenger, Question First), design and technology. The work itself is in
[`BACKLOG.md`](BACKLOG.md).

Anything marked `[AANVULLEN: ...]` is a fact only Talent2Empower can supply. Never guess it;
leave the placeholder in place until the owner fills it in.

## Goal

Turn the site from a prototype into a working sales page for three audiences, in this order:

1. **Make it work.** Form, buttons, mobile menu, legal pages, real contact details.
2. **Make it honest.** No unverified numbers, testimonials, badges or borrowed logos.
3. **Make it clear.** One StoryBrand story with a hero, problem, guide, plan, CTA, success and
   stakes for each audience, answering the questions buyers ask.
4. **Make it calm.** Refine Vibrant Kinetic towards a quiet, human, expert look.
5. **Make it findable.** Technical SEO first, then a knowledge base built on the Big 5.

## Mandate

The local Claude session works on branches and opens pull requests. Nothing is deployed to
Strato without the owner's explicit approval per release. `make deploy` is never run by Claude.

## BrandScript (draft, to be confirmed by the owner)

Backbone for all three audiences: **"Elk kind verdient het om begrepen en gezien te worden."**

One-liner (draft): *Hoogbegaafde en sensitieve kinderen lopen vast als niemand ziet wat ze nodig
hebben. Talent2Empower helpt ouders, scholen en sportverenigingen om dat wél te zien, zodat het
kind weer met plezier leert, speelt en presteert.*

| Part | Ouders | Scholen | Sportverenigingen |
| --- | --- | --- | --- |
| Hero (character) and wish | Ouder van een hoogbegaafd of sensitief kind; wil rust thuis en een kind dat weer met plezier leert | Leerkracht, IB'er of schoolleider; wil hoogbegaafde leerlingen laten groeien zonder de klas te verliezen | Bestuur of technisch kader; wil talentvolle en sensitieve kinderen behouden en laten groeien `[AANVULLEN: klopt deze doelgroep?]` |
| External problem | Onderpresteren, terugtrekken, conflicten thuis | Leerlingen worden beziggehouden in plaats van uitgedaagd | Talentvolle kinderen haken af `[AANVULLEN: welk probleem ziet T2E bij clubs?]` |
| Internal problem | Machteloosheid: "ik weet niet hoe ik mijn kind help" | Handelingsverlegenheid: "ik weet niet wat werkt in een volle klas" | "We verliezen kinderen en weten niet waarom" |
| Philosophical problem | Elk kind verdient het om begrepen en gezien te worden | Idem | Idem |
| Guide: empathy | "U ziet dat uw kind meer in zich heeft, maar niet hoe u het naar boven haalt" | "Een volle klas en één leerling die vastloopt: dat kent elke leerkracht" | `[AANVULLEN]` |
| Guide: authority | Begeleiders met naam, opleiding en foto `[AANVULLEN]`; alleen geverifieerde cijfers | Wetenschappelijke basis van CoFun, met bron `[AANVULLEN]` | Ervaring van de coaches `[AANVULLEN]` |
| Plan | 1. Plan een kennismakingsgesprek 2. Samen ontdekken we wat uw kind nodig heeft 3. Uw kind start met coaching of een peergroep `[AANVULLEN: klopt dit?]` | 1. Adviesgesprek 2. Analyse van de huidige aanpak 3. CoFun en professionalisering 4. Borging `[AANVULLEN]` | Fase 1 analyse en plan, fase 2 implementatie, fase 3 zelfstandige groei (bestaand) |
| Direct CTA | Plan een kennismakingsgesprek | Plan een adviesgesprek voor uw school | Plan een gesprek over uw trainers |
| Transitional CTA | Checklist "Signalen dat uw hoogbegaafde kind vastloopt" `[AANVULLEN: inhoud]` | Stappenplan "Hoogbegaafde leerlingen signaleren in uw klas" `[AANVULLEN]` | `[AANVULLEN: leadmagneet]` |
| Success | Rust thuis; kind gaat weer met plezier naar school | Leerlingen groeien, team weet wat werkt | Kinderen blijven en groeien bij de club |
| Failure (stakes) | Hoe langer een kind zich niet begrepen voelt, hoe verder het zich terugtrekt `[AANVULLEN: laten toetsen]` | Onderpresteren wordt een patroon; uitval | Talent vertrekt naar een andere club |
| Identity transformation | Van machteloze ouder naar ouder die zijn kind begrijpt | Van handelingsverlegen team naar team dat weet wat werkt | Van club waar talent afhaakt naar club waar talent blijft |

## Tone of voice

- Formal **u/uw**, consistently (no "jouw"), unless the owner chooses "je".
- Dutch spelling and punctuation: sentence case in headings and buttons ("Plan een
  kennismakingsgesprek", not "Plan Een Kennismakingsgesprek"), closed compounds
  ("partnerscholen"), the dash " – " is allowed.
- Reader first: more "u/uw kind/uw klas" than "wij/onze". Outcomes instead of superlatives.
- No English in copy: "Mental Peace", "tools", "Audit", "Expert STATUS" go.
- Jargon only with an explanation in the same sentence (executieve functies, peergroep,
  CoFun).

## Page plan

| Page | Change | Template (skill) | Primary CTA | Transitional CTA |
| --- | --- | --- | --- | --- |
| `/` | Rewrite: H1 names service and audiences, three audience blocks, what we do, guide, one CTA | `storybrand-adviseur` homepage template | Plan een kennismakingsgesprek | Per-audience lead magnet |
| `/voor-ouders` | Keep the hero line; add plan, stakes, guide, FAQ, price factors | Product/service page template | Plan een kennismakingsgesprek | Checklist |
| `/voor-scholen` | Explain CoFun in one paragraph; soften the "controle" tone; one plan (not two); FAQ; tijdsinvestering en kosten | Product/service page template | Plan een adviesgesprek voor uw school | Stappenplan |
| `/voor-sportverenigingen` | Link to gifted and sensitive children; state which sports and ages; one CTA instead of six; remove pseudo-stats; FAQ | Product/service page template | Plan een gesprek over uw trainers | `[AANVULLEN]` |
| `/over-ons` | Real story, real people (naam, foto, opleiding), values, CTA | "Over ons" template | Plan een kennismakingsgesprek | — |
| `/contact` | Working form, one clear promise ("u hoort binnen X van ons" `[AANVULLEN]`), what happens next, privacy note | — | Submit | — |
| `/privacy`, `/voorwaarden` | New, from owner text | — | — | — |
| `/kennisbank` (later) | Blog via Astro content collections | `content-compass-artikelschrijver` | — | — |

CTA system: **one** direct CTA label per audience, always a link to `/contact?voor=<ouders|scholen|sport>`
that preselects the form's audience field; **one** transitional CTA per audience page. All
other button labels ("Direct Hulp Vragen", "Praat met een Expert", "Vraag een Audit aan",
"Start Professionalisering", "Ontmoet onze Coaches", "Bekijk Programma's") disappear.

## Content plan

The audit contains 30 Big 5 topics for the parents' coaching offer (assumed main product;
`[AANVULLEN: bevestigen]`). First three articles:

1. Wat kost coaching voor een hoogbegaafd kind? (kosten)
2. Coaching of peergroep: wat past bij mijn hoogbegaafde kind? (vergelijking)
3. Onderpresteren bij hoogbegaafde kinderen: waarom gebeurt het? (probleem)

## Video plan (Selling 7)

Start with the bio videos (guide gets a face) and the landing-page video on `/contact`
("Wat gebeurt er na uw bericht?"). Then: 80%-video on the home page, service videos for
coaching, CoFun and coach-de-coach, a cost video, and a customer-journey video with a real
parent who agreed to appear. Full table in the audit.

## Design direction: refine Vibrant Kinetic

Keep: teal `#006b5b` (brand), orange `#a33800` (action), Epilogue + Plus Jakarta Sans, 8px grid,
1280px container, light base, all StoryBrand sections.

Change:

- **Colour:** neon mint and violet go. Teal takes roles (headings and links; light teal wash for
  tinted surfaces; deep teal `#005144` for at most one dark band plus the footer). Orange is only
  for the direct CTA. One neutral family, teal-tinted instead of lavender.
- **Typography:** two families (JetBrains Mono goes). Display 48–56px/700, mobile 32–36px, one H1
  token. Labels and eyebrows in Plus Jakarta Sans 600, sentence case, at most one eyebrow per
  three sections. Load the weights that are used (italic, 700).
- **Shape and depth:** radii 8px (buttons, inputs), 16px (cards), 24px (large CTA panels), round
  only for avatars. Flat, with one soft teal-tinted shadow.
- **Imagery:** real photography of real people and situations, self-hosted via `astro:assets`.
  A guide card (photo, name, background, CTA) as the authority block.
- **Rhythm and motion:** fewer cards, more air, at least four layout families per page; steps get
  meaningful labels ("Kennismaken", "Plan op maat", "Begeleiding"). Motion dial 3: 150–200ms
  transitions on hover, active and focus-visible; no scroll-reveal; everything behind
  `prefers-reduced-motion`.

Inspiration from `awesome-design-md`: `airbnb` (photography carries the weight, one action
colour, host card), `intercom` (calm editorial canvas, sentence-case eyebrows, FAQ rows),
`starbucks` (brand colour in roles). Not adopted from the taste skills: dark mode, React, the
dash ban.

Record the final decisions as `DESIGN.md` in the repo root (ticket D-01).
