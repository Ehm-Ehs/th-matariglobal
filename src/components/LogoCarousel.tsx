import { useEffect, useRef, useState } from 'react';
import { PARTNERS } from '../data/partners';

/**
 * "Our Partners" slideshow: one logo at a time, moving on every 3 s. It pauses on hover/focus, can be swiped,
 * has dots to jump to a logo, and stays still for reduced-motion users.
 */
export default function LogoCarousel() {
  const track = useRef<HTMLUListElement>(null);
  // no auto-play for reduced-motion users (checked in the browser; there is no window while pre-building pages)
  const [still] = useState(() => typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false));
  const [hover, setHover] = useState(false);
  const [current, setCurrent] = useState(0);

  const go = (i: number) => {
    const t = track.current;
    if (!t) return;
    const n = (i + PARTNERS.length) % PARTNERS.length;
    t.scrollTo({ left: n * t.clientWidth });
  };

  // keep the dots in step with swipes and auto-play
  const onScroll = () => {
    const t = track.current;
    if (t) setCurrent(Math.round(t.scrollLeft / t.clientWidth));
  };

  useEffect(() => {
    if (still || hover || PARTNERS.length < 2) return;
    const id = window.setInterval(() => go(current + 1), 3000);
    return () => window.clearInterval(id);
  }, [still, hover, current]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our partners"
      className="w-full max-w-[480px] mx-auto flex flex-col items-center gap-4"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <ul ref={track} onScroll={onScroll} className="logo-track w-full list-none m-0 p-0 flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none]">
        {PARTNERS.map((p, i) => (
          <li
            key={p.name}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${PARTNERS.length}`}
            className="flex-[0_0_100%] snap-start h-[180px] bg-white flex flex-col items-center justify-center gap-3.5 p-6 text-center"
          >
            <img loading="lazy" decoding="async" src={p.logo} alt={`${p.name} logo`} style={{ height: p.logoHeight }} className="block max-w-full object-contain" />
            <span className="text-[14px] font-semibold text-ink-faint">{p.name}</span>
          </li>
        ))}
      </ul>
      {PARTNERS.length > 1 && (
        <div className="flex gap-1">
          {PARTNERS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === current || undefined}
              className="w-8 h-8 flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer"
            >
              <span className={'block h-2.5 rounded-full transition-all ' + (i === current ? 'w-6 bg-gold' : 'w-2.5 bg-line')}></span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
