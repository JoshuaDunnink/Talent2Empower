# Owner input

Facts and decisions from Talent2Empower that tickets in [`BACKLOG.md`](BACKLOG.md) may quote.
Anything not listed here as **confirmed** is unconfirmed and must stay `[AANVULLEN: ...]` in
the copy.

## Status (24 september 2026)

The repository owner chose **safe defaults** for Sprint 0 instead of supplying facts. That
means: nothing below is a confirmed fact about the business yet, only a working decision. The
O-tickets stay open until the owner replaces a default with a real answer.

| Ticket | Question | Current decision | Confirmed fact? |
| --- | --- | --- | --- |
| O-01 | Claims and testimonial | **Remove all**: 15+ jaar, 500+ gezinnen, 40+ partnerscholen, 100% maatwerk, 94% (ouders), 94% effectiviteit (scholen), 90+ per jaar, +25% ledenbehoud, badges "Bewezen impact", "Expert status", "Certificering & status", the guarantee "de kwaliteit en de grip te garanderen", and the testimonial "Marije de V." | No. Re-add a claim only with a source (what, when, by whom) recorded here. |
| O-02 | Contact details | Keep `info@talent2empower.nl` (already on the site). Remove the phone number (`tel:+31000000000` is a placeholder) and the social icons. Working area, response time and KvK: `[AANVULLEN]`. | E-mail only (already published by the owner). |
| O-03 | Privacy statement and terms | Draft both pages with the standard structure and `[AANVULLEN]` for company facts; mark them "concept, laten toetsen" until the owner approves the text. | No. |
| O-04 | Form handling | **E-mail links instead of a form.** The live package serves static files only: PHP returns 403 and `.htaccess` is ignored (checked 24 December 2026). The PHP handler waits in `server/`. | Fact, checked live. |
| O-05 | Offer facts | Unknown. Services named on the current site (individuele coaching, peergroepen, CoFun, professionalisering van leerkrachten, coach-de-coach) may be named; ages, locations, duration, prices, vergoeding and IQ-test requirement stay `[AANVULLEN]`. | Service names only. |
| O-06 | People | Unknown. Guide blocks use `[AANVULLEN]` for name, role, training and photo. | No. |
| O-07 | Sports | Unknown. Sports, age groups and certification stay `[AANVULLEN]`. | No. |
| O-08 | Photography | **Approved:** neutral licensed stock photos **without children, logos or text** until real photos exist. Licences are recorded in `src/assets/LICENSES.md`. | Decision confirmed by the repository owner. |
| O-09 | BrandScript | Use the draft in `PLAN.md` as the working version; every `[AANVULLEN]` in it stays open. | No. |
| O-10 | Analytics | **None.** F-05 is dropped until the owner asks for it. | Default. |
| O-11 | Facts from the live watersport and fotografie pages (branch `new_additions`) | Kept where they describe the offer (the two sports, "voor beginners en gevorderden", the three photo packages with "90 minuten", "15 bewerkte foto's", "social media kit", the watermark and "op aanvraag"). **Not used until confirmed:** the address "Muiderweg 57, Zeewolde", "binnen 24 uur" reactie, "gecertificeerde instructeurs", "high-end gear", "protocol gestuurde veiligheid", "100% focus", "meest gekozen", "wetenschappelijk onderbouwd". Confirm each, then the copy can quote it. | Partly: the owner published them on the live site, but they were not checked. |
| O-12 | Consent for portfolio photos | The two live portfolio photos show recognisable minors (one face) and the club shirt of GV De Zeesterren. They stay in the portfolio because the owner published them, but only a photo without recognisable children is used as hero or on the home page. **Needed:** written consent of a parent for every photo with a recognisable minor, and permission of the club for its name and logo, before new photos go live. | No. |
| O-13 | Watersport facts | Location or spots, season and lesson times, minimum age, swimming requirement, gear provided, instructor name and certification, safety agreements, price, group lessons: all `[AANVULLEN]` on `/watersport/`. | No. |
| O-14 | Fotografie facts | Prices per package, what a Wedstrijdverslaglegging includes, delivery method and term, usage rights, working area and travel costs, how consent is recorded: all `[AANVULLEN]` on `/turn-fotografie/`. | No. |
| O-15 | Watersport photos | The live images are 512px AI renders. **Default:** licensed stock photos of adults (no children, no readable logos) until real lesson photos exist; recorded in `src/assets/LICENSES.md`. | Photos to be chosen by the owner. |
| O-16 | Partners for begeleiding | **Confirmed by the owner (24 September 2026):** Talent2Empower works with De Interactie (deinteractie.nl), CoFun (cofun.nl) and Dynamic-IQ (dynamic-iq.nl). Shown as text cards with a one-line description taken from each partner's own site (`src/data/partners.ts`). **Open:** what each partnership involves (referral, joint guidance, CoFun implementation); whether the peergroepen on /voor-ouders/ are the Dynamic-IQ peergroepen; how Dynamic-IQ writes its name; permission to show partner logos. **Note:** cofun.nl has an expired TLS certificate (24 September 2026), so visitors get a browser warning when they follow the link. | Partnerships yes; details no. |

