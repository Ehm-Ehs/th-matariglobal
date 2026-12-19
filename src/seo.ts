/**
 * Search and sharing metadata: the single source for every page's <title>, description, canonical URL,
 * social preview tags, structured data (JSON-LD), and the sitemap.
 * Used at build time by scripts/prerender.mjs (static HTML per page) and in the browser by applySeo()
 * when the visitor moves between pages.
 */
import { PATHS, type Route } from './routes';

/** The live address of the site, no trailing slash. Override with VITE_SITE_URL when building. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://matariglobal.com').replace(/\/+$/, '');
export const SITE_NAME = 'T.H. Matari Global Concept Limited';
const OG_IMAGE = '/og-image.jpg';

type PageSeo = {
  title: string;
  description: string;
  /** Sitemap hints. */
  priority: number;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  /** Breadcrumb label for inner pages. */
  crumb?: string;
};

export const SEO: Record<Route, PageSeo> = {
  home: {
    title: 'Haulage & Logistics Company in Lagos, Nigeria | T.H. Matari',
    description:
      'T.H. Matari coordinates haulage, interstate trucking, truck sourcing and cargo delivery for businesses across Nigeria. 3 to 60-ton trucks, cargo cover up to ₦30m. Get a quote.',
    priority: 1,
    changefreq: 'weekly',
  },
  about: {
    title: 'About Us: Lagos Haulage & Logistics Partner | T.H. Matari',
    description:
      'T.H. Matari Global Concept Limited is a Lagos-based haulage and logistics coordination company helping manufacturers and distributors move goods reliably across Nigeria.',
    priority: 0.8,
    changefreq: 'monthly',
    crumb: 'About Us',
  },
  services: {
    title: 'Haulage, Interstate Transport & Truck Sourcing Services | T.H. Matari',
    description:
      'General haulage, interstate transportation, truck sourcing, distribution support and cargo handling across Nigeria, from box trucks to flatbed trailers. Request a quote today.',
    priority: 0.9,
    changefreq: 'monthly',
    crumb: 'Our Services',
  },
  'how-we-work': {
    title: 'How Our Haulage Process Works: Enquiry to Delivery | T.H. Matari',
    description:
      'See how T.H. Matari handles every haulage job: enquiry, assessment, truck coordination, loading and dispatch, then delivery monitoring until your goods arrive.',
    priority: 0.7,
    changefreq: 'monthly',
    crumb: 'How We Work',
  },
  industries: {
    title: 'Logistics for Manufacturing, FMCG, Agro & Construction | T.H. Matari',
    description:
      'Haulage and logistics for manufacturing, food and beverage, FMCG, packaging, building materials, agro-processing, wholesale and construction businesses in Nigeria.',
    priority: 0.8,
    changefreq: 'monthly',
    crumb: 'Industries',
  },
  contact: {
    title: 'Request a Haulage Quote in Nigeria | Contact T.H. Matari',
    description:
      'Get a haulage or trucking quote from T.H. Matari. Tell us your cargo, pickup and delivery points, or call or WhatsApp +234 903 000 5759. Mile 12, Kosofe, Lagos.',
    priority: 0.9,
    changefreq: 'monthly',
    crumb: 'Contact',
  },
  'travel-enquiry': {
    title: 'Flight & Hotel Booking Assistance in Nigeria | T.H. Matari',
    description:
      'Need help booking domestic or international flights and hotels? Send T.H. Matari a travel enquiry and our team will confirm options and prices with you.',
    priority: 0.6,
    changefreq: 'monthly',
    crumb: 'Travel Booking',
  },
  privacy: {
    title: 'Privacy Policy | T.H. Matari Global Concept Limited',
    description:
      'How T.H. Matari Global Concept Limited collects, uses and protects personal information shared through its website, enquiry forms and business communications.',
    priority: 0.3,
    changefreq: 'yearly',
    crumb: 'Privacy Policy',
  },
  'transport-partners': {
    title: 'Register Your Truck: Become a Transport Partner | T.H. Matari',
    description:
      'Truck owners and fleet managers in Nigeria: register your trucks free with T.H. Matari to be considered for haulage jobs that match your truck type, capacity and route.',
    priority: 0.7,
    changefreq: 'monthly',
    crumb: 'Transport Partners',
  },
};

export const NOT_FOUND_SEO = {
  title: 'Page Not Found | T.H. Matari',
  description: 'The page you were looking for could not be found.',
};

export const absUrl = (path: string) => SITE_URL + (path === '/' ? '/' : path);

