import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CLIENTS } from '../data/clients';

const SLIDE: CSSProperties = {
  flex: '0 0 max(150px, calc((100% - 48px) / 4))', scrollSnapAlign: 'start', height: '120px', border: '1px solid #E3E1DA',
  borderRadius: '10px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center',
  justifyContent: 'center', gap: '4px', padding: '12px', textAlign: 'center',
};

/** "Companies we've worked with" slideshow: advances every 3 s, pauses on hover/focus, can be swiped, and stays still for reduced-motion users. */
export default function LogoCarousel() {
  const track = useRef<HTMLUListElement>(null);
  // no auto-scroll for reduced-motion users (checked in the browser; there is no window while pre-building pages)
  const [paused] = useState(() => typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false));
  const [hover, setHover] = useState(false);

  const step = () => {
    const t = track.current;
    const first = t?.firstElementChild as HTMLElement | null;
    if (!t || !first) return;
    const w = first.offsetWidth + 16;
    const max = t.scrollWidth - t.clientWidth;
    if (t.scrollLeft >= max - 4) t.scrollTo({ left: 0 });
    else t.scrollBy({ left: w });
  };

  useEffect(() => {
    if (paused || hover) return;
    const id = window.setInterval(() => step(), 3000);
    return () => window.clearInterval(id);
  }, [paused, hover]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Companies we have worked with"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <ul ref={track} className="logo-track" style={{ listStyle: 'none', margin: '0', padding: '2px', display: 'flex', gap: '16px', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
        {CLIENTS.map((c) => (
          <li key={c.name} aria-roledescription="slide" style={SLIDE}>
            {c.logo ? (
              <img loading="lazy" decoding="async" src={c.logo} alt={`${c.name} logo`} style={{ display: 'block', maxWidth: '100%', maxHeight: '72px', objectFit: 'contain' }} />
            ) : (
              <>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: '700', fontSize: '16px', color: '#5A6575' }}>{c.name}</span>
                <span style={{ fontSize: '11px', color: '#5A6575' }}>Approved logo</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
