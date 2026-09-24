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
| O-04 | Form handling | **(a) PHP mailer on Strato** (`public/contact.php`), the backlog default. | Default. |
| O-05 | Offer facts | Unknown. Services named on the current site (individuele coaching, peergroepen, CoFun, professionalisering van leerkrachten, coach-de-coach) may be named; ages, locations, duration, prices, vergoeding and IQ-test requirement stay `[AANVULLEN]`. | Service names only. |
| O-06 | People | Unknown. Guide blocks use `[AANVULLEN]` for name, role, training and photo. | No. |
| O-07 | Sports | Unknown. Sports, age groups and certification stay `[AANVULLEN]`. | No. |
| O-08 | Photography | **Approved:** neutral licensed stock photos **without children, logos or text** until real photos exist. Licences are recorded in `src/assets/LICENSES.md`. | Decision confirmed by the repository owner. |
| O-09 | BrandScript | Use the draft in `PLAN.md` as the working version; every `[AANVULLEN]` in it stays open. | No. |
| O-10 | Analytics | **None.** F-05 is dropped until the owner asks for it. | Default. |

## How to update this file

Replace a row's decision with the real answer, set "Confirmed fact?" to **Yes** with the date,
and mention the ticket that should pick it up. Tickets that quote a fact link to this file.
