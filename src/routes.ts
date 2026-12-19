export const ROUTES = ['home', 'about', 'services', 'how-we-work', 'industries', 'contact', 'travel-enquiry', 'privacy', 'transport-partners'] as const;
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
  'transport-partners': '/transport-partners',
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
  'transport-partners': 'transport-partners',
};

/** Main navigation. `mobileOnly` items appear in the mobile menu but not the desktop bar (the logo already links home). */
export const NAV_ITEMS: { route: Route; label: string; mobileOnly?: boolean }[] = [
  { route: 'home', label: 'Home', mobileOnly: true },
  { route: 'about', label: 'About Us' },
  { route: 'services', label: 'Our Services' },
  { route: 'how-we-work', label: 'How We Work' },
  { route: 'industries', label: 'Industries' },
  { route: 'transport-partners', label: 'Transport Partners' },
  { route: 'contact', label: 'Contact' },
];

export const routeForPath = (pathname: string): Route | undefined =>
  ROUTES.find((r) => PATHS[r] === pathname.replace(/\/+$/, '') || (r === 'home' && pathname === '/'));
