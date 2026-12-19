import { Link, useLocation } from 'react-router';

export default function Footer() {
  // The enquiry pages already have WhatsApp next to the form, so the floating button would only cover the form there.
  const { pathname } = useLocation();
  const showFab = !/^\/(contact|travel-enquiry|transport-partners)\/?$/.test(pathname);
  return (
    <>
    <footer className="ftr bg-navy-deep text-mist">
      <div className="wrap pt-18 pb-10">
        <div className="ftr-grid">
          <div className="flex flex-col gap-4">
            <Link className="logo" to="/" aria-label="T.H. Matari, home"><b>T.H. MATARI</b><span>Global Concept Limited</span></Link>
            <p className="italic text-gold font-heading font-semibold">Moving Businesses Forward.</p>
            <p className="max-w-[320px]">Haulage and logistics coordination for businesses across Nigeria, delivered through trusted transportation partners.</p>
            <div className="flex gap-2.5 mt-1">
              <a className="soc" href="https://www.instagram.com/thmatari.co" target="_blank" rel="noopener noreferrer" aria-label="Matari on Instagram (@thmatari.co, opens in a new tab)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor"></circle></svg></a>
              <a className="soc" href="https://www.facebook.com/share/1Mc5eQFNqx/" target="_blank" rel="noopener noreferrer" aria-label="Matari on Facebook (opens in a new tab)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 009 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 011-1H15z"></path></svg></a>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul className="list-none m-0 p-0 grid gap-1">
              <li><Link to="/" className="inline-block py-1.5 px-0">Home</Link></li>
              <li><Link to="/about" className="inline-block py-1.5 px-0">About Us</Link></li>
              <li><Link to="/how-we-work" className="inline-block py-1.5 px-0">How We Work</Link></li>
              <li><Link to="/industries" className="inline-block py-1.5 px-0">Industries We Serve</Link></li>
              <li><Link to="/transport-partners" className="inline-block py-1.5 px-0">Transport Partners</Link></li>
              <li><Link to="/contact" className="inline-block py-1.5 px-0">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="list-none m-0 p-0 grid gap-1">
              <li><Link to="/services" className="inline-block py-1.5 px-0">General Haulage</Link></li>
              <li><Link to="/services" className="inline-block py-1.5 px-0">Interstate Transportation</Link></li>
              <li><Link to="/services" className="inline-block py-1.5 px-0">Truck Sourcing & Coordination</Link></li>
              <li><Link to="/services" className="inline-block py-1.5 px-0">Distribution Support</Link></li>
              <li><Link to="/services" className="inline-block py-1.5 px-0">Cargo Handling & Delivery Coordination</Link></li>
              <li><Link to="/travel-enquiry" className="inline-block py-1.5 px-0">Travel Booking Assistance</Link></li>
              <li><Link to="/contact" className="inline-block py-1.5 px-0 text-gold font-semibold">Request a Quote →</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul className="list-none m-0 p-0 grid gap-3">
              <li className="flex gap-3 items-start"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="mt-1 flex-none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg><a href="tel:+2349030005759">+234 903 000 5759</a></li>
              <li className="flex gap-3 items-start"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="mt-1 flex-none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg><a href="mailto:info@matariglobal.com">info@matariglobal.com</a></li>
              <li className="flex gap-3 items-start"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="mt-1 flex-none" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path></svg><a href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
              <li className="flex gap-3 items-start"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="mt-1 flex-none" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg><span>Mile 12 International Market, Block 17, Kosofe, Lagos 100247</span></li>
              <li className="flex gap-3 items-start"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" strokeLinecap="round" className="mt-1 flex-none" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg><span>Mon – Fri: 8:00am – 5:00pm<br />Sat: 9:00am – 1:00pm</span></li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <p>© {new Date().getFullYear()} T.H. Matari Global Concept Limited. All rights reserved.</p>
          <ul className="ftr-legal">
            <li>
              <Link to="/privacy">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"></path><path d="M9 12l2 2 4-4"></path></svg>
                Privacy Policy
              </Link>
            </li>
            <li>
              <a href="https://www.instagram.com/thmatari.co" target="_blank" rel="noopener noreferrer" aria-label="Instagram @thmatari.co (opens in a new tab)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor"></circle></svg>
                @thmatari.co
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
    {showFab && (<a className="fab" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer" aria-label="Chat with Matari on WhatsApp (opens in a new tab)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path><path d="M9 10c.5 2 2 3.5 4 4l1-1.2 1.8.8"></path></svg><span className="fab-label" aria-hidden="true">Chat with us</span></a>)}
    </>
  );
}
