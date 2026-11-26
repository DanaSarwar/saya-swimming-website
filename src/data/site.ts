// ─────────────────────────────────────────────────────────────
//  SITE DATA — the only file you need to edit for everyday changes
//  (prices, opening hours, water-change date, contact links).
//  Everything marked TODO must be checked before going live.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: 'Saya Swimming Pool & Fitness',
  shortName: 'Saya',
  city: 'Erbil',
  address: 'Waziran, Erbil, Kurdistan Region, Iraq',
  timezone: 'Asia/Baghdad',
};

export const contact = {
  // TODO: fill these in. Empty values are hidden on the site automatically.
  whatsapp: '9647502020404', // international format without "+" or spaces
  phone: '+964 750 202 0404',
  instagram: 'https://www.instagram.com/sayafitnessstudio/',
  snapchat: '', // full URL
  maps: 'https://maps.app.goo.gl/PCNq728gKqjMnbPXA',
};

/** WhatsApp chat link with a ready-written first message (falls back to the Visit section). */
export function whatsappHref(message?: string) {
  if (!contact.whatsapp) return '#visit';
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${contact.whatsapp}${text}`;
}

// Opening hours. Days: 0 = Sunday … 6 = Saturday. null = closed.
export const hours: Record<number, { open: string; close: string } | null> = {
  6: { open: '09:00', close: '19:00' }, // Saturday
  0: { open: '09:00', close: '19:00' }, // Sunday
  1: { open: '09:00', close: '19:00' }, // Monday
  2: { open: '09:00', close: '19:00' }, // Tuesday
  3: { open: '09:00', close: '19:00' }, // Wednesday
  4: { open: '09:00', close: '19:00' }, // Thursday
  5: null, // Friday — closed
};

// Pool water. Update `lastChange` (YYYY-MM-DD) every time the water is changed.
// There is no fixed schedule: roughly monthly in summer, about every 2.5 months
// in winter, and whenever it is needed.
export const water = {
  lastChange: '2026-10-09',
  filtrationDevice: '', // TODO: brand / model of the filtration system
};

// Prices. `currency` is shown exactly as written.
export type Plan = {
  id: 'day' | 'month' | 'sixMonths' | 'year';
  amount: number;
  currency: 'IQD' | 'USD';
  months?: number; // used to show a "per month" equivalent
  featured?: boolean;
};

export const pricing: Record<'adults' | 'children', Plan[]> = {
  // TODO: rough prices — confirm with the family before publishing
  adults: [
    { id: 'day', amount: 25000, currency: 'IQD' },
    { id: 'month', amount: 160000, currency: 'IQD' },
    { id: 'sixMonths', amount: 400, currency: 'USD', months: 6 },
    { id: 'year', amount: 700, currency: 'USD', months: 12, featured: true },
  ],
  children: [
    { id: 'day', amount: 15000, currency: 'IQD' },
    { id: 'month', amount: 100000, currency: 'IQD' },
    { id: 'sixMonths', amount: 300, currency: 'USD', months: 6 },
    { id: 'year', amount: 500, currency: 'USD', months: 12, featured: true },
  ],
};

export function formatPrice(amount: number, currency: Plan['currency']) {
  return currency === 'USD'
    ? `$${amount.toLocaleString('en-US')}`
    : `${amount.toLocaleString('en-US')} IQD`;
}
