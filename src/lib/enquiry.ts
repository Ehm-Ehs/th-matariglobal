/**
 * Enquiry rules shared by the browser forms (src/components/forms) and the email function (api/enquiry.ts),
 * so both check exactly the same things.
 */

export type Errors = Record<string, string>;
export type EnquiryKind = 'haulage' | 'travel';

export const today = () => new Date().toISOString().slice(0, 10);
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function phoneErr(v: string): string {
  const d = v.replace(/[^\d]/g, '');
  if (!d) return 'Enter a phone number we can reach you on.';
  if (d.length < 10 || d.length > 14) return 'Enter a valid phone number, e.g. 0803 123 4567.';
  return '';
}

// ---------- haulage quote ----------
export const QUOTE_INITIAL = {
  fullName: '', company: '', email: '', phone: '', service: '', truck: '',
  cargo: '', pickup: '', delivery: '', weight: '', date: '', notes: '', consent: false,
};
export type QuoteValues = typeof QUOTE_INITIAL;

export function validateQuote(f: QuoteValues): Errors {
  const e: Errors = {};
  const t = (k: keyof QuoteValues) => String(f[k] || '').trim();
  if (t('fullName').length < 2) e.fullName = 'Enter your full name.';
  if (!t('company')) e.company = 'Enter your company name.';
  if (!t('email')) e.email = 'Enter your business email.';
  else if (!EMAIL.test(t('email'))) e.email = 'Enter a valid email, e.g. name@company.com.';
  const pe = phoneErr(t('phone'));
  if (pe) e.phone = pe;
  if (!t('service')) e.service = 'Choose the service you need.';
  if (t('cargo').length < 5) e.cargo = 'Briefly describe the cargo.';
  if (!t('pickup')) e.pickup = 'Enter the pickup location.';
  if (!t('delivery')) e.delivery = 'Enter the delivery destination.';
  if (!t('weight')) e.weight = 'Give an estimated weight or quantity.';
  if (!t('date')) e.date = 'Choose an expected pickup date.';
  else if (t('date') < today()) e.date = 'Pickup date cannot be in the past.';
  if (!f.consent) e.consent = 'Please confirm so we can respond to you.';
  return e;
}

/** Field labels, in the order they appear in the email. */
export const QUOTE_LABELS: [keyof QuoteValues, string][] = [
  ['fullName', 'Full name'], ['company', 'Company'], ['email', 'Email'], ['phone', 'Phone'],
  ['service', 'Service'], ['truck', 'Truck type'], ['cargo', 'Cargo'], ['pickup', 'Pickup location'],
  ['delivery', 'Delivery destination'], ['weight', 'Weight / quantity'], ['date', 'Pickup date'], ['notes', 'Notes'],
];

// ---------- travel enquiry ----------
export const TRAVEL_INITIAL = {
  bookingType: 'flight', fullName: '', email: '', phone: '', origin: '', destination: '',
  date1: '', date2: '', count: '1', notes: '', consent: false,
};
export type TravelValues = typeof TRAVEL_INITIAL;

export function validateTravel(f: TravelValues): Errors {
  const e: Errors = {};
  const t = (k: keyof TravelValues) => String(f[k] || '').trim();
  const flight = f.bookingType === 'flight';
  if (t('fullName').length < 2) e.fullName = 'Enter your full name.';
  if (!t('email')) e.email = 'Enter your email address.';
  else if (!EMAIL.test(t('email'))) e.email = 'Enter a valid email, e.g. name@email.com.';
  const pe = phoneErr(t('phone'));
  if (pe) e.phone = pe;
  if (flight && !t('origin')) e.origin = 'Enter where you are flying from.';
  if (!t('destination')) e.destination = flight ? 'Enter your destination.' : 'Enter the city or hotel location.';
  if (!t('date1')) e.date1 = flight ? 'Choose a departure date.' : 'Choose a check-in date.';
  else if (t('date1') < today()) e.date1 = 'This date cannot be in the past.';
  if (!flight && !t('date2')) e.date2 = 'Choose a check-out date.';
  else if (t('date2') && t('date1') && t('date2') <= t('date1')) e.date2 = flight ? 'Return date must be after departure.' : 'Check-out must be after check-in.';
  const n = parseInt(t('count'), 10);
  if (!n || n < 1) e.count = flight ? 'Enter at least 1 traveller.' : 'Enter at least 1 room.';
  if (!f.consent) e.consent = 'Please confirm so we can follow up with you.';
  return e;
}

export function travelLabels(f: TravelValues): [keyof TravelValues, string][] {
  const flight = f.bookingType === 'flight';
  return [
    ['bookingType', 'Booking type'], ['fullName', 'Full name'], ['email', 'Email'], ['phone', 'Phone'],
    ...(flight ? ([['origin', 'Flying from']] as [keyof TravelValues, string][]) : []),
    ['destination', flight ? 'Destination' : 'City / hotel location'],
    ['date1', flight ? 'Departure date' : 'Check-in date'],
    ['date2', flight ? 'Return date' : 'Check-out date'],
    ['count', flight ? 'Travellers' : 'Rooms'], ['notes', 'Notes'],
  ];
}

/** What the browser sends to /api/enquiry. */
export type EnquiryRequest =
  | { kind: 'haulage'; values: QuoteValues; website?: string }
  | { kind: 'travel'; values: TravelValues; website?: string };

/** What /api/enquiry answers. */
export type EnquiryResponse = { ok: true; ref: string } | { ok: false; error: string; errors?: Errors };
