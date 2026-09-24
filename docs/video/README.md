# Videoscripts Talent2Empower (ticket G-03)

Concepten voor de eerste Selling 7-video's. Ze komen uiteindelijk in de repo onder `docs/video/`
(G-03). Deze map staat bewust buiten de repo, tot de eigenaar de concepten heeft gezien.

| Bestand | Video | Selling 7-type | Pagina | Lengte |
| --- | --- | --- | --- | --- |
| `01-bio-begeleider.md` | Biovideo, sjabloon per begeleider, met drie korte fragmenten | Bio | `/over-ons/`, fragmenten op de doelgroeppagina's | rond 2 min; fragment 20–40 s |
| `02-landingspagina-contact.md` | „Wat gebeurt er na uw bericht?” | Landing page | `/contact/` | 1–1,5 min |
| `03-80-procent-video.md` | „Voor wie Talent2Empower werkt, en hoe” | 80% video | `/`, bovenaan | rond 5,5 min (max. 6) |
| `04-dienstvideo-coaching.md` | „Hoe werkt coaching voor hoogbegaafde kinderen?” | Product/service | `/voor-ouders/`, bij de hero | rond 4 min |

## Voordat er iets wordt opgenomen

- **Geen opname met [AANVULLEN] erin.** Elk script eindigt met een lijst open plekken. Een feit komt pas
  in de video als het in `docs/OWNER-INPUT.md` staat.
- **Laten toetsen.** Regels met „[AANVULLEN: laten toetsen door de begeleiders]” gaan over de
  ontwikkeling van het kind. Een begeleider leest ze na en past ze aan vóór de opname.
- **Goedkeuring.** De eigenaar keurt de montage goed voordat een video op de site komt, net als elke
  andere release (mandaat in `PLAN.md`).

## Volgorde van opnemen

1. **Biovideo's**, één per begeleider. Nodig: naam, rol, opleiding en ervaring (O-06). Deze gaan
   voor, omdat ze de gids een gezicht geven op Over ons en op elke doelgroeppagina.
2. **Contactvideo.** Nodig: de reactietermijn (O-02) en de kosten, duur en vorm van het
   kennismakingsgesprek (O-05). Neem hem op dezelfde dag op als de biovideo van dezelfde begeleider:
   zelfde plek, zelfde licht, zelfde kleding.
3. **80%-video.** Nodig: O-05, O-06 en O-07, en de eerlijke afbakening „voor wie niet”. Neem hem op als
   de pagina's af zijn, want de video laat ze zien in schermopnames.
4. **Dienstvideo coaching.** Nodig: prijsfactoren, tarief, duur, leeftijd en vergoeding (O-05). Zonder
   die feiten is dit geen volledige dienstvideo.

Later, niet in deze set: kostenvideo, „Wat is CoFun?”, „Coach-de-coach voor uw trainers”, een
klantreisvideo (alleen met een echte ouder die schriftelijk toestemt) en een Claims We Make-video (pas
als de claims zijn onderbouwd, O-01).

## Opnemen met weinig middelen

- **Camera:** een smartphone, horizontaal (16:9), met de achtercamera. 1080p is genoeg, bij 25 beelden
  per seconde. Zet de telefoon op een statief, met de lens op ooghoogte. Zet scherpte en belichting
  vast (op het scherm tikken en vasthouden).
- **Geluid gaat voor beeld.** Gebruik een clip-on microfoon (lavalier) aan de telefoon. Neem op in een
  stille ruimte met zachte materialen (gordijnen, een kleed, een boekenkast). Zet ventilatoren en
  meldingen uit, en sluit ramen. Neem 10 seconden stilte op; daarmee haalt de montagesoftware ruis weg.
- **Licht:** daglicht van voren of schuin opzij, nooit met het raam in de rug. Een bewolkte dag geeft
  zacht licht. Geen plafondlamp recht boven het hoofd.
- **Kleding en achtergrond:** effen kleding zonder logo's of fijne streepjes. Een rustige achtergrond met
  wat diepte. Geen dossiers, namen, agenda's of schermen met gegevens in beeld.
- **Tekst:** een autocue-app op een tablet vlak onder de lens, of per segment kort uit het hoofd. Neem
  per segment op, twee of drie keer. Begin en eindig elke take met twee seconden stilte, dan knipt het
  makkelijker. Kijk in de lens.
