// Alle teksten en gegevens van de site op één plek.
// Alles met "PLACEHOLDER" is nog niet definitief en moet nog vervangen worden.

export const contact = {
  // Adres: Google Maps / pedicure.nl
  street: 'Frenkelerf 12',
  city: '3263 EE Oud-Beijerland',
  mapsHref: 'https://maps.app.goo.gl/Te936jaGsS3joVcY8',
  hours: 'Behandeling en advies alleen op afspraak, ook ’s avonds.',
  phoneNote: 'Om rust tijdens de behandeling te bewaren, neem ik tijdens de massages geen telefoon aan.',
  // PLACEHOLDER: telefoonnummer, WhatsApp-nummer en e-mail niet gevonden
  phone: '06 12 34 56 78',
  phoneHref: 'tel:+31612345678',
  whatsappHref: 'https://wa.me/31612345678',
  email: 'info@dermasense.nl',
};

// Koppen ("title") zijn korte regels in kapitalen. Een woord tussen *sterretjes*
// wordt de grote, cursieve serif. "tagline" is het korte zinnetje dat de sectie
// inleidt (in plaats van een label boven de kop).

export const hero = {
  title: ['Met *gevoel*', 'voor de *huid*'],
};

export const contactIntro = {
  title: ['Afspraak', '*maken?*'],
  tagline: 'Of eerst een vraag? Stuur me gerust een berichtje.',
};

export const intro = {
  statement:
    'Ik werk bewust *hands-on*: geen apparatuur, geen microneedling, geen agressieve peelings of producten met allergenen.',
  emphasis: 'Ik heb te vaak gezien wat dat met de huidbarrière doet. Raakt die beschadigd, dan wordt je huid overgevoelig.',
};

export const treatmentsIntro = {
  title: ['Behandelingen', '*op maat*'],
  tagline: 'Ik zie en voel wat jouw huid nodig heeft én weet wat juist niet.',
  cta: 'Maak een afspraak',
};

export type Treatment = {
  slug: string;
  /** Naam op de kaart. */
  name: string;
  /** Eén korte regel voor de kaart. */
  short: string;
  /** Prijzen: per duur een regel. */
  prices: { label?: string; price: string }[];
  /** Kleine toelichting onder de prijs. */
  priceNote?: string;
};

export const treatments: Treatment[] = [
  {
    slug: 'gezichtsbehandeling',
    name: 'Gezichtsbehandeling',
    short: 'Verzorgend en huidverbeterend, met advies op maat.',
    prices: [{ label: '60 min.', price: '€ 75,-' }],
  },
  {
    slug: 'anti-stress-massage',
    name: 'Anti-stress massage',
    short: 'Een reset voor je zenuwstelsel.',
    prices: [
      { label: '30 min.', price: '€ 45,-' },
      { label: '45 min.', price: '€ 60,-' },
    ],
  },
  {
    slug: 'body-sugaring',
    name: 'Body Sugaring',
    short: 'Mild en pijnloos ontharen met suikerpasta.',
    prices: [{ price: 'vanaf € 15,-' }],
    priceNote: 'In combinatie met een behandeling',
  },
  {
    slug: 'pedicure',
    name: 'Pedicure',
    short: 'Alleen de voetzorg die nodig is.',
    prices: [{ label: 'max. 45 min.', price: '€ 45,-' }],
  },
];

// Praktisch: komt terug bij contact.
export const practical = [
  { title: 'Via WhatsApp', text: 'Afspraak maken gaat persoonlijk en snel.' },
  { title: 'Ook ’s avonds', text: 'Afspraken zijn ook ’s avonds mogelijk, behalve voor pedicure.' },
  {
    title: 'Stilte behandeling',
    text: 'Raak je snel overprikkeld, of wil je gewoon genieten in stilte? Vraag erom als je een afspraak maakt.',
  },
  { title: 'Salon aan huis', text: 'Gezellig, op de 1e verdieping en met het comfort van airco.' },
];

export const provoet = {
  name: 'ProVoet',
  member: '320846',
};

// Specialisaties: advies en preventie.
export const specialties = {
  title: ['Advies &', '*preventie*'],
  tagline: 'Mijn specialisaties, met meer dan 30 jaar ervaring.',
  items: [
    'Beschadigde *huidbarrière*',
    '*Oncologische* huidverzorging',
    'Preventie *huidkanker*',
    'De *overgevoelige* huid, zoals eczeem en rosacea',
  ],
};

export const brand = {
  title: ['Ik werk met', '*Dr. Baumann*'],
  tagline: 'Milde huidverzorging op *wetenschappelijke basis*',
  body:
    'Ook geschikt voor de overgevoelige huid, en tijdens en na oncologische behandelingen.',
  skinIdent: [
    'Huididentieke ingrediënten',
    'Vrij van parfum en conserveerstoffen (ook natuurlijke)',
    'Vrij van alle bekende cosmetische allergenen',
    'Vrij van minerale olie',
    'Vegan en PETA gecertificeerd',
    'Gegarandeerd vrij van microplastics',
  ],
};

export const about = {
  title: ['Aangenaam,', 'ik ben *Marleen*'],
  intro:
    'Aangenaam kennis te maken. Mijn naam is Marleen Hempel en ik heb sinds 1997 een salon voor huidverzorging in Oud-Beijerland.',
  quote: 'Een gezonde huid is een mooie, stralende huid.',
  facts: [
    { value: '30+', label: 'jaar ervaring' },
    { value: '2004', label: 'werk ik met Dr. Baumann' },
    // Lange waarde als laatste: op mobiel krijgt die een eigen rij.
    { value: 'Gediplomeerd', label: 'schoonheidsspecialist en pedicure' },
  ],
  pullQuote: 'Zelf werk ik nog altijd “gewoon” met mijn handen en zonder apparatuur. Een apparaat kan niet voelen en daar gaat het vaak mis.',
};
