// Alle teksten en gegevens van de site op één plek.
// Alles met "PLACEHOLDER" is nog niet definitief en moet nog vervangen worden.

export const contact = {
  // Adres: Google Maps / pedicure.nl
  street: 'Frenkelerf 12',
  city: '3263 EE Oud-Beijerland',
  mapsHref: 'https://maps.app.goo.gl/Te936jaGsS3joVcY8',
  hours: 'Behandeling en advies alleen volgens afspraak.',
  phoneNote: 'Om rust tijdens de behandeling te bewaren, neem ik tijdens de massages geen telefoon aan.',
  // PLACEHOLDER: telefoonnummer, WhatsApp-nummer en e-mail niet gevonden
  phone: '06 12 34 56 78',
  phoneHref: 'tel:+31612345678',
  whatsappHref: 'https://wa.me/31612345678',
  email: 'info@dermasense.nl',
};

export const hero = {
  // Elke regel staat op een eigen regel; de laatste in de accentkleur.
  title: ['Jouw huid', 'in goede', 'handen'],
  intro: 'Bionome huidverzorging op maat, in Oud-Beijerland.',
};

export const intro = {
  statement:
    'Ik werk bewust, uitsluitend *met mijn handen*, zonder apparaten en zonder naalden en agressieve peelings.',
  emphasis: 'Een apparaat kan niet voelen, dat maakt het merkbare verschil.',
};

export const reasons = {
  title: 'Een gezonde huid is een *mooie huid* en cruciaal voor je algehele gezondheid',
  lead: 'Het verzorgen, beschermen en gezond houden van de huid is van groot belang, omdat:',
  items: [
    // Het woord tussen *sterretjes* is het kernwoord van de reden.
    'De huid een essentieel onderdeel is van ons *immuunsysteem*.',
    'De bacterieflora en de *huidbarrière* nuttig en belangrijk zijn.',
    'De celreserves van de huid *beperkt* zijn.',
  ],
};

export const treatmentsIntro = {
  // Ook Body Sugaring staat erbij, dus niet alleen gezichtsbehandelingen.
  title: 'Behandelingen',
  subtitle: 'De natuurlijke schoonheid van de producten van Dr. Baumann',
  lead: 'Ik zie en voel wat jouw huid nodig heeft én weet wat juist niet.',
  cta: 'Plan je kennismaking',
};

type Treatment = {
  name: string;
  subtitle?: string;
  description: string;
  note?: string;
  duration?: string;
  price?: string;
};

// Behandelingen in groepen, elk met een eigen label boven de lijst.
// De nummering loopt door over de groepen heen (01–05).
export const treatmentGroups: { label: string; items: Treatment[] }[] = [
  {
    label: 'Huidverzorging',
    items: [
      {
        name: 'Kennismaking',
        subtitle: 'Huidanalyse en gezichtsbehandeling Compact',
        description: 'We bekijken samen je huid en wat ze nodig heeft, gevolgd door een korte behandeling.',
        note: 'Eenmalig te boeken voor nieuwe klanten',
        duration: 'ca. 45 min',
        // PLACEHOLDER: prijs
        price: '€ 00,-',
      },
      {
        name: 'Balans',
        subtitle: 'Gezichtsbehandeling met massage',
        description: 'Reiniging en voeding, geheel aangepast aan de huidconditie van het moment.',
        duration: 'ca. 60 min',
        // PLACEHOLDER: prijs
        price: '€ 00,-',
      },
      {
        name: 'Body Sugaring',
        subtitle: 'Ontharen met suikerpasta',
        description: 'Mild ontharen met suikerpasta van bovenlip en/of kin of oksels.',
        duration: 'op aanvraag',
        // PLACEHOLDER: prijs
        price: '€ 00,-',
      },
    ],
  },
  {
    label: 'Pedicure',
    items: [
      {
        name: 'Pedicure',
        subtitle: 'Verzorging van voeten en nagels',
        // PLACEHOLDER: tekst, duur en prijs
        description: 'Voetbad, nagels knippen en vijlen, eelt en likdoorns verwijderen.',
        duration: 'ca. 45 min',
        price: '€ 00,-',
      },
      {
        name: 'Pedicure Compleet',
        subtitle: 'Pedicure met voetmassage',
        // PLACEHOLDER: tekst, duur en prijs
        description: 'De pedicure, afgerond met een ontspannende voetmassage en verzorgende crème.',
        duration: 'ca. 60 min',
        price: '€ 00,-',
      },
    ],
  },
];

export const brand = {
  name: 'Dr. Baumann',
  tagline: 'Gezonde huidverzorging op *wetenschappelijke basis*',
  since: 2004,
  body:
    'Bionome huidverzorging die volledig in harmonie is met de natuurlijke bouw en stofwisseling van de menselijke huid, het milieu en dierenwelzijn.',
  skinIdent: [
    'Huididentieke ingrediënten',
    'Vrij van parfum en conserveerstoffen (ook natuurlijke)',
    'Vrij van alle bekende cosmetische allergenen',
    'Vrij van minerale olie',
    'Vegan en PETA gecertificeerd',
    'Gegarandeerd vrij van microplastics',
  ],
  // Dezelfde claims als hierboven, als etiket: stof en status.
  label: [
    { name: 'Ingrediënten', value: 'huididentiek' },
    { name: 'Parfum', value: 'vrij' },
    { name: 'Conserveerstoffen, ook natuurlijke', value: 'vrij' },
    { name: 'Bekende cosmetische allergenen', value: 'vrij' },
    { name: 'Minerale olie', value: 'vrij' },
    { name: 'Microplastics', value: 'gegarandeerd vrij' },
    { name: 'Vegan en PETA', value: 'gecertificeerd' },
  ],
  science:
    'Dr. Baumann producten bevatten alleen stoffen waarvan wetenschappelijk is aangetoond dat ze een voordeel hebben voor de huid en waarvan de werking ook duidelijk is gedocumenteerd.',
};

