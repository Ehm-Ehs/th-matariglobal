/**
 * "Our Partners": shown as a slideshow on the Home and About pages.
 * To add a partner, put the logo in public/images/ and add a line below.
 * `logoHeight` evens out logos whose artwork has more or less empty space around it.
 */
export type Partner = { name: string; logo: string; logoHeight: number };

export const PARTNERS: Partner[] = [
  { name: 'Sonnex Packaging Nigeria', logo: '/images/logo-sonnex-packaging.png', logoHeight: 48 },
  { name: 'Meyer Plc', logo: '/images/logo-meyer.png', logoHeight: 72 },
];
