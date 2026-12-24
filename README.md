# Talent2Empower

Website voor Talent2Empower: begeleiding voor hoogbegaafde en sensitieve kinderen, en
programma's voor scholen en sportverenigingen. Gebouwd met [Astro](https://astro.build) en
Tailwind CSS, statische output, gehost op Strato.

---

## Aan de slag

### Vereisten

- **Node.js** 22.12 of hoger
- **npm** 10 of hoger

### Installatie

```bash
npm ci
```

### Scripts

| Commando          | Beschrijving                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Lokale ontwikkelserver op `localhost:4321` |
| `npm run build`   | Productiebuild in `dist/`                  |
| `npm run preview` | De productiebuild lokaal bekijken          |
| `npm run lint`    | Controleert de opmaak met Prettier         |
| `npm run format`  | Zet de opmaak recht met Prettier           |

Met `make` kan het ook: `make dev`, `make build`, `make preview`, `make lint`, `make format`,
`make clean`. `make deploy` en `make release` uploaden naar Strato en zijn alleen voor de
eigenaar.

---

## Projectstructuur

```
Talent2Empower/
├── public/               # Bestanden die ongewijzigd in de webroot komen (favicon, .htaccess)
├── src/
│   ├── components/       # Header, Footer en gedeelde componenten
│   ├── layouts/          # BaseLayout (head, header, main, footer)
│   ├── pages/            # Eén .astro-bestand per pagina
│   └── styles/           # global.css en theme.css (Tailwind-tokens)
├── docs/                 # Audit, plan, backlog, owner input, Stitch-prototypes (referentie)
├── astro.config.mjs
├── deploy.sh             # SFTP-deploy (lftp), alleen voor de eigenaar
└── Makefile
```

`docs/BACKLOG.md` bevat het werk in volgorde, `docs/PLAN.md` de strategie erachter en
`docs/OWNER-INPUT.md` de feiten die de eigenaar heeft bevestigd. `CLAUDE.md` bevat de
werkregels voor elke wijziging.

---

## Productiebuild

```bash
npm run build
```

De output staat in `dist/` (niet in git). Die map gaat naar de webroot op Strato.

---

## Deployen naar Strato

Alleen de eigenaar deployt, en alleen na akkoord op de release.

### Met npm run deploy (Windows)

```bash
cp .env.example .env   # vul de SFTP-gegevens en FTP_HOSTKEY in; .env staat nooit in git
npm run release        # build + deploy (of: npm run deploy voor een bestaande build)
```

`scripts/deploy.mjs` synchroniseert `dist/` met WinSCP (`winget install WinSCP.WinSCP`). Het
script weigert te draaien zonder vastgepinde hostsleutel (`FTP_HOSTKEY`); de foutmelding legt uit
hoe u de vingerafdruk ophaalt en controleert.

### Met deploy.sh (Linux, macOS, WSL)

```bash
cp .env.example .env   # vul de SFTP-gegevens in; .env staat nooit in git
make deploy
```

`deploy.sh` vereist `lftp` en een **vastgepinde hostsleutel** in `~/.ssh/known_hosts`. Een
onbekende sleutel wordt nooit automatisch geaccepteerd; het script legt uit hoe u de
vingerafdruk controleert en toevoegt.

### Met een SFTP-programma

1. Verbind met `5019631714.ssh.w2.strato.hosting` via SFTP en controleer de vingerafdruk.
2. Upload de inhoud van `dist/` naar `/talent2empower/`, inclusief `.htaccess`.

`public/.htaccess` dwingt HTTPS af, zet beveiligingsheaders (HSTS, `nosniff`,
`Referrer-Policy`) en laat de gehashte bestanden in `/_assets/` een jaar cachen.

---

## Contactformulier

Het formulier op `/contact` post naar `public/contact.php` (komt mee in `dist/`). Het script
controleert de velden, weert spam met een verborgen veld en een minimale invultijd, verstuurt
het bericht met PHP `mail()` naar `info@talent2empower.nl` en stuurt de bezoeker door naar
`/contact/bedankt/`. Er wordt niets op de server opgeslagen.

