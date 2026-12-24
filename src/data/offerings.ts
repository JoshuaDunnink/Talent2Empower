// The offerings under the Talent2Empower umbrella: one source for the menu, the home hub, the
// footer and the contact form. Adding an offering = one entry here + its page + a theme in
// src/styles/theme.css (DESIGN.md → Offerings and themes).

import { signUpCta } from './dynamic-iq';

export type ThemeId = 'begeleiding' | 'watersport' | 'fotografie';

export interface Link {
  href: string;
  label: string;
}

export interface Offering {
  id: ThemeId;
  /** Menu and card label. */
  label: string;
  /** Overview page of the offering. */
  href: string;
  /** One sentence for the home hub and the footer. */
  summary: string;
  /** Material Symbols icon for small placements. */
  icon: string;
  /** The offering's direct CTA: the same label everywhere for this offering. */
  cta: Link;
  /** Value of the "Waar gaat uw vraag over?" field on /contact/. Begeleiding has none: its
   *  sign-ups and questions go to Dynamic-IQ. */
  contactValue?: string;
  /** Sub-pages, shown in the menu under the offering. */
  children?: Link[];
}

export const offerings: Offering[] = [
  {
    id: 'begeleiding',
    label: 'Begeleiding',
    href: '/begeleiding/',
    summary:
      'Peergroepen voor hoogbegaafde en sensitieve kinderen, en ondersteuning voor scholen en sportverenigingen.',
    icon: 'psychology',
    cta: signUpCta,
    children: [
      { href: '/voor-ouders/', label: 'Voor ouders' },
      { href: '/voor-scholen/', label: 'Voor scholen' },
      { href: '/voor-sportverenigingen/', label: 'Voor sportverenigingen' },
      { href: '/cofun/', label: 'CoFun voor scholen' },
    ],
  },
  {
    id: 'watersport',
    label: 'Watersport',
    href: '/watersport/',
    summary: 'Windsurf- en wingfoillessen, voor beginners en voor wie verder wil.',
    icon: 'waves',
    cta: { href: '/contact/?voor=watersport', label: 'Vraag een les aan' },
    contactValue: 'watersport',
  },
  {
    id: 'fotografie',
    label: 'Fotografie',
    href: '/turn-fotografie/',
    summary:
      'Turnfotografie voor sporters en verenigingen: de sprong, de draai en de landing, vastgelegd.',
    icon: 'photo_camera',
    cta: { href: '/contact/?voor=fotografie', label: 'Plan een fotoshoot' },
    contactValue: 'fotografie',
  },
];

export const offeringById = (id: ThemeId) => offerings.find((o) => o.id === id)!;

/** Pages that are not an offering but belong in the main menu. */
export const generalLinks: Link[] = [
  { href: '/over-ons/', label: 'Over ons' },
  { href: '/kennisbank/', label: 'Kennisbank' },
];
