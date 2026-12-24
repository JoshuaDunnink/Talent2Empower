// Dynamic-IQ (dynamic-iq.nl) is where the begeleiding takes place and where people sign up.
// This site shows the work and sends visitors there; it takes no sign-ups for begeleiding.
// Every fact below was read from dynamic-iq.nl on 24 December 2026. When that site changes,
// change it here only: all pages read from this file.
const site = 'https://dynamic-iq.nl';

export const dynamicIq = {
  name: 'Dynamic-IQ',
  site,
  signUpUrl: `${site}/#aanmelden`,
  contactUrl: `${site}/#contact`,
  pricesUrl: `${site}/#kosten`,
  aboutUrl: `${site}/#over-ons`,
  location: 'Gildenveld 26A, Zeewolde',
  ages: '2,5 tot 18 jaar',
  priceFrom: '€ 125',
} as const;

/** The one direct CTA for begeleiding, and the softer one for questions. */
export const signUpCta = { href: dynamicIq.signUpUrl, label: 'Meld uw kind aan' };
export const questionCta = { href: dynamicIq.contactUrl, label: 'Stel uw vraag' };

export const peerGroups = [
  { name: 'Jonge ontdekkers', ages: '2,5 tot 4 jaar', time: '13.00 uur' },
  { name: 'Onderzoekers', ages: '4 tot 6 jaar', time: '14.00 uur' },
  { name: 'Bouwers', ages: '6 tot 9 jaar', time: '15.00 uur' },
  { name: 'Denkers', ages: '9 tot 12 jaar', time: '16.00 uur' },
  { name: 'Makers', ages: 'vanaf 12 jaar', time: '17.00 uur, bij voldoende aanmeldingen' },
];

/** One hour, in order. */
export const sessionParts = [
  {
    title: 'Inloop',
    minutes: 10,
    text: 'Landen in de groep, met een korte puzzel of een raadsel.',
  },
  {
    title: 'Denkwerk',
    minutes: 30,
    text: 'Samen een lastig vraagstuk uitzoeken: ontwerpen, logica, techniek of geheimschrift.',
  },
  {
    title: 'Delen',
    minutes: 10,
    text: 'Oplossingen en manieren van denken met elkaar vergelijken.',
  },
  {
    title: 'Terugkijken',
    minutes: 10,
    text: 'Wat was moeilijk, en hoe ging uw kind daarmee om?',
  },
];

export const packages = [
  { name: 'Alleen de peergroep', price: '€ 125' },
  { name: 'Met korte terugkoppeling', price: '€ 175' },
  { name: 'Met uitgebreid verslag', price: '€ 275' },
];