Na elke deploy met een formulierwijziging:

1. Verstuur een testbericht via de live site en controleer dat het in de inbox aankomt (ook
   de map ongewenste e-mail).
2. Komt er niets aan, controleer dan in het Strato-klantenpaneel of PHP-mail aan staat. Is
   `mail()` uitgeschakeld, vervang dan de `mail()`-aanroep door verzending via de SMTP-server
   van Strato (bijvoorbeeld met PHPMailer), met de inloggegevens buiten de webroot en nooit
   in git.

---

## Leadmagneten

De checklist voor ouders (`/checklist-ouders/`) is een pdf in
`public/downloads/checklist-signalen-hoogbegaafd-kind.pdf`. De bron is
`docs/leadmagnets/checklist-ouders.html`. Na een wijziging in de bron maakt u de pdf opnieuw,
bijvoorbeeld met Playwright (`page.pdf({ format: 'A4', printBackground: true })`) of door de
html in Chrome te openen en als pdf af te drukken (marges: geen, achtergrondafbeeldingen: aan).

Het formulier op de landingspagina post naar `contact.php` met `download=checklist-ouders`; een
nieuwe leadmagneet krijgt een regel in `DOWNLOADS` in `public/contact.php`.

---

## Kennisbank

Artikelen staan als Markdown in `src/content/artikelen/` (frontmatter: `title`, `description`,
`audience`, `author`, `date`, `draft`). Een artikel met `draft: true` verschijnt alleen in
`npm run dev` en in een reviewbuild:

```bash
PUBLIC_SHOW_DRAFTS=true npm run build
```

Deploy nooit een reviewbuild. Publiceren: zet `draft: false` en vul `date` in met de echte
publicatiedatum. Artikelen die naar elkaar linken, publiceert u samen; een link naar een
concept geeft op de live site een 404. Pas dan komt het artikel in de sitemap, de RSS-feed
(`/kennisbank/rss.xml`) en de gestructureerde data.

---

## Film op de homepagina

`motion/render.sh` maakt de film opnieuw uit `motion/hero-film/` (HyperFrames en ffmpeg, lokaal).

---

## Fotografie

De foto's op `/turn-fotografie/` komen uit Google Drive:

```bash
npm run photos   # rclone sync van gdrive-t2e naar .photos-src/, daarna build-photos.mjs
```

`scripts/build-photos.mjs` maakt verkleinde WebP-versies met watermerk in `public/fotografie/`
en schrijft `src/data/fotografie-manifest.json`. De originelen blijven in `.photos-src/` (niet
in git). Zonder rclone kan het ook: `PHOTOS_SRC=pad/naar/map npm run photos:build`.

---

## Omgevingsvariabelen

Kopieer `.env.example` naar `.env` en vul uw gegevens in.

| Variabele        | Beschrijving                                   |
| ---------------- | ---------------------------------------------- |
| `FTP_HOST`       | 5019631714.ssh.w2.strato.hosting               |
| `FTP_USER`       | SFTP-gebruikersnaam                            |
| `FTP_PASS`       | SFTP-wachtwoord                                |
| `FTP_REMOTE_DIR` | Webroot (standaard: `/talent2empower/`)        |
| `SITE_URL`       | Publieke URL van de site                       |
| `FTP_HOSTKEY`    | Vingerafdruk van de SSH-hostsleutel van Strato |

---

## Ontwerp

De site gebruikt een verfijnde versie van het **Vibrant Kinetic**-ontwerp: teal `#006b5b` als
merkkleur, oranje `#a33800` als actiekleur, Epilogue voor koppen en Plus Jakarta Sans voor
tekst. De richting staat in `docs/PLAN.md`; de definitieve regels komen in `DESIGN.md`
(ticket D-01).

---

## Licentie

© 2026 Talent2Empower. Alle rechten voorbehouden.
