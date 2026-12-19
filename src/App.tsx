import { useEffect, useRef, type ComponentType } from 'react';
import { Route as RouterRoute, Routes, useLocation } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import HowWeWork from './pages/HowWeWork';
import Industries from './pages/Industries';
import Contact from './pages/Contact';
import TravelEnquiry from './pages/TravelEnquiry';
import Privacy from './pages/Privacy';
import TransportPartners from './pages/TransportPartners';
import NotFound from './pages/NotFound';
import { PATHS, ROUTES, routeForPath, type Route } from './routes';
import { applySeo } from './seo';

const PAGES: Record<Route, ComponentType> = {
  home: Home,
  about: About,
  services: Services,
  'how-we-work': HowWeWork,
  industries: Industries,
  contact: Contact,
  'travel-enquiry': TravelEnquiry,
  privacy: Privacy,
  'transport-partners': TransportPartners,
};

export default function App() {
  const { pathname, hash, key } = useLocation();
  const route = routeForPath(pathname);
  const firstLoad = useRef(true);

  // On every navigation: update the title and search/share tags, then scroll to the #section if there is one,
  // otherwise to the top, moving focus to the new page heading for screen-reader users.
  useEffect(() => {
    const first = firstLoad.current;
    firstLoad.current = false;
    applySeo(route);
    const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (el) {
      const scroll = () => el.scrollIntoView({ behavior: 'auto', block: 'start' });
      scroll();
      // on a fresh page load, web fonts and images can shift the layout: scroll again once they're in
      if (document.readyState !== 'complete' || document.fonts?.status === 'loading') {
        let cancelled = false;
        const again = () => !cancelled && scroll();
        window.addEventListener('load', again, { once: true });
        document.fonts?.ready.then(again);
        return () => {
          cancelled = true;
          window.removeEventListener('load', again);
        };
      }
    } else {
      window.scrollTo(0, 0);
      const h1 = document.querySelector<HTMLElement>('#app-main h1');
      if (h1 && !first) {
        h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: true });
      }
    }
  }, [route, pathname, hash, key]);

  return (
    <>
      <a className="skip" href="#app-main">Skip to content</a>
      <div className="mx">
        <Header route={route} />
        <main id="app-main" tabIndex={-1}>
          <Routes>
            {ROUTES.map((r) => {
              const Page = PAGES[r];
              return <RouterRoute key={r} path={PATHS[r]} element={<Page />} />;
            })}
            <RouterRoute path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}
