/**
 * Enquiry rules shared by the browser forms (src/components/forms) and the email function (api/enquiry.ts),
 * so both check exactly the same things.
 */

export type Errors = Record<string, string>;
export type EnquiryKind = 'haulage' | 'travel' | 'partner';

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

// ---------- transport partner (truck) registration ----------
export const RELATIONS = [
  { value: 'owner', label: 'Direct truck owner' },
  { value: 'fleet', label: 'Fleet manager' },
  { value: 'rep', label: 'Authorised representative' },
  { value: 'agent', label: 'Independent agent / intermediary' },
] as const;

export const CAPACITIES = ['3 tons', '5 tons', '10 tons', '15 tons', '20 tons', '30 tons', '45 tons', '60 tons', 'Other'];
export const BODY_TYPES = ['Box body', 'Open / sergent body', 'Flatbed', 'Lowbed', 'Other'];
export const AVAILABILITY = ['Available now', 'Available within a week', 'Currently on a job', 'Not available at the moment'];
export const INTERSTATE = ['Yes', 'No, within my state only', 'Depends on the route'];

export const PARTNER_INITIAL = {
  relation: '', fullName: '', phone: '', whatsapp: '', email: '', location: '', role: '',
  ownerName: '', ownerCompany: '', ownerPhone: '', ownerWhatsapp: '', ownerEmail: '', ownerLocation: '', ownerTrucks: '',
  capacity: '', body: '', regNumber: '', makeModel: '', year: '', truckCount: '', truckLocation: '', rate: '',
  availability: '', interstate: '', routes: '', notes: '',
  declare: false, ownerConsent: false, privacy: false,
};
export type PartnerValues = typeof PARTNER_INITIAL;

/** Registering on someone else's behalf: the truck owner's details become required. */
export const actsForOwner = (relation: string) => !!relation && relation !== 'owner';

export function validatePartner(f: PartnerValues): Errors {
  const e: Errors = {};
  const t = (k: keyof PartnerValues) => String(f[k] || '').trim();
  const forOwner = actsForOwner(f.relation);
  if (!RELATIONS.some((r) => r.value === f.relation)) e.relation = 'Choose your relationship with the truck.';
  if (t('fullName').length < 2) e.fullName = 'Enter your full name.';
  const pe = phoneErr(t('phone'));
  if (pe) e.phone = pe;
  if (t('whatsapp') && phoneErr(t('whatsapp'))) e.whatsapp = 'Enter a valid WhatsApp number, or leave it blank.';
  if (t('email') && !EMAIL.test(t('email'))) e.email = 'Enter a valid email, e.g. name@email.com.';
  if (!t('location')) e.location = 'Enter your location.';
  if (forOwner) {
    if (!t('role')) e.role = 'Describe your role or relationship with the truck owner.';
    if (t('ownerName').length < 2) e.ownerName = "Enter the truck owner's full name.";
    const oe = phoneErr(t('ownerPhone'));
    if (oe) e.ownerPhone = oe.replace('a phone number we can reach you on', "the owner's direct phone number");
    if (t('ownerWhatsapp') && phoneErr(t('ownerWhatsapp'))) e.ownerWhatsapp = 'Enter a valid WhatsApp number, or leave it blank.';
    if (t('ownerEmail') && !EMAIL.test(t('ownerEmail'))) e.ownerEmail = 'Enter a valid email.';
    if (!f.ownerConsent) e.ownerConsent = "Please confirm you are authorised to share the owner's details.";
  }
  if (t('ownerTrucks') && !(parseInt(t('ownerTrucks'), 10) >= 1)) e.ownerTrucks = 'Enter a number of 1 or more.';
  if (!t('capacity')) e.capacity = 'Choose the truck capacity.';
  if (!t('body')) e.body = 'Choose the body type.';
  if (!t('regNumber')) e.regNumber = 'Enter the vehicle registration number.';
  if (!t('makeModel')) e.makeModel = 'Enter the make and model.';
  if (t('year') && !/^(19[5-9]\d|20\d\d)$/.test(t('year'))) e.year = 'Enter a 4-digit year, e.g. 2018.';
  if (t('truckCount') && !(parseInt(t('truckCount'), 10) >= 1)) e.truckCount = 'Enter a number of 1 or more.';
  if (!t('truckLocation')) e.truckLocation = 'Enter where the truck is now.';
  if (!t('availability')) e.availability = 'Choose current availability.';
  if (!t('interstate')) e.interstate = 'Choose an option.';
  if (!f.declare) e.declare = 'Please confirm the declaration.';
  if (!f.privacy) e.privacy = 'Please confirm you have read how we use your information.';
  return e;
}