// Verdieping voor de Dr. Baumann-pagina ("waarschijnlijk teveel, maar bewaar ik nog even").
export const bionome = {
  title: 'Wat is gezonde bionome huidverzorging?',
  paragraphs: [
    'Cosmetica die volledig in harmonie is met de natuurlijke bouw en stofwisseling van de menselijke huid, het milieu en dierenwelzijn.',
    'Risicostoffen (allergenen) worden uitgesloten en de samenstelling van alle producten is op basis van huididentieke of huidgelijkende cosmetische ingrediënten, die de huidbarrière gezond houden.',
    'Deze claim gaat veel verder dan “natuurlijke” cosmetica. Wij zijn immers geen planten en daarbij, planten en kruiden kunnen giftig zijn en ook allergie en huidirritatie veroorzaken.',
  ],
};

export const allergy = {
  title: 'Allergie',
  paragraphs: [
    'Geur- en conserveerstoffen (ook de natuurlijke) en chemische UV-filters hebben een hoog allergiepotentieel.',
    'Allergenen veroorzaken vaak jeuk, roodheid en eczeem. Door te krabben beschadig je de bovenste huidlaag (de huidbarrière). Hierdoor verliest de huid vocht, droogt ze uit en wordt ze matter en grauwer. Een droge, beschadigde huid mist de gezonde, fitte uitstraling van een goed gehydrateerde huid.',
    'Een allergische reactie triggert een ontstekingsreactie in de huid. Hierbij komen vrije radicalen en enzymen vrij die gezond collageen en elastine afbreken, de bouwstenen die de huid stevig en elastisch houden.',
    'Chronische blootstelling aan allergenen verzwakt de natuurlijke vetbarrière. Een verzwakte barrière leidt tot meer vochtverlies (TEWL), waardoor de huid droger wordt en fijne lijntjes sneller zichtbaar zijn.',
  ],
};

export const preservatives = {
  title: 'Waarom de huid ‘moe’ en uitgeput raakt van conserveermiddelen',
  items: [
    {
      title: 'Aantasting van het huidmicrobioom',
      text: 'Conserveermiddelen zijn in cosmetica bedoeld om bacteriën en schimmels in het potje te doden. Eenmaal op de huid stoppen ze echter niet met werken: ze kunnen ook de goede bacteriën op je huid doden. Dit verstoort de natuurlijke beschermlaag, waardoor de huid verzwakt.',
    },
    {
      title: 'Voortdurende stress voor het immuunsysteem',
      text: 'Traditionele conserveermiddelen en allergenen worden door het immuunsysteem van de huid gezien als ‘vreemde indringers’. De huid moet constant in de verdediging, wat kan leiden tot irritaties, roodheid en vroegtijdige huidveroudering.',
    },
    {
      title: 'Verlies van vitaliteit',
      text: 'Omdat de huid al haar energie moet steken in het herstellen van de barrière die door agressieve stoffen wordt aangetast, verliest ze haar gezonde uitstraling. De huid oogt daardoor dof, droog of simpelweg ‘moe’.',
    },
  ],
};

export const about = {
  intro:
    'Aangenaam kennis te maken. Mijn naam is Marleen Hempel en ik heb sinds 1997 een salon voor huidverzorging in Oud-Beijerland.',
  quote: 'Een gezonde huid is een mooie, stralende huid.',
  quoteAccent: 'Een gezonde huid is een *mooie, stralende* huid.',
  facts: [
    { value: '1997', label: 'eigen salon in Oud-Beijerland' },
    { value: '2004', label: 'werk ik met Dr. Baumann' },
    { value: 'Vak­gediplomeerd', label: 'schoonheidsspecialist en huidcoach' },
  ],
  story: [
    'Ik ben vakgediplomeerd schoonheidsspecialist en huidcoach. Ik heb diverse massagecursussen gevolgd en hou mijn vakkennis op peil door seminars, workshops en e-learnings.',
    'Nadat ik een contactallergie had opgebouwd, begon een intensieve zoektocht naar gezonde huidverzorging. Ik kwam erachter dat het in de cosmeticawereld om marketing gaat en niet om de inhoud. Dat er veel stoffen in cosmetica zitten die de huid beschadigen en dat er veel agressieve behandelingen worden gegeven, die dat ook doen.',
  ],
  pullQuote: 'Zelf werk ik nog altijd “gewoon” met mijn handen en zonder apparatuur. Een apparaat kan niet voelen en daar gaat het vaak mis.',
  story2: [
    'Ik ben niet een persoon die overal laat horen dat ik de beste behandeling geef. Dit laat ik aan jou over om te ervaren wanneer je bij mij in de praktijk komt.',
    'Waar ik wel heilig van overtuigd ben is de kwaliteit van de producten die ik sinds 2004 gebruik en verkoop in de praktijk. Wanneer je de producten zelf al gebruikt, zal je dit beamen. Wanneer je nog nooit kennis hebt gemaakt met mijn producten, zal er een wereld voor je opengaan.',
    'Mijn belangrijkste doel is huidgezondheid. De huid, in overeenstemming met haar fysiologische eigenschappen, verzorgen, beschermen en gezond houden voor een lange periode.',
  ],
};
