// Alle Firmendaten und Menüs an einer Stelle. Werte nie in Seiten kopieren.
export const site = {
  url: 'https://alderis.de',
  // false: alle Seiten tragen noindex und robots.txt sperrt Suchmaschinen. Erst zum Livegang auf true stellen.
  live: false,
  brand: 'Alderis',
  name: 'Arnold IT-Consulting GmbH',
  // Geschäftsanschrift: Impressum und Datenschutz
  street: 'Gartenstr. 18',
  // Kontaktadresse: Kontaktseite, Footer, strukturierte Daten
  contactStreet: 'Birkunger Str. 20',
  zip: '37327',
  city: 'Leinefelde-Worbis',
  phone: '+49 3605 53 797 85',
  phoneHref: '+4936055379785',
  email: 'info@alderis.de',
  managingDirector: 'Richard Arnold',
  court: 'Amtsgericht Jena',
  hrb: 'HRB 517239',
  vatId: 'DE335249216',
};

export type Lang = 'de' | 'en';

export const nav: Record<Lang, [string, string][]> = {
  de: [
    ['Team Extension', '/team-extension/'],
    ['Project Delivery', '/project-delivery/'],
    ['Zusammenarbeit', '/zusammenarbeit/'],
    ['Ratgeber', '/ratgeber/'],
  ],
  en: [
    ['Team Extension', '/en/team-extension/'],
    ['Project Delivery', '/en/project-delivery/'],
    ['How we work', '/en/how-we-work/'],
  ],
};

// Feste Texte aus Kopf, Fuß und Schlussblock
export const ui = {
  de: {
    home: '/', homeName: 'Startseite', contact: ['Kontakt', '/kontakt/'], skip: 'Zum Inhalt springen', menu: 'Menü', mainNav: 'Hauptmenü',
    closeTitle: 'Vorhaben besprechen',
    closeText: 'Schildern Sie in ein paar Sätzen, was gebaut werden soll oder wo Ihrem Team Leute fehlen. Im ersten Gespräch klären wir, welches Modell passt.',
    closeBtn: 'Erstgespräch anfragen',
    legal: [['Impressum', '/impressum/'], ['Datenschutz', '/datenschutz/']],
    brandLine: 'Alderis ist eine Marke der Arnold IT-Consulting GmbH.',
    other: 'English', locale: 'de_DE',
  },
  en: {
    home: '/en/', homeName: 'Home', contact: ['Contact', '/en/contact/'], skip: 'Skip to content', menu: 'Menu', mainNav: 'Main menu',
    closeTitle: 'Talk about your project',
    closeText: 'Tell us in a few sentences what you want to build or where your team is short of people. In a first call we work out which model fits.',
    closeBtn: 'Request a first call',
    legal: [['Imprint (German)', '/impressum/'], ['Privacy (German)', '/datenschutz/']],
    brandLine: 'Alderis is a brand of Arnold IT-Consulting GmbH, Germany.',
    other: 'Deutsch', locale: 'en_GB',
  },
} as const;

export const guides = [
  {
    href: '/ratgeber/nearshore-modelle-vergleich/',
    title: 'Nearshore-Modelle im Vergleich',
    text: 'Body Leasing, Team Extension, Festpreis und Dedicated Team: wer steuert, wer das Risiko trägt und wann welches Modell passt.',
    date: '2026-12-31',
  },
  {
    href: '/ratgeber/freelancer-oder-firmenvertrag/',
    title: 'Freelancer einzeln beauftragen oder Firmenvertrag',
    text: 'Was die Rentenversicherung bei externen Entwicklern prüft, welche Rolle die Eingliederung spielt und was ein Vertrag mit einem Unternehmen ändert.',
    date: '2026-12-31',
  },
  {
    href: '/ratgeber/serbien-dsgvo-drittland/',
    title: 'Entwickler in Serbien und die DSGVO',
    text: 'Serbien ist ein Drittland ohne Angemessenheitsbeschluss. Welche Verträge nötig sind und wie Entwicklung ohne echte Personendaten auskommt.',
    date: '2026-12-31',
  },
];

export const deDate = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
