# Backlog: talent2empower.nl

Work items from [`audit-2026-09-24.md`](audit-2026-09-24.md), ordered by the plan in
[`PLAN.md`](PLAN.md). Written for a Claude Code session working locally in this repo; each
ticket is small enough for one branch and one pull request.

## How to work this backlog

- Pick tickets in sprint order; inside a sprint, in ticket order. Respect "Depends on".
- One branch per ticket (`feat/<id>-<slug>`), one PR, with `npm run build` and `npm run lint`
  passing and the checks from `CLAUDE.md` done. Tick the box here in the same PR.
- **Needs owner** means the ticket needs a fact or decision from Talent2Empower (see Sprint 0).
  Do what can be done without it and leave `[AANVULLEN: ...]` for the rest; never invent it.
- Effort: S (under an hour), M (a few hours), L (a day or more).
- Copy is Dutch, formal "u", sentence case. Code comments and commits are English.

Status: `[ ]` open, `[x]` done, `[-]` dropped (say why in the ticket).

**Execution order used (24 september 2026).** Branches are stacked: each ticket branch starts
from the previous one, so PRs merge in this order. Deviations from sprint order, all to avoid
doing work twice or to respect real dependencies: F-04 goes first (every PR needs a green
`npm run lint`); R-04 before R-01 (the form links to `/privacy`); D-01/D-02 (tokens and shared
components) before the Sprint 3 rewrites so the new copy lands in the new components once;
D-03/D-04 before M-09 (they don't touch copy). D-05 is open (needs real photos).

O-00 → F-04 → R-04 → R-01 → R-02 → R-03 → R-05 → R-07 → R-06 → F-01 → F-02 → F-03 → F-05 →
D-01 → D-02 → M-01 → M-02 → M-03 → M-04 → M-05 → M-06 → M-07 → M-08 → D-03 → D-04 → M-09 →
D-06 → G-01 → G-02 → G-03 → G-04 → G-05 → H-00 → H-01 → H-02 → H-03 → H-04 → H-05 → H-06 → H-07 → H-08. The
overall result is in
[`RAPPORT-2026-09-24.md`](RAPPORT-2026-09-24.md).

---

## Sprint 0: input from the owner

Not code. Answers go into `docs/OWNER-INPUT.md` (create it) so later tickets can quote them.

- [x] **O-01 Claims.** (Answered 2026-09-24: remove all; see `OWNER-INPUT.md`.) For each of these, either a source (what was measured, when, by whom) or
  "remove": "15+ jaar ervaring", "500+ gezinnen begeleid", "40+ partnerscholen", "100% maatwerk",
  "94% van de ouders" (voor-ouders), "94% effectiviteit score" (voor-scholen), "90+ (per jaar)",
  "+25% ledenbehoud", badges "Bewezen impact", "Expert status", "Certificering & Status", and
  the guarantee "de kwaliteit en de grip te garanderen". The testimonial by "Marije de V. /
  Moeder van Jasper (11)": real and with written consent, or remove.
- [ ] **O-02 Contact details.** Real phone number (or none), e-mail, working area / locations,
  response time promise, KvK number, social profiles that exist.
- [ ] **O-03 Legal.** Privacy statement and terms text (or the go-ahead to draft them for
  review); how form data is stored and for how long.
- [x] **O-04 Form handling.** (Answered: (a) PHP.) Choice: (a) PHP mailer on Strato hosting, (b) a form service
  with EU storage (e.g. Formspark, Web3Forms, Netlify-style endpoints), or (c) mailto only.
  Default if no answer: (a).
- [ ] **O-05 Offer facts.** Per audience: what exactly is offered (coaching, peergroepen,
  CoFun, coach-de-coach), for which ages and school types, where (locatie/online), duration,
  price or price factors, vergoedingsmogelijkheden, whether an IQ test is required.
- [ ] **O-06 People.** Names, roles, training/credentials, photos (with consent) of the
  begeleiders; the founding story.
- [ ] **O-07 Sports.** Which sports and age groups the club programme covers; the link to
  gifted/sensitive children; who certifies trainers.
- [x] **O-08 Photography.** (Answered: neutral stock without children, logos or text.) Real photos of begeleiders and situations, or approval to use
  neutral licensed stock without children, logos or text until real photos exist.
- [ ] **O-09 BrandScript.** Confirm or correct the draft in `PLAN.md`, especially the plan
  steps and the stakes.
- [x] **O-10 Analytics.** (Answered: none.) Whether to add privacy-friendly analytics (Plausible, Simple
  Analytics) or none.

---

## Sprint 1: make it work and honest (blocking)

### R-01 Contact form that sends
- [x] Priority: highest · Effort: M · Needs owner: O-04 (default: PHP) · Files:
  `src/pages/contact.astro`, `public/contact.php` (new) or a service endpoint
- Add `method="post"`, `action`, `name` and `id` on every field, `for` on every `<label>`,
  `autocomplete` (name, email), a required consent checkbox linking to `/privacy`, a honeypot
  field, and `value` attributes on the `<select>` options (`ouders`, `scholen`, `sport`, `anders`).
- Preselect the audience from `?voor=` (small inline script, no framework).
- Success state: redirect to `/contact/bedankt` (new page) that repeats the response promise.
  Error state: inline messages with `aria-live="polite"`; never `focus:outline-none` without a
  visible replacement.
- PHP option: `contact.php` validates server-side, sends to `info@talent2empower.nl` via
  `mail()` (or Strato SMTP if `mail()` is disabled; document in README), rate-limits by honeypot
  and timestamp, returns to the thank-you page. No credentials in git.
- Done when: a submission arrives in the inbox on a Strato test, the form works with keyboard
  only, axe shows no `select-name`/label violations, and `/contact?voor=scholen` preselects
  "School".
- *Done 2026-09-24 (code): form posts to `public/contact.php`, preselect, inline errors,
  consent, honeypot + timing, `/contact/bedankt`. Tested locally with a stub endpoint and
  keyboard only; axe shows no label/select violations. **Still to do by the owner:** a real
  submission on Strato to confirm delivery (see README, "Contactformulier").*

### R-02 Buttons that go somewhere
- [x] Priority: highest · Effort: S · Files: `src/pages/voor-ouders.astro:25`,
  `voor-scholen.astro:23,26`, `voor-sportverenigingen.astro:25,28,69,133`, `index.astro`
  ("Bekijk Diensten" → `/over-ons`), `voor-ouders.astro:100` (`href="#"`),
  `voor-ouders.astro:162` ("Download Brochure" → `/contact`)
- Replace every `<button>` used as navigation with `<a href>`. Until Sprint 3 rewrites the
  copy, point primary CTAs to `/contact?voor=<audience>` and secondary ones to the relevant
  section (`#aanpak`, `#stappen`). Remove "Download Brochure" and "Vraag Brochure Aan" (there is
  no brochure) or point them to the transitional CTA once it exists (M-06).
- Done when: no `<button>` outside the form and the menu; every link resolves (check with a
  link crawl of `dist/`).
- *Done 2026-09-24: all navigation `<button>`s and CTA `mailto:`s are links; direct CTAs go
  to `/contact?voor=<audience>`, secondary ones to `#doelgroepen`, `#aanpak`, `#cofun`,
  `#stappen`. Both brochure buttons and the dead "Lees meer over coaching" link are gone;
  "Ontmoet onze coaches" and "Vraag een audit aan" became "Plan een gesprek" (no coaches
  or audit exist yet). Link crawl of `dist/`: 0 broken links. Labels are rewritten in M-02..M-05.*

### R-03 Mobile navigation and header
- [x] Priority: highest · Effort: M · Files: `src/components/Header.astro`,
  `src/styles/global.css`
- Implement the menu: `<button id="menu-toggle" aria-label="Menu" aria-expanded="false"
  aria-controls="nav-menu">`, a `<nav id="nav-menu">` that is visible below `md`, closes on
  Escape and on link click, traps nothing. Remove the dead `.nav-menu` CSS and the script that
  targets non-existent ids (`Header.astro:54-83`).
- Fixed header height as a token (e.g. `--header-h: 72px`), remove the scroll listener that
  changes padding (`Header.astro:43-51`), add `scroll-padding-top: var(--header-h)` and give
  `<main>` matching top padding so no hero sits under the header.
- Fix the logo/Contact collision at 360–390px: smaller wordmark under `sm`, or hide the Contact
  button on the smallest widths (it's also in the menu).
- Add `aria-current="page"` on the active item and a skip link ("Naar de inhoud") in
  `BaseLayout.astro`.
- Done when: on a 360px viewport all pages are reachable through the menu; header height is
  constant while scrolling; axe reports no header issues.
- *Done 2026-09-24: tested at 360/390/1440 with Playwright: menu opens, closes on Escape
  (focus back on the toggle), on link click and outside click; all five destinations reachable;
  header 72px + 1px border while scrolling; skip link is the first tab stop; axe on the header:
  0 violations. The voor-ouders hero was a second `<header>` element and is now a `<section>`.*

### R-04 Real contact details, legal pages, footer
- [x] Priority: highest · Effort: M · Needs owner: O-02, O-03 · Files:
  `src/components/Footer.astro`, `src/pages/index.astro:189`,
  `src/pages/voor-sportverenigingen.astro:185`, new `src/pages/privacy.astro`,
  `src/pages/voorwaarden.astro`
- Replace `tel:+31000000000` with the real number or remove the call CTA. Remove the two
  `href="#"` social icons or link real profiles. Create `/privacy` and `/voorwaarden` from
  owner text; until then, create the pages with the structure and `[AANVULLEN]` blocks and keep
  the footer links pointing at them. Make the e-mail address a `mailto:` link that wraps
  (`break-all`).
- Done when: no `href="#"` in the build; privacy page exists and is linked from the form.
- *Done 2026-09-24: phone links and social icons removed, e-mail is a wrapping `mailto:`,
  `/privacy` and `/voorwaarden` exist as marked drafts with `[AANVULLEN]` (O-02/O-03 still
  open). Footer headings became `<p>` and the copyright line lost `opacity-60` (both axe
  findings from F-02) because the new pages would otherwise inherit them.*

### R-05 Remove unverified claims and testimonial
- [x] Priority: highest · Effort: S · Needs owner: O-01 · Files: `index.astro:102-125`,
  `voor-ouders.astro:47,124,131-150`, `voor-scholen.astro:115-125`,
  `voor-sportverenigingen.astro:49-57`, `contact.astro:91`
- Anything from O-01 without a confirmed source is removed, not rephrased. The stats band on
  home becomes a "what we do" band or disappears. The testimonial block is removed until a real,
  consented quote exists (then re-add with real name/initials and a real photo or none).
  Remove the "Bewezen impact" badge and the pseudo-stats ("Expert STATUS", "100% FOCUS").
- Done when: `grep -rn -E '15\+|500\+|40\+|94%|90\+|\+25%|Bewezen|Marije' src/` returns only
  confirmed items with a comment pointing at `docs/OWNER-INPUT.md`.
- *Done 2026-09-24: the grep returns nothing in `src/pages`. Home's stats band became a
  "Wat we doen" band with the four services already named on the site. Also removed: the
  "24 uur" response promise (now `[AANVULLEN]`, O-02), "topcoaches op het hoogste nationale
  niveau" and "Certificering & status" (sport), and the contact badges (replaced by a
  privacy note).*

### R-06 Self-hosted, honest images
- [x] Priority: high · Effort: M · Needs owner: O-08 · Files: all `src/pages/*.astro`,
  `src/assets/` (new)
- Stop hotlinking `lh3.googleusercontent.com`. Move images to `src/assets/` and render them
  with `<Image>` from `astro:assets` (width/height, `loading="lazy"` except the hero which gets
  `fetchpriority="high"`, modern formats). Replace, at minimum: the home hero (English text baked
  in), the sports hero (Nike / US Gymnastics / Spieth logos), the parents' toddler photo, the
  generated testimonial portrait, and the "Team of Talent2Empower" illustration. Until real photos
  arrive, use neutral licensed images without children, logos or text, and record the licence in
  `src/assets/LICENSES.md`.
- Every `alt` in Dutch and truthful; decorative images `alt=""`. Fix
  `voor-sportverenigingen.astro:102` (no alt) and remove `data-alt` prompt leftovers.
- Done when: no external image hosts in `dist/`; axe `image-alt` clean; hero LCP image
  preloaded.
- *Done 2026-09-24: ten interim Unsplash photos (no children, logos or text; approved by the
  owner) in `src/assets/photos/`, rendered with `<Image>` (WebP, `srcset`, width/height, lazy
  except the heroes, which are `loading="eager" fetchpriority="high"`). Credits in
  `src/assets/LICENSES.md`. Hero backgrounds are decorative (`alt=""`); the others have
  literal Dutch alts that never suggest the people or rooms are Talent2Empower's. The contact
  map was dropped. `dist/` has no external image host; axe `image-alt` is clean.*

### R-07 Mobile layout defects
- [x] Priority: high · Effort: S · Files: `voor-sportverenigingen.astro:8,18`,
  `voor-scholen.astro:34`, `contact.astro:26`
- `h-[85vh]` → `min-h-[85svh]` (no clipped buttons); H1 `hyphens-auto` and a mobile size that
  fits ("talentontwikkeling." currently clips); scholen/sport get `px-margin-mobile
  md:px-margin-desktop` like the other pages (40px → 16px margins); contact grid columns get
  `min-w-0` and the address `break-words`.
- Done when: 360px and 390px screenshots show no clipped text or buttons and consistent side
  margins.
- *Done 2026-09-24: checked with Playwright at 360 and 390px on all six pages: no text,
  field or button outside the viewport, section headings start at 16px everywhere. Headings
  get `hyphens: auto`, `overflow-wrap: break-word` and `text-wrap: balance` globally.*

---

## Sprint 2: technical foundation

### F-01 SEO basics
- [x] Effort: M · Files: `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `public/robots.txt`,
  all pages
- Add `@astrojs/sitemap`; `robots.txt` pointing at the sitemap; `<link rel="canonical">`;
  Open Graph and Twitter tags with a default share image (`public/og-default.png`, 1200×630);
  JSON-LD `Organization` (+ `LocalBusiness` if there is a location) in the layout and
  `FAQPage` on pages with a FAQ (Sprint 3).
- Fix titles: layout appends "| Talent2Empower" once (pages stop repeating it); home title names
  the service ("Begeleiding hoogbegaafde kinderen | Talent2Empower"); keep titles ≤ 60 chars and
  descriptions ≤ 155 (voor-ouders 195, voor-sportverenigingen 175 today); fix "te verloren" →
  "te verliezen" in voor-scholen's description.
- Add a `404.astro` in the house style.
- Done when: `dist/sitemap-index.xml` exists, every page has canonical + OG, a social share
  preview shows title and image.
- *Done 2026-09-24: `@astrojs/sitemap` (thank-you pages excluded), `robots.txt`, canonical
  (not on noindex pages), OG/Twitter tags with `public/og-default.png` (1200×630, rendered
  from brand colours and the site's own line), `Organization` JSON-LD with a `jsonLd` prop for
  page schema (FAQPage follows with the FAQ component), titles ≤ 60 and descriptions ≤ 155,
  `404.astro` + `ErrorDocument` in `.htaccess`. Internal links now end in `/` so Apache does
  not redirect every click. No `LocalBusiness`: there is no confirmed address (O-02).*

### F-02 Accessibility fixes
- [x] Effort: M · Files: all pages, `Footer.astro`, `global.css`
- Contrast: footer copyright (`opacity-60` → solid colour ≥ 4.5:1), step numbers on
  voor-scholen (`#006b5b` on `#131b2e`, 2.65:1), contact labels with `opacity-70`, input borders
  (`#e2e7ff` on white 1.2:1 → ≥ 3:1).
- Heading order: h4/h5 used as styling → real levels (h2 → h3), footer headings become `<p>` or
  h2.
- All decorative Material icons get `aria-hidden="true"` (53 today), icon-only controls get
  `aria-label`.
- `:focus-visible` styles for links, buttons and fields (2px ring in orange or teal).
- Motion: scroll-reveal scripts (4 pages) only under `prefers-reduced-motion:
  no-preference` and only on content blocks (never on decorative layers: the home lightning
  currently ends up 100% white behind the stats) or remove them entirely (preferred, see D-04);
  `animate-bounce` and `scroll-behavior: smooth` behind `motion-safe:`.
- Done when: axe (WCAG 2.1 AA + best-practice) reports 0 violations on all pages, desktop and
  mobile, with fonts loaded.
- *Done 2026-09-24: axe-core (WCAG 2.1 A/AA + best-practice) reports 0 violations on all nine
  pages at 390 and 1440px. The four scroll-reveal scripts and the bouncing scroll cue are
  removed (not gated), smooth scrolling only under `no-preference`, and a global
  `prefers-reduced-motion: reduce` rule stops transitions and animations.*

### F-03 Fonts and icons self-hosted
- [x] Effort: M · Files: `global.css:10`, `BaseLayout.astro:25`, `package.json`
- Replace the Google Fonts `@import` and `<link>` with Fontsource packages
  (`@fontsource-variable/plus-jakarta-sans`, `@fontsource/epilogue` 600/700/800 + italic
  where used); drop JetBrains Mono (D-03 removes the mono labels). Preload the two main
  woff2 files.
- Replace the 1 MB Material Symbols font with inline SVG icons (`astro-icon` +
  `@iconify-json/material-symbols`, or copied SVGs in `src/icons/`) sized via a token; this also
  fixes the icon size override (`global.css:34`, Google's CSS forces 24px).
- Done when: no request to `fonts.googleapis.com`/`fonts.gstatic.com`; icons render at the sizes
  the classes ask for.
- *Done 2026-09-24: `@fontsource-variable/epilogue` and `@fontsource-variable/plus-jakarta-sans`
  (upright + italic, all weights; the latin files are preloaded), JetBrains Mono dropped (label
  tokens now use Plus Jakarta Sans). Icons are inline SVG from `@iconify-json/material-symbols`
  (dev dependency, build time only) through `src/components/Icon.astro`, `aria-hidden` by
  default, sized by the text-* class (default 24px). The build makes 0 requests to Google.*

### F-04 Repo hygiene and dependencies
- [x] Effort: M · Files: repo root
- `npm audit`: update Astro to latest 5.x (critical advisory in 5.18.2) and rerun the build.
  *Done 2026-09-24: 5.18.2 is the last 5.x and still affected (fixed only in >=7.2.8), so
  Astro went to 7.3.4; build unchanged, `npm audit` reports 0 vulnerabilities.*
- Remove from git and ignore: `dist/`, `.astro/`; replace the Next.js `.gitignore` with an
  Astro one.
- Delete dead code: `src/components/Hero.astro`, `FeatureCard.astro`,
  `TestimonialCard.astro`, `src/styles/variables.css` (all unused), `compile_theme.js`
  (UTF-16, cannot run), `update_pages.js` (syntax error, CommonJS in an ESM project). Move
  `stitch_talent2empower_website_redesign/` (12 MB) to `docs/stitch-prototypes/` or delete it
  once R-06 no longer needs the renders.
- `npm run lint` green: run `npm run format`, add `.prettierignore` for `dist` and `.astro`.
- `deploy.sh`: remove `set ssl:verify-certificate no` and `sftp:auto-confirm yes`; pin the host
  key instead. Add `public/.htaccess` with HSTS, `X-Content-Type-Options`, a
  `Referrer-Policy` and long cache headers for `/_assets/`.
- Update `README.md` (design section, scripts, docs folder).
- Done when: `npm ci && npm run build && npm run lint` pass on a clean clone; `git status`
  clean after a build.

### F-05 Analytics (optional)
- [-] Effort: S · Needs owner: O-10
- *Dropped 2026-09-24: the owner chose no analytics (O-10). The privacy statement says the
  site uses no tracking; reopen this ticket and update `/privacy` if that changes.*
- Add the chosen privacy-friendly analytics snippet in `BaseLayout.astro`, or close this ticket
  as dropped.

---

## Sprint 3: message (StoryBrand)

Use the skills: `storybrand-adviseur` (templates), `copy-coach-assistent` and
`zwakke-taal-coach` (quality gate), `question-first-coach` (FAQ), `tone-of-voice-ontwikkelaar`
(voice). Every page passes the gate in `CLAUDE.md` before its PR.

### M-01 BrandScript and tone-of-voice guide
- [ ] Effort: M · Needs owner: O-09, O-05, O-06 · Files: `docs/BRANDSCRIPT.md` (new),
  `docs/TONE-OF-VOICE.md` (new)
- Turn the draft in `PLAN.md` into the final BrandScript per audience and a one-page
  tone-of-voice guide (u-form, sentence case, banned words, jargon list with explanations).
- Done when: the owner has confirmed the BrandScript (note the date in the file).
- *Drafted 2026-09-24 (`docs/BRANDSCRIPT.md`, `docs/TONE-OF-VOICE.md`) with the
  `storybrand-adviseur` and `tone-of-voice-ontwikkelaar` skills: SB7 per audience, H1/subhead,
  a Teach insight, FAQ questions with draft answers, CTA labels, banned words, jargon with
  explanations. Stays open until the owner confirms it (O-09); the rewrites M-02..M-08 already
  use it.*

### M-02 Home page rewrite
- [x] Effort: L · Depends on: M-01 · Files: `src/pages/index.astro`
- Homepage template from `storybrand-adviseur`: H1 that names the service and the audiences
  (draft: "Begeleiding voor hoogbegaafde en sensitieve kinderen – thuis, in de klas en op de
  club"), three audience blocks with their own problem and CTA, a "what we do" section
  (coaching, peergroepen, CoFun, coach-de-coach), the guide (people, not an illustration), the
  plan, one direct CTA, one transitional CTA, footer.
- Done when: passes the Grom test (a first-time visitor can say what is offered, for whom, and
  what to click) and the copy gate.
- *Done 2026-09-24: rebuilt on the components from `docs/BRANDSCRIPT.md`: split hero (H1 names
  service and audiences, one direct + one jump CTA), audience entry points (parents largest),
  problem/philosophy/stakes, "Wat we doen" as the page's one deep band, guide card
  (`[AANVULLEN]` until O-06), plan in three steps, FAQ, CTA panel. Copy gate runs in M-09.*

### M-03 Voor ouders rewrite
- [x] Effort: M · Depends on: M-01 · Files: `src/pages/voor-ouders.astro`
- Keep "Weer rust in huis, omdat uw kind eindelijk wordt gezien."; add "met coaching en
  peergroepen" in the subhead; add the 3-step plan, the stakes sentence, a guide block, a
  "Wat kost het?" section with price factors `[AANVULLEN]`, and a FAQ (kosten, vergoeding, duur,
  locatie/online, leeftijd, IQ-test, wie begeleidt, coaching of peergroep, samenwerking met
  school). Fix "je niet alleen bent" (u-form). One direct CTA, one transitional CTA.
- *Done 2026-09-24: hero line kept, subhead names coaching and peergroepen; problem + "Is het
  luiheid of onvermogen?" insight, the two services, three-step plan, success + stakes (the
  one deep band), guide card, "Wat kost het?" with `[AANVULLEN]` factors, 12-question FAQ,
  CTA panel. The transitional CTA (checklist) is wired in M-06.*

### M-04 Voor scholen rewrite
- [x] Effort: M · Depends on: M-01 · Files: `src/pages/voor-scholen.astro`
- Explain CoFun in plain language in the first screen; soften the "controle/regie herpakken"
  tone (draft H1: "Hoogbegaafde leerlingen echt laten groeien – ook in een drukke klas"); merge
  the two step plans into one; move the Challenger insight (bezig houden vs laten groeien;
  executieve functies) to the top; FAQ (po/vo, tijdsinvestering team, kosten en bekostiging,
  bewijs voor claims). Remove jargon caps ("SIGNALEERVAARDIGHEDEN").
- *Done 2026-09-24: new H1, CoFun explained in the hero lead and in its own section, the Teach
  insight ("Bezighouden is nog geen groeien") right after the hero, the professionalisation
  skills explained in plain Dutch, one merged three-step plan, success + stakes band, guide
  card with the evidence slot, 12-question FAQ, CTA panel.*

### M-05 Voor sportverenigingen rewrite
- [x] Effort: M · Depends on: M-01, O-07 · Files: `src/pages/voor-sportverenigingen.astro`
- H1 that names the sport(s), the children and the outcome; connect to gifted/sensitive
  children; one direct CTA instead of six; remove overpromises ("regionaal centrum van
  topkwaliteit") and pseudo-stats; keep the three-phase plan with meaningful labels; FAQ
  (sporten, kosten, tijd van vrijwillige trainers, wie certificeert).
- *Done 2026-09-24 as far as O-07 allows: H1 names the children and the outcome (sport and
  ages are `[AANVULLEN]` in the lead), the link to gifted/sensitive children is the page's
  insight, one CTA label ("Plan een gesprek over uw trainers") instead of six, no pseudo-stats
  or overpromises, three phases with meaningful labels, 11-question FAQ.*

### M-06 Lead magnets (transitional CTAs)
- [ ] Effort: M · Depends on: M-01, O-05 · Files: `src/pages/` (landing + thank-you), `public/`
- One per audience, starting with parents: "Checklist: signalen dat uw hoogbegaafde kind
  vastloopt" as a PDF (use `storybrand-adviseur`'s leadgen-PDF template; content `[AANVULLEN]`),
  a small landing form (reuse R-01) and a thank-you page. Wire the transitional CTA on the
  audience page.
- *Parents done 2026-09-24: `/checklist-ouders/` (form: name, e-mail, consent; posts to
  `contact.php` with `download=checklist-ouders`), `/checklist-ouders/bedankt/` with the PDF,
  source in `docs/leadmagnets/checklist-ouders.html` (leadgen-PDF template; marked concept until
  the begeleiders check the signals). Wired as the transitional CTA on voor-ouders (hero + CTA
  panel) and home. **Open:** the schools stappenplan and the sports lead magnet need their
  content from the owner (O-05, O-07); `contact.php` takes a new `DOWNLOADS` entry for each.*

### M-07 Over ons rewrite
- [x] Effort: M · Depends on: O-06 · Files: `src/pages/over-ons.astro`
- "Over ons" template: why Talent2Empower exists, who the begeleiders are (name, photo,
  training), empathy, values (rewritten as promises to the reader), a CTA. Replace the
  illustration.
- *Done 2026-09-24 as far as O-06 allows: "over ons" template (empathy, why we exist, the
  people, promises, process, CTA); the founding story and the begeleiders are `[AANVULLEN]`.
  The three values became promises to the reader; the illustration is gone.*

### M-08 Contact page copy
- [x] Effort: S · Depends on: R-01, O-02 · Files: `src/pages/contact.astro`
- "Ik ben geïnteresseerd voor:" → "Waar gaat uw vraag over?"; placeholder "Hoe kunnen we uw
  situatie verbeteren?" → "Wat speelt er bij uw kind, uw klas of uw club?"; state what happens
  after sending (response time from O-02, kennismaking gratis/telefonisch `[AANVULLEN]`);
  privacy note near the submit button.
- *Done 2026-09-24: new question label and options, new placeholder, a hint not to send
  medical details, "Wat gebeurt er na uw bericht?" in three steps, response time and the form
  of the kennismaking stay `[AANVULLEN]` (O-02).*

### M-09 Consistency pass
- [x] Effort: S · Depends on: M-02..M-08
- Run `zwakke-taal-coach` and `copy-coach-assistent` over the rendered text of all pages
  (`dist/`), fix u/je slips, Title Case, English words, hollow phrases; verify one CTA label per
  audience site-wide.
- *Done 2026-09-24: `zwakke-taal-coach` + tone of voice, and `copy-coach-assistent` +
  `cialdini-sales-coach` + `question-first-coach` run over the rendered text of all pages (two
  review agents); fixes applied: jargon explained on first use, passive "beziggehouden" gone,
  over-ons reader-first, unconfirmed "diverse locaties" / "We weten hoe het voelt" /
  certification / "Ja" removed, one heading for the plan ("Zo werkt het"), hebt/homepagina
  consistent, fixed CTA labels everywhere, schools and clubs get their own CTA on mixed pages,
  extra buyer questions as `[AANVULLEN]`, no automatic hyphenation in headings. Still open:
  photos with people (D-05, owner) and the schools/sports lead magnets (M-06).*

---

## Sprint 4: design (refine Vibrant Kinetic)

Use `redesign-existing-projects` (audit-first, keep the stack), `design-taste-frontend`
(for new sections) and `web-design-guidelines` (review before each PR). Precedence: the
StoryBrand sections, the brand colours and the Astro/Tailwind stack stay; no dark mode, no React.

### D-01 DESIGN.md and tokens
- [x] Effort: M · Files: `DESIGN.md` (new, root), `src/styles/theme.css`
- Write `DESIGN.md` from the direction in `PLAN.md` (colour roles, type scale, spacing, radii
  8/16/24, shadow, motion rules, component list). Reduce `theme.css` to the tokens actually
  used: drop neon mint, violet and the unused Material 3 set; one neutral family; one H1 token;
  `--header-h`. Delete `variables.css` if F-04 hasn't.
- Done when: every colour and radius in the pages resolves to a token in `DESIGN.md`.
- *Done 2026-09-24: `DESIGN.md` in the root (colour roles with contrast, type scale, spacing,
  radii, shadow, motion, focus, imagery, components, do/don't). `theme.css` has the semantic
  tokens plus a temporary legacy-alias block that maps the old Stitch names onto the new
  palette (neon, violet, lavender and navy are gone from the build); D-02 moves the pages to
  the semantic names and deletes the aliases.*

### D-02 Shared components
- [x] Effort: L · Depends on: D-01 · Files: `src/components/{Button,Card,Section,Eyebrow,Faq,GuideCard,Steps}.astro`
- `Button` renders `<a>` (or `type="submit"`), variants primary (orange) / secondary (teal
  outline), one padding, radius 8, focus-visible ring. `Card` radius 16, one shadow. `Section`
  with container + consistent `py`. `Eyebrow` in Plus Jakarta Sans 600 sentence case. `Faq`
  (details/summary, with FAQPage JSON-LD). `GuideCard` (photo, name, background, CTA). `Steps`
  with labels. Refactor all pages onto them; remove the 33× `transition-all`, the 8 radii and the
  5 button paddings.
- *Done 2026-09-24: `Button`, `Section`, `PageHero`, `Eyebrow`, `Card`, `Steps`, `Faq` (with
  FAQPage JSON-LD for answered items only), `GuideCard`, `CtaPanel` (wash panel: the orange
  button fails contrast on deep teal) and `Icon`. Header, footer (now deep teal), contact,
  thank-you, 404 and legal pages use them. **Deviation:** the five marketing pages move onto the
  components in their own rewrite ticket (M-02..M-07), so each page is rebuilt once instead of
  twice; the legacy token aliases and the old helper classes are deleted in D-03, after the last
  page has moved.*

### D-03 Typography and colour pass
- [x] Effort: M · Depends on: D-01, F-03
- Remove the mono/caps eyebrow pattern, Title Case and faux italic/bold; one H1 scale
  (≈56/36px); stats and step numbers readable; at most one dark band per page in deep teal;
  contrast re-checked.
- *Done 2026-09-24: with every page rebuilt (M-02..M-08) the legacy token aliases, font
  aliases and Stitch helper classes are deleted. No mono, no uppercase labels, no Title Case,
  one H1 token, at most one deep-teal band per page (checked per page), axe 0 violations.
  Order note: done before M-09, since M-09 only touches copy.*

### D-04 Motion and interaction
- [x] Effort: S · Depends on: D-02
- Remove the four scroll-reveal scripts and the bouncing scroll cue; 150–200ms transitions on
  hover/active/focus-visible only; all motion behind `prefers-reduced-motion`. Replace
  hover-only colour effects on photos (grey on touch devices) with plain colour images.
- *Done 2026-09-24 (most of it landed in F-02, R-06 and D-02): no scroll reveal, no bouncing
  cue, no hover lifts or zooms, no `transition-all`; buttons 150ms on named properties with a
  1px press. Verified in Chromium: 0 running animations, and under `reduce` transitions drop
  to 0.01ms and smooth scrolling is off. `Button` gained `download` so the checklist
  thank-you page no longer hand-rolls a button.*

### D-05 Photography
- [ ] Effort: M · Needs owner: O-08 · Depends on: R-06
- Replace the interim neutral images with the real photos; add the guide card with a real
  begeleider on every audience page; a real photo of who answers on `/contact`.
- *Open 2026-09-24: needs real photos (O-06/O-08). The guide card and image slots are ready;
  the copy gate also suggests adults in real situations per audience (a parent with a coach,
  teachers together, a trainer at a club) instead of empty rooms.*

### D-06 Design review
- [x] Effort: S · Depends on: D-02..D-05
- Run `web-design-guidelines` on `src/` and `redesign-existing-projects`' checklist on the
  build; screenshots at 360/390/768/1440; fix findings; update `DESIGN.md` with anything
  learned.
- *Done 2026-09-24: `web-design-guidelines` review of `src/` (review agent, rules fetched from
  vercel-labs) plus the redesign checklist; screenshots at 360/390/768/1440. Fixed: header nav
  overflowed between 768 and ~850px (desktop nav now from `lg`), menu toggle after the nav in
  the DOM, sub-44px targets, consent hit area, form pending state and draft restore, status
  focus, list semantics, body-text overflow of long compounds, FAQ anchors, theme-color, file
  size on the PDF link. Learnings in `DESIGN.md` §7. Left for later: a metric-matched font
  fallback against the small layout shift when Epilogue loads (G-05).*

---

## Sprint 5: growth

### G-01 Knowledge base (blog)
- [x] Effort: L · Depends on: F-01, D-02 · Files: `src/content/`, `src/pages/kennisbank/`
- Astro content collection `artikelen` with frontmatter (title, description, date, audience,
  author), an index page with audience filters, an article layout with author box, related
  articles and the audience CTA, RSS, and `BlogPosting` JSON-LD.
- *Done 2026-09-24: collection `artikelen` (`src/content.config.ts`; `date` stays empty until
  publication), `/kennisbank/`, filters as static pages `/kennisbank/doelgroep/<audience>/`,
  article layout with breadcrumb, author box, audience CTA, related articles and `BlogPosting`
  JSON-LD, RSS at `/kennisbank/rss.xml` (published only). Drafts show in `npm run dev` and in
  review builds (`PUBLIC_SHOW_DRAFTS=true npm run build`, never deploy one), with a "Concept"
  note and noindex. Footer links to the kennisbank; it shows an honest empty state until the
  first article is published.*

### G-02 First three articles
- [x] Effort: L · Depends on: G-01, O-05 · Skill: `content-compass-artikelschrijver`, then
  `review-je-artikelen`
- The three topics from `PLAN.md`, 1500+ words each, PEP intro and 4R conclusion, written from
  Talent2Empower's perspective with a Content Compass per article in `docs/content-compass/`.
  Price facts only from O-05.
- *Done 2026-09-24 as drafts (`draft: true`): "Wat kost coaching voor een hoogbegaafd kind?",
  "Coaching of peergroep: wat past bij mijn hoogbegaafde kind?" and "Onderpresteren bij
  hoogbegaafde kinderen: hoe komt dat?" (title shortened to fit 60 characters), 1,850–2,100
  words each, written with `content-compass-artikelschrijver` and checked with
  `review-je-artikelen` (`docs/content-compass/`, including `REVIEW-G-02.md` with every
  `[AANVULLEN]`). No prices, statistics or sources invented. To publish: the begeleiders check
  the content, the owner fills the placeholders, then `draft: false` and a real `date`.*

### G-03 Video scripts
- [x] Effort: M · Depends on: M-01 · Skill: `selling-7-script-ondersteuner`
- Scripts for the bio videos, the contact landing-page video and the 80% video, in
  `docs/video/`. Embeds are added once videos exist (self-hosted or a privacy-friendly embed).
- *Done 2026-09-24 with `selling-7-script-ondersteuner`: bio video (with 20–40 s cuts per
  audience page), contact landing video, 80% video for home, and the coaching service video;
  `docs/video/README.md` covers recording order, consent, placement and privacy-friendly
  embedding (self-hosted MP4 or youtube-nocookie after a click). Every personal fact is
  `[AANVULLEN]`; `.htaccess` now serves `.mp4` and `.vtt` with the right type.*

### G-04 Launch communication
- [x] Effort: S · Depends on: Sprint 3 live · Skill: `linkedin-post-leverager`
- Two or three LinkedIn posts announcing the new site and the first article.
- *Done 2026-09-24 with `linkedin-post-leverager` (SHARE, PEP, 4R): three posts (site launch,
  the onderpresteren article, the parents' checklist), each as a company-page and a founder
  version, in `docs/linkedin/LINKEDIN-POSTS.md`. Post only after the site is live without
  placeholders, the article is published (with the articles it links to), and the checklist
  has been checked by the begeleiders.*

### G-05 Performance check
- [ ] Effort: S · Depends on: Sprint 2 and 4 live
- PageSpeed Insights on the live site for home and voor-ouders, mobile and desktop; fix anything
  below 90 (typically images and font loading).
- *Local baseline 2026-09-24 in `docs/performance-2026-09-24.md` (Lighthouse on the production
  build: 99–100 in all four categories, mobile and desktop). Stays open for the live check with
  PageSpeed Insights after the first deploy.*

---

## Sprint 6: one umbrella, three offerings

The live site runs from branch `new_additions`, which added watersport, turnfotografie and a
CoFun page in a separate style. These tickets merge it and bring all offerings under
Talent2Empower as one site with one design system (`DESIGN.md` section 12).

### H-00 Merge the live branch

- [x] Merge `origin/new_additions`; on conflicts the redesigned files win, the new pages,
      photo pipeline and WinSCP deploy script are kept.
- [x] `scripts/deploy.mjs` requires a pinned host key (`FTP_HOSTKEY`) instead of accepting any.

### H-01 Multi-offering frame

- [x] `src/data/offerings.ts` as the single source for menu, footer, hub and contact subjects.
- [x] Theme tokens per offering (`[data-theme]`); header and footer keep the brand colours.
- [x] Home becomes a hub; the former home moves to `/begeleiding/`.
- [x] `PageHero` variants `split`, `fullbleed`, `gallery`; `Img` for imported and public images.
- [x] Contact form and `contact.php` accept watersport and fotografie.

### H-02 Watersport page

- [x] Rebuild `/watersport/` in the watersport theme, full-bleed hero, CTA "Boek uw eerste les".
- [x] Unconfirmed claims from the live page become `[AANVULLEN]` (O-11, O-13).
- [ ] Replace the 512px AI images with sharp photos (O-15).

### H-03 Turnfotografie page and photo pipeline

- [x] Rebuild `/turn-fotografie/` in the fotografie theme, gallery hero, portfolio grid with
      lightbox, packages, plan and FAQ.
- [x] `build-photos.mjs`: several widths in AVIF and WebP, alt texts from a sidecar file.
- [ ] Rerun `npm run photos` with the Drive originals to regenerate the images (owner; needs
      the rclone remote).
- [ ] Written parental consent for photos with recognisable children (O-12).

### H-04 CoFun page

- [x] Rebuild `/cofun/` as a product page for schools, linking to `/voor-scholen/` and cofun.nl.

### H-05 Cleanup

- [x] Remove unused AI illustrations, the one-shot image script and the portfolio thumbnails.

### H-06 Documentation

- [x] `DESIGN.md` section 12 "Offerings and themes"; owner input O-11 to O-15; report.

### H-07 Watersport photos

- [x] Four licensed stock photos of adults replace the 512px AI images (O-15).
- [x] Full-bleed hero stacks photo above text below `lg`; scrim and lead width keep white
      text at 4.5:1 or more.

### H-08 Partners

- [x] Partner cards for De Interactie, Dynamic-IQ and CoFun on /begeleiding/, /voor-ouders/,
      /voor-scholen/ and /over-ons/ (`src/data/partners.ts`, `PartnerList`).
- [x] CoFun described as the lespakket of partner CoFun, for the basisonderwijs, instead of
      "ons programma".
- [ ] What each partnership involves, and whether the peergroepen are Dynamic-IQ's (O-16).

### I-01 Dynamic-IQ handles sign-ups, facts filled in, motion

- [x] Begeleiding pages show the work and send visitors to dynamic-iq.nl; facts in one file.
- [x] Contact by e-mail links for watersport and fotografie only; checklist is a direct download
      (the hosting runs no PHP).
- [x] All `[AANVULLEN]` gone from the published pages and the checklist pdf.
- [x] Home film, scroll reveal, hero settle; all off under reduced motion.
- [x] Upload folder corrected to `/talent2empower/`.
- [x] Dynamic-IQ, De Interactie and CoFun named together on home, /voor-scholen/ and /over-ons/
      (`Network`) and in the footer of every page.
- [x] CoFun renewed the certificate of cofun.nl (checked 24 December 2026), so the footer links
      to https://cofun.nl. The partner cards still go to /cofun/, which explains the lespakket.
- [ ] Owner checks the default numbers and approves both legal pages (`OWNER-INPUT.md`).
- [ ] The three draft articles still describe coaching; rewrite before publishing.

### I-02 Turncoaching becomes the core offer

- [x] New page /turncoaching/ for selection groups; home, over-ons, contact, menu and footer follow.
- [x] Begeleiding pages, checklist and kennisbank removed; old addresses forward. Texts kept in
      `docs/archief-begeleiding/`.
- [x] Fotografie presented as separate from the coaching.
- [x] Home film, share image, privacy and terms updated.
- [x] Home page made neutral: opens on Tifène, three equal choices, none leads. Over ons follows (owner, 25 December).
- [ ] Owner answers the open points of 25 December 2026 (`OWNER-INPUT.md`).

## Ticket index

| ID | Title | Sprint | Effort | Needs owner |
| --- | --- | --- | --- | --- |
| R-01 | Contact form that sends | 1 | M | O-04 |
| R-02 | Buttons that go somewhere | 1 | S | – |
| R-03 | Mobile navigation and header | 1 | M | – |
| R-04 | Real contact details, legal pages, footer | 1 | M | O-02, O-03 |
| R-05 | Remove unverified claims and testimonial | 1 | S | O-01 |
| R-06 | Self-hosted, honest images | 1 | M | O-08 |
| R-07 | Mobile layout defects | 1 | S | – |
| F-01 | SEO basics | 2 | M | – |
| F-02 | Accessibility fixes | 2 | M | – |
| F-03 | Fonts and icons self-hosted | 2 | M | – |
| F-04 | Repo hygiene and dependencies | 2 | M | – |
| F-05 | Analytics | 2 | S | O-10 |
| M-01 | BrandScript and tone-of-voice guide | 3 | M | O-05, O-06, O-09 |
| M-02 | Home page rewrite | 3 | L | – |
| M-03 | Voor ouders rewrite | 3 | M | O-05 |
| M-04 | Voor scholen rewrite | 3 | M | O-05 |
| M-05 | Voor sportverenigingen rewrite | 3 | M | O-07 |
| M-06 | Lead magnets | 3 | M | O-05 |
| M-07 | Over ons rewrite | 3 | M | O-06 |
| M-08 | Contact page copy | 3 | S | O-02 |
| M-09 | Consistency pass | 3 | S | – |
| D-01 | DESIGN.md and tokens | 4 | M | – |
| D-02 | Shared components | 4 | L | – |
| D-03 | Typography and colour pass | 4 | M | – |
| D-04 | Motion and interaction | 4 | S | – |
| D-05 | Photography | 4 | M | O-08 |
| D-06 | Design review | 4 | S | – |
| G-01 | Knowledge base | 5 | L | – |
| G-02 | First three articles | 5 | L | O-05 |
| G-03 | Video scripts | 5 | M | – |
| G-04 | Launch communication | 5 | S | – |
| G-05 | Performance check | 5 | S | – |
| H-00 | Merge the live branch | 6 | M | – |
| H-01 | Multi-offering frame | 6 | L | – |
| H-02 | Watersport page | 6 | M | O-11, O-13, O-15 |
| H-03 | Turnfotografie page and photo pipeline | 6 | M | O-11, O-12, O-14 |
| H-04 | CoFun page | 6 | S | O-05 |
| H-05 | Cleanup | 6 | S | – |
| H-06 | Documentation | 6 | S | – |
| H-07 | Watersport photos | 6 | S | O-15 |
| H-08 | Partners | 6 | S | O-16 |
| I-01 | Dynamic-IQ handles sign-ups, facts, motion | 7 | L | O-12, legal pages |
| I-02 | Turncoaching becomes the core offer | 7 | L | Open points 25 December |