- **B-roll:** 5 tot 10 seconden per shot, vanaf statief of met een rustige beweging. Geen kinderen.
- **Montage:** eenvoudige montagesoftware is genoeg. Gebruik in elke video dezelfde logobumper en
  dezelfde naambalk. Wilt u muziek, gebruik dan rustige, rechtenvrije muziek, zacht onder de teaser en
  de outro. Leg de licentie vast in `src/assets/LICENSES.md`, net als bij de foto's (O-08).
- **Export:** MP4 (H.264-video, AAC-audio), 1080p. Maak ook een posterbeeld (JPG of WebP) met de
  begeleider in beeld.
- **Ondertiteling:** Nederlandse ondertitels als apart WebVTT-bestand (`.vtt`). Veel mensen kijken
  zonder geluid, en ondertitels zijn nodig voor toegankelijkheid. Alles wat als tekst in beeld staat,
  wordt ook uitgesproken.

## Toestemming en privacy

- **Begeleiders:** schriftelijke toestemming voor het gebruik van beeld, stem en naam op de site. Leg
  vast waar de video komt. Trekt iemand de toestemming in, dan gaat de video offline.
- **Kinderen:** niet in beeld, ook niet van achteren, en geen stemmen van kinderen. Alleen met
  schriftelijke toestemming van de ouder(s) of verzorger(s) met gezag – en voor deze vier video's is dat
  niet nodig. Ook geen tekeningen, schriften of werk met namen van kinderen in beeld.
- **Verhalen:** geen verhaal over een kind, gezin, school of club dat iemand kan herkennen.
- **Scholen en clubs:** filmen in een klaslokaal of op een sportveld alleen met toestemming van de
  school of club, en zonder herkenbare logo's.
- **Schermopnames:** alleen met testgegevens (zoals `naam@voorbeeld.nl`), niet echt versturen, en geen
  [AANVULLEN] in beeld.
- **Bewaren:** [AANVULLEN: waar de eigenaar de toestemmingsformulieren bewaart].

## Waar elke video komt

| Video | Pagina | Plaats | Knop bij de video |
| --- | --- | --- | --- |
| Biovideo, volledig | `/over-ons/` | Sectie „Wie u begeleidt”, bij de kaart van de begeleider | „Plan een kennismakingsgesprek” → `/contact/` |
| Biofragment ouders | `/voor-ouders/` | Blok „Wie uw kind begeleidt” | „Plan een kennismakingsgesprek” → `/contact/?voor=ouders` |
| Biofragment scholen | `/voor-scholen/` | Gidsblok | „Plan een adviesgesprek voor uw school” → `/contact/?voor=scholen` |
| Biofragment sport | `/voor-sportverenigingen/` | Gidsblok | „Plan een gesprek over uw trainers” → `/contact/?voor=sport` |
| Contactvideo | `/contact/` | Linkerkolom, boven „Wat gebeurt er na uw bericht?” | Het formulier, „Bericht versturen” |
| 80%-video | `/` | In de hero, op de plek van de foto (of direct onder de hero) | „Plan een kennismakingsgesprek” → `/contact/?voor=ouders` |
| Dienstvideo coaching | `/voor-ouders/` | In de hero, op de plek van de foto (of direct onder de hero) | „Plan een kennismakingsgesprek” en „Download de checklist” |

Een eindkaart in een video is niet klikbaar. De knop staat daarom altijd ook op de pagina, bij de video.

## Privacyvriendelijk insluiten

Geen autoplay, geen analytics (O-10) en geen verzoek naar een ander bedrijf voordat de bezoeker zelf op
afspelen klikt. De Selling 7-checklist raadt hosting met analytics aan, zoals Vidyard of Wistia. Daar
wijken we bewust van af, omdat de site geen analytics gebruikt.

### Voorkeur: zelf hosten (MP4)

Zet de bestanden in `public/video/`. Astro kopieert die map ongewijzigd naar de webroot.

```html
<video controls preload="none" playsinline width="1280" height="720"
       poster="/video/contact-poster.jpg" aria-label="Video: wat gebeurt er na uw bericht?">
  <source src="/video/contact.mp4" type="video/mp4">
  <track kind="captions" src="/video/contact.nl.vtt" srclang="nl" label="Nederlands" default>
</video>
```

