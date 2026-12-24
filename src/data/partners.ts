// Organisations Talent2Empower works with for begeleiding, besides Dynamic-IQ, which has its own
// data file (dynamic-iq.ts) because the begeleiding takes place there (confirmed by the owner, 24 September
// 2026). Summaries describe each partner from its own website; what the partnership involves
// is still owner input (docs/OWNER-INPUT.md, O-16). Pages pick partners by audience.
export type PartnerAudience = 'ouders' | 'scholen';

export interface Partner {
  name: string;
  url: string;
  /** The domain as shown in the link text. */
  domain: string;
  /** Our own page about this partner, when there is one: cards and footer link there first. */
  page?: string;
  summary: string;
  audiences: PartnerAudience[];
}

export const partners: Partner[] = [
  {
    name: 'De Interactie',
    url: 'https://www.deinteractie.nl',
    domain: 'deinteractie.nl',
    summary:
      'Expertisecentrum hoogbegaafdheid in Zeewolde: begeleiding van kinderen, individueel en in groepen, en intelligentieonderzoek, ook met dynamic assessment.',
    audiences: ['ouders', 'scholen'],
  },
  {
    name: 'CoFun',
    url: 'https://www.cofun.nl',
    domain: 'cofun.nl',
    // cofun.nl has an expired certificate since 7 September 2026 (checked 24 December 2026), so
    // a direct link opens on a browser warning. /cofun/ explains the lespakket and links on.
    page: '/cofun/',
    summary:
      'Lespakket voor het basisonderwijs dat spelenderwijs de cognitieve en executieve functies van leerlingen versterkt.',
    audiences: ['scholen'],
  },
];

export const partnersFor = (audience: PartnerAudience) =>
  partners.filter((partner) => partner.audiences.includes(audience));