/** The tags that change from page to page. `undefined` route = the 404 page. */
export function headFor(route: Route | undefined) {
  const s = route ? SEO[route] : NOT_FOUND_SEO;
  return {
    title: s.title,
    description: s.description,
    canonical: route ? absUrl(PATHS[route]) : null,
    robots: route ? 'index, follow, max-image-preview:large' : 'noindex, follow',
  };
}

// ---------- structured data (schema.org JSON-LD) ----------
const BUSINESS_ID = `${SITE_URL}/#business`;

const business = {
  '@type': ['LocalBusiness', 'Organization'],
  '@id': BUSINESS_ID,
  name: 'T.H. Matari',
  legalName: SITE_NAME,
  slogan: 'Moving Businesses Forward.',
  description: SEO.home.description,
  url: SITE_URL + '/',
  logo: SITE_URL + '/logo.png',
  image: SITE_URL + OG_IMAGE,
  telephone: '+234-903-000-5759',
  email: 'info@matariglobal.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mile 12 International Market, Block 17',
    addressLocality: 'Kosofe',
    addressRegion: 'Lagos',
    postalCode: '100247',
    addressCountry: 'NG',
  },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '13:00' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+234-903-000-5759',
    email: 'info@matariglobal.com',
    areaServed: 'NG',
    availableLanguage: 'English',
  },
  sameAs: ['https://www.instagram.com/thmatari.co'],
};

const SERVICES: [string, string][] = [
  ['General Haulage', 'Road haulage of commercial goods, coordinated with suitable trucks through our transport partners.'],
  ['Interstate Transportation', 'Movement of cargo between Lagos and other states across Nigeria.'],
  ['Truck Sourcing and Coordination', 'Sourcing a suitable truck, from 3-ton box trucks to flatbed and heavy-duty trailers, for each load.'],
  ['Distribution Support', 'Transport support for businesses distributing goods to customers, depots and retailers.'],
  ['Cargo Handling and Delivery Coordination', 'Coordination of loading, dispatch and delivery follow-up until goods arrive.'],
  ['Travel Booking Assistance', 'Help with domestic and international flight and hotel bookings.'],
];

/** JSON-LD graph for a page, as a string for a <script type="application/ld+json"> tag. */
export function jsonLdFor(route: Route): string {
  const graph: object[] = [business];
  const page = SEO[route];
  const url = absUrl(PATHS[route]);
  graph.push({
    '@type': route === 'contact' ? 'ContactPage' : route === 'about' ? 'AboutPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-NG',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: SITE_URL + OG_IMAGE,
  });
  if (route === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL + '/', name: 'T.H. Matari', alternateName: SITE_NAME, publisher: { '@id': BUSINESS_ID }, inLanguage: 'en-NG' });
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
      ],
    });
  }
  if (route === 'services' || route === 'home') {
    graph.push({
      '@type': 'ItemList',
      name: 'Haulage and logistics services',
      itemListElement: SERVICES.map(([name, description], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name, description, serviceType: name, provider: { '@id': BUSINESS_ID }, areaServed: { '@type': 'Country', name: 'Nigeria' } },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

/** Static <head> tags for a page, as HTML (build time). Social tags are written once here. */
export function headHtml(route: Route | undefined): string {
  const h = headFor(route);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}">`,
    `<meta name="robots" content="${h.robots}">`,
  ];
  if (h.canonical) {
    tags.push(
      `<link rel="canonical" href="${h.canonical}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="T.H. Matari">`,
      `<meta property="og:locale" content="en_NG">`,
      `<meta property="og:url" content="${h.canonical}">`,
      `<meta property="og:title" content="${esc(h.title)}">`,
      `<meta property="og:description" content="${esc(h.description)}">`,
      `<meta property="og:image" content="${SITE_URL + OG_IMAGE}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="T.H. Matari: haulage and logistics across Nigeria">`,
      `<meta name="twitter:card" content="summary_large_image">`,
    );
  }
  if (route) tags.push(`<script type="application/ld+json">${jsonLdFor(route)}</script>`);
  return tags.join('\n    ');
}

/** Browser side: keep the page-specific tags in step when the visitor navigates without a reload. */
export function applySeo(route: Route | undefined) {
  const h = headFor(route);
  document.title = h.title;
  const set = (selector: string, attr: string, value: string | null) => {
    const el = document.head.querySelector(selector);
    if (el && value !== null) el.setAttribute(attr, value);
  };
  set('meta[name="description"]', 'content', h.description);
  set('meta[name="robots"]', 'content', h.robots);
  set('link[rel="canonical"]', 'href', h.canonical);
  set('meta[property="og:url"]', 'content', h.canonical);
  set('meta[property="og:title"]', 'content', h.title);
  set('meta[property="og:description"]', 'content', h.description);
}