- `preload="none"`: de browser laadt alleen het posterbeeld, en de video pas als de bezoeker op
  afspelen klikt. Dat is goed voor de laadtijd (G-05).
- Geef de video `width: 100%; height: auto;` in CSS. Samen met `width` en `height` voorkomt dat
  verspringende inhoud.
- De site stuurt de header `X-Content-Type-Options: nosniff`. Zet daarom de juiste bestandstypen in
  `public/.htaccess`, anders laden de ondertitels misschien niet:
  `AddType video/mp4 .mp4` en `AddType text/vtt .vtt`.
- Voeg in `.htaccess` een cacheregel voor `/video/` toe, zoals er nu een is voor `/_assets/`. Geef een
  nieuwe versie van een video dan ook een nieuwe bestandsnaam.
- Controleer na het uploaden of de video direct start en of doorspoelen werkt.
- Controleer de opslag en het dataverkeer van het hostingpakket: [AANVULLEN: limieten van het
  Strato-pakket].
- Er gaat geen verzoek naar een ander bedrijf, dus de privacyverklaring hoeft niets over video te
  zeggen.

### Alternatief: youtube-nocookie, pas laden na een klik

Upload de video als „niet vermeld”. Toon eerst alleen het posterbeeld met een afspeelknop, en laad de
iframe van `youtube-nocookie.com` pas na een klik:

```html
<div class="video-facade" data-youtube-id="[AANVULLEN: video-id]">
  <button type="button" aria-label="Video afspelen: wat gebeurt er na uw bericht? De video laadt via YouTube.">
    <img src="/video/contact-poster.jpg" alt="" width="1280" height="720" loading="lazy">
  </button>
</div>
<p class="text-small">Als u op afspelen klikt, laadt de video via YouTube.</p>
<script>
  document.querySelectorAll('[data-youtube-id]').forEach((el) => {
    const button = el.querySelector('button');
    button.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${el.dataset.youtubeId}?autoplay=1&rel=0`;
      iframe.title = button.getAttribute('aria-label');
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.width = '1280';
      iframe.height = '720';
      el.replaceChildren(iframe);
    }, { once: true });
  });
</script>
```

- Voor de klik gaat er niets naar YouTube. Na de klik wel, ook bij youtube-nocookie. Zet dat in de
  privacyverklaring (O-03).
- Upload een eigen ondertitelbestand bij YouTube; automatische ondertitels zijn niet goed genoeg.
- De site heeft nu geen Content-Security-Policy. Komt die er, zet dan `https://www.youtube-nocookie.com`
  in `frame-src`.

### Voor alle video's

- De tekst op de pagina blijft staan. De video is een extra, geen vervanging. Zo mist wie niet kijkt
  niets, en blijft de pagina vindbaar.
- Wilt u de video vindbaar maken in Google, voeg dan `VideoObject`-gegevens toe (naam, beschrijving,
  posterbeeld, uploaddatum, duur en de url van het bestand).

## Gebruik na het eerste contact

- Biovideo: de link gaat mee in de eerste e-mail aan een ouder, school of club, vóór het
  kennismakingsgesprek.
- Contactvideo: staat op de pagina waar de bezoeker het formulier invult.
- 80%-video: de link gaat mee als iemand vraagt of Talent2Empower bij zijn vraag past.
- Dienstvideo coaching: de link gaat mee na de eerste reactie op een bericht van een ouder.

## Controle op de scripts

Gesproken tekst geteld zonder de nog in te vullen feiten, bij ongeveer 140 woorden per minuut. Alle
vier de scripts zijn ook nagelopen op het lange streepje, de verboden woorden uit `TONE-OF-VOICE.md`
en zinnen van meer dan 25 woorden: niets gevonden.

| Script | Gesproken woorden | Zonder feiten | Met feiten (schatting) | Doel |
| --- | --- | --- | --- | --- |
| Bio (volledig, één doelgroepregel) | ongeveer 170 | rond 1:10 | rond 2:00 | kort |
| Biofragment (per doelgroep) | ongeveer 30 | rond 0:15 | rond 0:25 | 20–40 s |
| Contact | ongeveer 190 | rond 1:20 | rond 1:25 | 1–1,5 min |
| 80%-video | ongeveer 600 | rond 4:20 | rond 5:25 | 2–6 min |
| Coaching | ongeveer 450 | rond 3:15 | rond 4:00 | 2–6 min |