## Update 24 December 2026

This section wins where it differs from the table above.

**Confirmed by the owner**

| Fact | Value |
| --- | --- |
| Person | Tifène van Zanten, with the portrait that is also on dynamic-iq.nl |
| Address and KvK | Muiderweg 57, Zeewolde; 96595272 |
| Form messages | info@talent2empower.nl |
| Prices for watersport and fotografie | In overleg |
| Testimonials | None |
| Begeleiding | Dynamic-IQ is where it really takes place. This site shows the work and sends people to dynamic-iq.nl to sign up |
| Personal contact | Only for watersport and turnfotografie |
| Numbers | Default numbers are fine, as long as they promise nothing |
| Session photos of Dynamic-IQ | Stay on dynamic-iq.nl only; never use them on this site (the portrait of Tifène is the exception) |

**Taken from dynamic-iq.nl (24 December 2026), kept in `src/data/dynamic-iq.ts`:** groups, ages,
times, location, prices, the shape of a session, the kennismaking of 30 to 60 minutes, funding
routes. Dynamic-IQ offers peergroepen only, so individuele coaching is no longer offered here.

**Default numbers, chosen by the web team, not yet checked by the owner**

| Where | Default |
| --- | --- |
| Watersport | From about 8 years; 1 to 4 people; about 2 hours; May to September; around Zeewolde; swimming diplomas A and B as a guideline |
| Fotografie | Delivery in about 2 to 3 weeks; Zeewolde and surroundings; "ongeveer" 90 minutes and 15 photos |
| Sportverenigingen | Youth members of 4 to 18 |
| Reply time | "Meestal binnen enkele werkdagen" |
| Voorwaarden (concept) | Proposal valid 14 days; payment within 14 days; free cancellation until 48 hours before |
| Privacy (concept) | Messages 12 months; lesson and shoot data 2 years; invoices 7 years |

**Still open:** approval of the two legal pages, O-12 (parental consent for recognisable minors),
certification of the instructor (not mentioned on the site).

## Update 25 December 2026

This section wins over everything above, including O-16 and the Begeleiding row.

| Fact | Value |
| --- | --- |
| Core offer | Turncoaching: Tifène is a gymnastics coach |
| Education | ALO Amsterdam, specialised in gymnastics, finished in 2015. Also a PABO degree (year not given, so not on the site) |
| Windsurfing | Windsurf instructor from 2012 till 2017. No certificate was mentioned, and wingfoil teaching experience was not stated |
| Teaching | PE teacher since January 2016, class teacher since 2017; both roles at a primary school in Zeewolde since August 2021 (LinkedIn screenshot from the owner). Schools and the surf school are not named on the site |
| Who the coaching is for | Mostly girls and young women; boys are welcome |
| Watersport | Stays (confirmed) |
| Home page | Generic: no offering leads, because visitors also come from CoFun and Dynamic-IQ |
| Privacy and terms | Accepted as generic wording; "Concept" note removed. No legal review |
| Portfolio photos | Consent confirmed for the gymnast photo and the GV De Zeesterren photo; may be replaced later |
| Coaching photo | None yet; the hall photos stay stock |
| Selection groups | Tifène can teach the selection class, comes to the club and tailors the coaching for that class |
| Fotografie | Separate from the coaching |
| Dynamic-IQ | A completely separate branch that belongs more with CoFun and De Interactie. Not an offer of this site; one referral on /over-ons/ |

**Not answered, so the site says "in overleg" or nothing:** trainer licences, level, apparatus, age, duration, price of the
coaching. The club photo of
GV De Zeesterren is not used for the coaching, because it would suggest that the club is a client.

## How to update this file

Replace a row's decision with the real answer, set "Confirmed fact?" to **Yes** with the date,
and mention the ticket that should pick it up. Tickets that quote a fact link to this file.
