import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { NAV_FOR, NAV_ITEMS, PATHS, type Route } from '../routes';

const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M9 6l6 6-6 6"></path>
  </svg>
);

export default function Header({ route }: { route?: Route }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const active = route ? NAV_FOR[route] : undefined;
  const { key } = useLocation();

  // close the mobile menu on every navigation
  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={'hdr' + (open ? ' open' : '') + ' font-sans'}>
      <div className="wrap">
        <div className="hdr-in">
          <Link className="logo flex-none whitespace-nowrap" to="/" aria-label="T.H. Matari Global Concept Limited, home">
            <b>T.H. MATARI</b>
            <span>Global Concept Limited</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV_ITEMS.filter((i) => !i.mobileOnly).map(({ route: r, label }) => (
              <Link
                key={r}
                to={PATHS[r]}
                className={r === active ? 'is-active' : '' + ' whitespace-nowrap'}
                aria-current={r === active ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link className="btn btn-gold hdr-cta whitespace-nowrap flex-none" to="/contact">
            Request a Quote
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </Link>
          <button
            ref={btnRef}
            className="menu-btn"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg className="i-open" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16"></path>
            </svg>
            <svg className="i-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18"></path>
            </svg>
          </button>
        </div>

        <nav id="mobile-menu" className="drawer" aria-label="Mobile">
          {NAV_ITEMS.map(({ route: r, label }) => (
            <Link
              key={r}
              to={PATHS[r]}
              className={'d-link' + (r === active ? ' is-active' : '')}
              aria-current={r === active ? 'page' : undefined}
            >
              {label}
              <Chevron />
            </Link>
          ))}
          <div className="grid gap-3 mt-5">
            <Link className="btn btn-gold" to="/contact">Request a Quote</Link>
            <a className="btn btn-ghost" href="tel:+2349030005759">Call us</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
