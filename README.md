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

### Met deploy.sh

```bash
cp .env.example .env   # vul de SFTP-gegevens in; .env staat nooit in git
make deploy
```

`deploy.sh` vereist `lftp` en een **vastgepinde hostsleutel** in `~/.ssh/known_hosts`. Een
onbekende sleutel wordt nooit automatisch geaccepteerd; het script legt uit hoe u de
vingerafdruk controleert en toevoegt.

### Met een SFTP-programma

1. Verbind met `5019631714.ssh.w2.strato.hosting` via SFTP en controleer de vingerafdruk.
2. Upload de inhoud van `dist/` naar `/httpdocs/`, inclusief `.htaccess`.

`public/.htaccess` dwingt HTTPS af, zet beveiligingsheaders (HSTS, `nosniff`,
`Referrer-Policy`) en laat de gehashte bestanden in `/_assets/` een jaar cachen.

---

## Omgevingsvariabelen

Kopieer `.env.example` naar `.env` en vul uw gegevens in.

| Variabele        | Beschrijving                      |
| ---------------- | --------------------------------- |
| `FTP_HOST`       | 5019631714.ssh.w2.strato.hosting  |
| `FTP_USER`       | SFTP-gebruikersnaam               |
| `FTP_PASS`       | SFTP-wachtwoord                   |
| `FTP_REMOTE_DIR` | Webroot (standaard: `/httpdocs/`) |
| `SITE_URL`       | Publieke URL van de site          |

---

## Ontwerp

De site gebruikt een verfijnde versie van het **Vibrant Kinetic**-ontwerp: teal `#006b5b` als
merkkleur, oranje `#a33800` als actiekleur, Epilogue voor koppen en Plus Jakarta Sans voor
tekst. De richting staat in `docs/PLAN.md`; de definitieve regels komen in `DESIGN.md`
(ticket D-01).

---

## Licentie

© 2026 Talent2Empower. Alle rechten voorbehouden.
