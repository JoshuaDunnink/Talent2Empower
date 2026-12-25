// The offerings under the Talent2Empower umbrella: one source for the menu, the home hub and the
// footer. Visitors choose by interest, so none of them leads. They stand on their own: coaching and fotografie are never sold as one package. Adding
// an offering = one entry here + its page + a theme in src/styles/theme.css (DESIGN.md → Offerings
// and themes).
export type ThemeId = 'turncoaching' | 'watersport' | 'fotografie';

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
  /** What the visitor is looking for: the card heading on the home page. */
  interest: string;
  /** One sentence for the home hub. */
  summary: string;
  /** Material Symbols icon for small placements. */
  icon: string;
  /** The offering's direct CTA: the same label everywhere for this offering. */
  cta: Link;
}

export const offerings: Offering[] = [
  {
    id: 'watersport',
    label: 'Watersport',
    href: '/watersport/',
    interest: 'Leren windsurfen of wingfoilen',
    summary: 'Windsurf- en wingfoillessen, voor beginners en voor wie verder wil.',
    icon: 'waves',
    cta: { href: '/contact/', label: 'Vraag een les aan' },
  },
  {
    id: 'turncoaching',
    label: 'Turncoaching',
    href: '/turncoaching/',
    interest: 'Coaching voor een turnselectie',
    summary: 'Coaching op maat voor de selectiegroep van uw turnvereniging.',
    icon: 'sports_gymnastics',
    cta: { href: '/contact/', label: 'Vraag coaching aan' },
  },
  {
    id: 'fotografie',
    label: 'Fotografie',
    href: '/turn-fotografie/',
    interest: 'Sport vastleggen op de foto',
    summary:
      'Turnfotografie voor sporters en verenigingen: de sprong, de draai en de landing, vastgelegd.',
    icon: 'photo_camera',
    cta: { href: '/contact/', label: 'Plan een fotoshoot' },
  },
];

export const offeringById = (id: ThemeId) => offerings.find((o) => o.id === id)!;
