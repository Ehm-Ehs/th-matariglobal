export const ROUTES = ['home', 'about', 'services', 'how-we-work', 'industries', 'contact', 'travel-enquiry', 'privacy'] as const;
export type Route = (typeof ROUTES)[number];

export const PATHS: Record<Route, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  'how-we-work': '/how-we-work',
  industries: '/industries',
  contact: '/contact',
  'travel-enquiry': '/travel-enquiry',
  privacy: '/privacy',
};

/** Which main-nav item is highlighted for each route (null: none). */
export const NAV_FOR: Record<Route, Route | null> = {
  home: 'home',
  about: 'about',
  services: 'services',
  'how-we-work': 'how-we-work',
  industries: 'industries',
  contact: 'contact',
  'travel-enquiry': 'services',
  privacy: null,
};

export const NAV_ITEMS: { route: Route; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'about', label: 'About Us' },
  { route: 'services', label: 'Our Services' },
  { route: 'how-we-work', label: 'How We Work' },
  { route: 'industries', label: 'Industries' },
  { route: 'contact', label: 'Contact' },
];

export const routeForPath = (pathname: string): Route | undefined =>
  ROUTES.find((r) => PATHS[r] === pathname.replace(/\/+$/, '') || (r === 'home' && pathname === '/'));
