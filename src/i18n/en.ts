// All visible English text lives here.
// Kurdish (ckb.ts) and Arabic (ar.ts) have the same keys: when a text is added
// here, add it there too.
// Facts marked TODO came from earlier drafts and must be confirmed by the family.

export const en = {
  meta: {
    title: 'Saya Swimming Pool & Fitness — Women only, Erbil',
    description:
      'A women-only half-Olympic swimming pool, spa and gym in Erbil. Feel every space and service. Follow our latest updates.',
  },

  brand: {
    name: 'Saya',
    sub: 'Swimming Pool & Fitness',
    fullName: 'Saya Swimming Pool & Fitness',
    city: 'Erbil',
    backToTop: 'Saya Swimming Pool & Fitness — back to top',
  },

  nav: {
    mainLabel: 'Main',
    mobileLabel: 'Mobile',
    pool: 'Pool',
    spa: 'Spa',
    gym: 'Gym',
    hygiene: 'Hygiene',
    kids: 'Kids',
    prices: 'Prices',
    visit: 'Visit',
    menu: 'Menu',
    close: 'Close',
    theme: 'Light / dark mode',
  },

  hero: {
    eyebrow: 'Women only · Erbil',
    titleLine1: 'Saya',
    titleLine2: 'Swimming Pool & Fitness',
    tagline: 'A half-Olympic pool, a spa and a full gym under one roof — made for women.',
    ctaPrimary: 'See prices',
    ctaMaps: 'Find us with Google Maps',
    ctaMapsShort: 'Google Maps',
    scroll: 'Scroll',
  },

  intro: {
    text: 'Everything you would want to know before your first visit — every space, every price and the hygienic measures.',
  },

  pool: {
    eyebrow: '01 — Ground floor',
    title: 'The Pool',
    text: 'Our half-Olympic pool is the heart of Saya — bright, calm and private. Right next to it, a warm whirlpool is the perfect place to relax after your swim or a session in the spa.',
    facts: [
      '25 m × 12.5 m half-Olympic pool',
      'Main pool at around 28 °C',
      'Warm whirlpool at around 37 °C',
      'Showers and a locker room by the pool',
    ],
    gallery: {
      whirlpool: 'Warm whirlpool · around 37 °C',
      mainPool: 'Half-Olympic pool',
      showers: 'Pool showers',
      lockerRoom: 'Pool locker room',
    },
  },

  spa: {
    eyebrow: '02 — Ground floor',
    title: 'Sauna & Steam',
    text: 'Step out of the water and into the warmth. A traditional sauna and a tiled steam room, a few steps from the pool, for recovery and quiet.',
    facts: ['Traditional wooden sauna', 'Stone-tiled steam room', 'Direct access from the pool deck'],
    gallery: { sauna: 'Sauna', steamRoom: 'Steam room' },
  },

  kids: {
    eyebrow: '03 — For the little ones',
    title: 'Kids’ Pool',
    text: 'A shallow pool of their own, under an ocean mural, where children can splash safely while you swim or train. Children under 12 have their own prices.',
    cta: 'Children’s prices',
  },

  hygiene: {
    eyebrow: '04 — Clean water',
    title: 'Clean water, all year',
    text: 'Our filtration system runs continuously and a robotic cleaner scrubs the pool floor and walls every evening, keeping the water above hygiene standards. On top of that, we completely replace the water whenever it is needed, and we always show you when it was last done. Questions about hygiene? Just ask us — we are happy to show you around.',
    lastChange: 'Last full water change',
    schedule: 'How often we change it',
    summer: 'Summer',
    summerValue: 'About every month',
    winter: 'Winter',
    winterValue: 'About every 2.5 months',
    scheduleNote: 'And always sooner if needed.',
    filtration: 'Filtration system',
    robot: 'Robotic pool cleaner',
    extras: ['Daily cleaning of all areas', 'Numbered lockers', 'Private shower cabins'],
  },

  gym: {
    eyebrow: '05 — Second floor',
    title: 'The Gym',
    text: 'Upstairs, a full gym overlooking the pool: cardio, strength machines and free weights, plus a bright studio for Zumba and group classes.',
    facts: [
      'Treadmills, bikes and cross-trainers',
      'Strength machines and free weights',
      'Studio for Zumba and group classes',
      'Separate showers for the gym floor',
    ],
    gallery: {
      treadmills: 'Cardio area',
      bikes: 'Bikes',
      weightMachine: 'Strength machines',
      freeWeights: 'Free weights',
      studio: 'Studio',
      showers: 'Gym showers',
    },
  },

  more: {
    title: 'And everything in between',
    items: {
      entrance: 'Reception',
      shop: 'Swimwear shop',
      barrierFree: 'Barrier-free access',
    },
  },

  pricing: {
    eyebrow: '06 — Membership',
    title: 'Prices',
    text: 'Our prices, up front. Choose what suits you — and if you have any questions, we are always happy to help.',
    tabs: { adults: 'Adults · 12+', children: 'Children · under 12' },
    plans: {
      day: 'Day pass',
      month: '1 month',
      sixMonths: '6 months',
      year: '12 months',
    },
    perVisit: 'per visit',
    perPeriod: 'per month',
    perMonth: (price: string) => `≈ ${price} per month`,
    bestValue: 'Best value',
    iqd: 'IQD',
    note: 'Family and group packages are available — message us and we will help.',
    whatsappMessage: 'Hello Saya, I would like to ask about family or group packages.',
  },

  visit: {
    eyebrow: '07 — Visit us',
    title: 'Come and see it',
    hoursTitle: 'Opening hours',
    openNow: 'Open now',
    closedNow: 'Closed now',
    closed: 'Closed',
    // Written directly after the hour; only used by languages with hour12 (index.ts)
    am: ' AM',
    pm: ' PM',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    addressTitle: 'Find us',
    address: 'Waziran, Erbil, Kurdistan Region, Iraq',
    directions: 'Get directions',
    whatsapp: 'WhatsApp',
    call: 'Call',
    instagram: 'Instagram',
    snapchat: 'Snapchat',
  },

  footer: {
    womenOnly: 'Women only',
    rights: 'All rights reserved.',
  },

  whatsappFloat: 'Message us on WhatsApp',
  // First message typed into WhatsApp when someone taps a "Message us" button
  whatsappMessage: 'Hello Saya, I found you through your website and have a question.',
};

export type Dictionary = typeof en;
