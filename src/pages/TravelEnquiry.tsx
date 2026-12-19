import { Link } from 'react-router';
import TravelForm from '../components/forms/TravelForm';

export default function TravelEnquiry() {
  return (
    <>

      <div>
        <section className="page-hero pb-30 relative overflow-hidden" aria-labelledby="travelenquiry-pg-title">
          <img src="/images/traveller-passport.webp" alt="" aria-hidden="true" fetchPriority="high" width="900" height="600" className="absolute inset-0 w-full h-full object-cover object-[center]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,26,44,.95)_0%,_rgba(11,26,44,.85)_50%,_rgba(11,26,44,.55)_100%)]"></div>
          <div className="wrap relative flex flex-col gap-5">
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/services">Our Services</Link> / <span aria-current="page">Travel Bookings</span></nav>
            <span className="eyebrow text-gold">Travel bookings</span>
            <h1 id="travelenquiry-pg-title" className="h1 text-white text-[52px] max-w-[760px]">Tell us where you need to go.</h1>
            <p className="lead text-mist max-w-[660px]">Send your flight or hotel requirements and our team will follow up with options. This is an enquiry service: nothing is booked until our team confirms it with you.</p>
          </div>
        </section>

        <section aria-label="Travel enquiry form and contact options" className="lift -mt-20 pb-24">
          <div className="wrap flex flex-wrap gap-6 items-start">

            <div className="card flex-[999_1_560px] min-w-0 p-5 sm:p-8 lg:p-10 shadow-[0_10px_40px_rgba(11,26,44,.08)]">



                <TravelForm />

            </div>

            <aside aria-label="Other ways to reach us" className="flex-[1_1_300px] flex flex-col gap-4">
              <div className="on-dark rounded-[10px] p-8 flex flex-col gap-5">
                <h2 className="h3 text-white">Prefer to talk it through?</h2>
                <a className="btn btn-gold justify-start" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path></svg>Chat on WhatsApp</a>
                <a className="btn btn-ghost justify-start" href="tel:+2349030005759"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg>Call us</a>
                <a className="btn btn-ghost justify-start" href="mailto:info@matariglobal.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>Email us</a>
              </div>
              <div className="card p-7 flex flex-col gap-2.5">
                <h2 className="h3 text-[18px]">How travel enquiries work</h2>
                <ol className="muted m-0 pl-5 grid gap-1.5">
                  <li>You send your flight or hotel requirements.</li>
                  <li>Our team checks options with our booking partners.</li>
                  <li>We contact you to confirm details before anything is booked.</li>
                </ol>
              </div>
              <div className="card p-7 flex flex-col gap-2.5">
                <h2 className="h3 text-[18px]">What we help with</h2>
                <p className="muted">Domestic and international flight bookings, and hotel or accommodation reservations.</p>
                <p className="hint">Matari is not an airline, hotel operator or direct booking platform.</p>
              </div>
            </aside>
          </div>
        </section>
      </div>


    </>
  );
}
