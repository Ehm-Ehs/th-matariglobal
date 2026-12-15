import { Link } from 'react-router';
import TravelForm from '../components/forms/TravelForm';

export default function TravelEnquiry() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="travelenquiry-pg-title" style={{ paddingBottom: "120px", position: "relative", overflow: "hidden" }}>
          <img src="/images/traveller-passport.webp" alt="" aria-hidden="true" fetchPriority="high" width="900" height="600" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,26,44,.95) 0%, rgba(11,26,44,.85) 50%, rgba(11,26,44,.55) 100%)" }}></div>
          <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/services">Our Services</Link> / <span aria-current="page">Travel Bookings</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>Travel bookings</span>
            <h1 id="travelenquiry-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "52px", maxWidth: "760px" }}>Tell us where you need to go.</h1>
            <p className="lead" style={{ color: "#C5CEDA", maxWidth: "660px" }}>Send your flight or hotel requirements and our team will follow up with options. This is an enquiry service: nothing is booked until our team confirms it with you.</p>
          </div>
        </section>

        <section aria-label="Travel enquiry form and contact options" className="lift" style={{ marginTop: "-80px", paddingBottom: "96px" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>

            <div className="card" style={{ flex: "999 1 560px", minWidth: "0", padding: "40px", boxShadow: "0 10px 40px rgba(11,26,44,.08)" }}>



                <TravelForm />

            </div>

            <aside aria-label="Other ways to reach us" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="on-dark" style={{ borderRadius: "10px", padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <h2 className="h3" style={{ color: "#FFFFFF" }}>Prefer to talk it through?</h2>
                <a className="btn btn-gold" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer" style={{ justifyContent: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path></svg>Chat on WhatsApp</a>
                <a className="btn btn-ghost" href="tel:+2349030005759" style={{ justifyContent: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg>Call us</a>
                <a className="btn btn-ghost" href="mailto:info@matariglobal.com" style={{ justifyContent: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>Email us</a>
              </div>
              <div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <h2 className="h3" style={{ fontSize: "18px" }}>How travel enquiries work</h2>
                <ol style={{ margin: "0", paddingLeft: "20px", display: "grid", gap: "6px" }} className="muted">
                  <li>You send your flight or hotel requirements.</li>
                  <li>Our team checks options with our booking partners.</li>
                  <li>We contact you to confirm details before anything is booked.</li>
                </ol>
              </div>
              <div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <h2 className="h3" style={{ fontSize: "18px" }}>What we help with</h2>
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
