# Talent2Empower website

Dutch marketing site for Talent2Empower, the practice of turncoach Tifène van Zanten: turncoaching
for selection groups, windsurf- en wingfoillessen, and turnfotografie. The three stand apart and the
home page leads with none of them: visitors choose by interest. Dynamic-IQ (peergroepen) is a separate organisation, not an offer here. Astro + Tailwind 4,
static output, deployed to Strato by the owner only (`make deploy` or `npm run release`).

## Where to start

- `docs/BACKLOG.md`: the work, in sprint order, one ticket per branch and PR.
- `docs/PLAN.md`: the strategy behind it (BrandScript, tone of voice, page plan, design
  direction).
- `docs/audit-2026-09-24.md`: the assessment every ticket refers to.
- `docs/BRANDSCRIPT.md` and `docs/TONE-OF-VOICE.md`: the message and the voice every page
  follows (M-01; draft until the owner confirms).
- `DESIGN.md` (root): colours, type, spacing, components.
- `docs/OWNER-INPUT.md`: facts supplied by the owner. If it doesn't exist yet, nothing in it
  has been confirmed.

## Commands

```bash
npm ci            # install (Node 22)
npm run dev       # http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve dist/
npm run lint      # prettier --check
npm run format    # prettier --write
```

Never run `make deploy`, `./deploy.sh`, `npm run deploy`, `npm run release` or anything that
uploads to Strato. Never commit `.env`.

## Rules for every change

1. **Invent nothing.** No testimonials, names, figures, prices, badges, logos, credentials or
   dates that aren't in `docs/OWNER-INPUT.md` or already verified. Use `[AANVULLEN: what is
needed]` in the copy and list it in the PR description.
2. **Copy is Dutch,** formal "u/uw", sentence case in headings and buttons, Dutch spelling and
   punctuation, no English marketing words. See `docs/PLAN.md` → Tone of voice.
3. **StoryBrand stays.** Each audience page keeps: hero with problem, guide, plan, one direct
   CTA, one transitional CTA, success, stakes, FAQ. Design serves the message.
4. **Keep the stack.** Astro + Tailwind, no React or other frameworks, no dark mode, no new
   dependencies without a reason in the PR.
5. **Accessibility is a gate.** No new axe violations; every image has a truthful Dutch `alt`;
   every icon is `aria-hidden` unless it carries meaning; motion respects
   `prefers-reduced-motion`; focus is visible.
6. **Images are self-hosted** via `astro:assets`, never hotlinked; licence noted in
   `src/assets/LICENSES.md`.
7. **Small PRs.** One ticket per branch (`feat/<ticket-id>-<slug>`), tick the box in
   `docs/BACKLOG.md` in the same PR, explain what needs the owner.

## Before opening a PR

- `npm run build` and `npm run lint` pass.
- Screenshots at 390px and 1440px for pages you touched (use `playwright-cli` if installed:
  `playwright-cli open http://localhost:4321/ && playwright-cli screenshot`).
- For copy changes: run the `zwakke-taal-coach` and `copy-coach-assistent` skills over the
  rendered text and fix what they flag; for UI changes: run `web-design-guidelines` over the
  changed files.
- No `href="#"`, no `<button>` used as a link, no `lh3.googleusercontent.com`, no
  `tel:+31000000000`, none of the unverified claims listed in ticket R-05.

## Gotchas

- Astro's HTML compression drops the space between a line of text and an inline `<a>` that
  starts the next line ("in de<a>privacyverklaring</a>"). End the text line with `{' '}`.
- Page bodies use the components in `src/components/` and the semantic tokens in `DESIGN.md`;
  never the Stitch/Material names (`surface-container-low`, `primary-fixed`, `headline-md`).

## Layout

```
src/pages/        one .astro per page (index = hub, turncoaching, watersport,
                  turn-fotografie, over-ons, contact, …)
src/data/         offerings.ts (menu, footer, hub, contact subjects), offering-images.ts,
                  fotografie-manifest.json + fotografie-alt.json (photo pipeline)
src/components/   Header, Footer and shared components
src/layouts/      BaseLayout (head, header, main, footer)
src/styles/       global.css (imports theme.css), theme.css (Tailwind @theme tokens)
public/           favicon; robots.txt, media, downloads
docs/             plan, backlog, audit, owner input
docs/stitch-prototypes/   Google Stitch prototypes the site was exported
                  from; reference only, see ticket F-04
```
