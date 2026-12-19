import { useEffect, useRef, useState } from 'react';
import { CLIENTS } from '../data/clients';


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
      <ul ref={track} className="logo-track list-none m-0 p-0.5 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none]">
        {CLIENTS.map((c) => (
          <li key={c.name} aria-roledescription="slide" className="flex-[0_0_max(150px,calc((100%_-_48px)_/_4))] snap-start h-[120px] border border-line rounded-[10px] bg-white flex flex-col items-center justify-center gap-1 p-3 text-center">
            {c.logo ? (
              <img loading="lazy" decoding="async" src={c.logo} alt={`${c.name} logo`} className="block max-w-full max-h-[72px] object-contain" />
            ) : (
              <>
                <span className="font-heading font-bold text-[16px] text-ink-faint">{c.name}</span>
                <span className="text-[11px] text-ink-faint">Approved logo</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