/** Email sections and labels. The truck owner's contact details are left out when the applicant is the owner. */
export function partnerSections(f: PartnerValues): [string, [keyof PartnerValues, string][]][] {
  const forOwner = actsForOwner(f.relation);
  return [
    ['Applicant', [
      ['relation', 'Relationship with the truck'], ['fullName', 'Full name'], ['phone', 'Phone'], ['whatsapp', 'WhatsApp'],
      ['email', 'Email'], ['location', 'Location'], ...(forOwner ? ([['role', 'Role / relationship with owner']] as [keyof PartnerValues, string][]) : []),
    ]],
    [forOwner ? "Truck owner" : 'Business details', [
      ...(forOwner ? ([['ownerName', "Owner's full name"]] as [keyof PartnerValues, string][]) : []),
      ['ownerCompany', 'Company / business name'],
      ...(forOwner
        ? ([['ownerPhone', "Owner's phone"], ['ownerWhatsapp', "Owner's WhatsApp"], ['ownerEmail', "Owner's email"], ['ownerLocation', "Owner's location"]] as [keyof PartnerValues, string][])
        : []),
      ['ownerTrucks', 'Trucks owned'],
    ]],
    ['Truck', [
      ['capacity', 'Capacity'], ['body', 'Body type'], ['regNumber', 'Registration number'], ['makeModel', 'Make and model'],
      ['year', 'Year of manufacture'], ['truckCount', 'Trucks being registered'], ['truckLocation', 'Current location'],
      ['rate', 'Expected rate per trip'], ['availability', 'Availability'], ['interstate', 'Interstate trips'],
      ['routes', 'Routes covered / preferred'], ['notes', 'Additional information'],
    ]],
  ];
}

// ---------- truck registration documents ----------
/** The upload slots on the registration form, in on-screen order. */
export const PARTNER_DOCS = [
  { key: 'docReg', label: 'Vehicle registration documents' },
  { key: 'docRoad', label: 'Roadworthiness certificate' },
  { key: 'docIns', label: 'Valid vehicle insurance' },
  { key: 'docInsp', label: 'Relevant inspection documents' },
  { key: 'docOwn', label: 'Proof of ownership or authorisation to manage the truck' },
] as const;
export type DocKey = (typeof PARTNER_DOCS)[number]['key'];

export const DOC_TYPES: Record<string, string> = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
export const DOC_ACCEPT = '.pdf,.jpg,.jpeg,.png';
/**
 * Upload limits. Vercel Functions accept request bodies up to 4.5 MB, so all documents together must stay
 * under 4 MB once photos have been shrunk in the browser. Larger files can be sent on WhatsApp or by email.
 */
export const DOC_MAX_FILES = 10;
export const DOC_MAX_TOTAL = 4 * 1024 * 1024;
export const docExt = (name: string) => (name.split('.').pop() || '').toLowerCase();

/** What the browser sends to /api/enquiry (as JSON, or as the `payload` part of a multipart upload). */
export type EnquiryRequest =
  | { kind: 'haulage'; values: QuoteValues; website?: string }
  | { kind: 'travel'; values: TravelValues; website?: string }
  | { kind: 'partner'; values: PartnerValues; website?: string };

/** What /api/enquiry answers. */
export type EnquiryResponse = { ok: true; ref: string } | { ok: false; error: string; errors?: Errors };
