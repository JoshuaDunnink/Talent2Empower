// Organisations Talent2Empower works with for begeleiding (confirmed by the owner, 24 September
// 2026). Summaries describe each partner from its own website; what the partnership involves
// is still owner input (docs/OWNER-INPUT.md, O-16). Pages pick partners by audience.
export type PartnerAudience = 'ouders' | 'scholen';

export interface Partner {
  name: string;
  url: string;
  /** The domain as shown in the link text. */
  domain: string;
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
    name: 'Dynamic-IQ',
    url: 'https://dynamic-iq.nl',
    domain: 'dynamic-iq.nl',
    summary:
      'Peergroepen voor hoogbegaafde en hoog intelligente kinderen van 2,5 tot 18 jaar, elke vrijdagmiddag in Zeewolde.',
    audiences: ['ouders'],
  },
  {
    name: 'CoFun',
    url: 'https://www.cofun.nl',
    domain: 'cofun.nl',
    summary:
      'Lespakket voor het basisonderwijs dat spelenderwijs de cognitieve en executieve functies van leerlingen versterkt.',
    audiences: ['scholen'],
  },
];

export const partnersFor = (audience: PartnerAudience) =>
  partners.filter((partner) => partner.audiences.includes(audience));
