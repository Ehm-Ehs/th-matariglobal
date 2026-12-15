import { Link } from 'react-router';
import QuoteForm from '../components/forms/QuoteForm';

export default function Contact() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="contact-pg-title" style={{ paddingBottom: "120px", position: "relative", overflow: "hidden" }}>
          <img src="/images/truck-highway.webp" alt="" aria-hidden="true" fetchPriority="high" width="1600" height="900" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% center" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,26,44,.95) 0%, rgba(11,26,44,.85) 50%, rgba(11,26,44,.55) 100%)" }}></div>
          <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Contact</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>Request a quote</span>
            <h1 id="contact-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "52px", maxWidth: "760px" }}>Tell us what you need to move.</h1>
            <p className="lead" style={{ color: "#C5CEDA", maxWidth: "640px" }}>Complete the form and our team will review your requirement and respond with next steps. Prefer to talk? Call or WhatsApp us.</p>
          </div>
        </section>

        <section aria-label="Enquiry form and contact options" className="lift" style={{ marginTop: "-80px", paddingBottom: "96px" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>

            <div className="card" style={{ flex: "999 1 560px", minWidth: "0", padding: "40px", boxShadow: "0 10px 40px rgba(11,26,44,.08)" }}>



                <QuoteForm />

            </div>

            <aside aria-label="Other ways to reach us" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="on-dark" style={{ borderRadius: "10px", padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <h2 className="h3" style={{ color: "#FFFFFF" }}>Speak with our team</h2>
                <a className="btn btn-gold" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer" style={{ justifyContent: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path></svg>Chat on WhatsApp</a>
                <a className="btn btn-ghost" href="tel:+2349030005759" style={{ justifyContent: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg>Call us</a>
                <a className="btn btn-ghost" href="mailto:info@matariglobal.com" style={{ justifyContent: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>Email us</a>
              </div>
              <div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h2 className="h3" style={{ fontSize: "18px" }}>Office</h2>
                <p style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="1.8" style={{ flex: "none", marginTop: "3px" }} aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg><span>Mile 12 International Market, Block 17, Kosofe, Lagos 100247</span></p>
                <p className="muted" style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="1.8" strokeLinecap="round" style={{ flex: "none", marginTop: "3px" }} aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg><span>Monday – Friday: 8:00am – 5:00pm<br />Saturday: 9:00am – 1:00pm</span></p>
                <iframe className="map-embed" title="Map showing the office location" src="https://www.google.com/maps?q=Mile%2012%20International%20Market%2C%20Lagos&amp;z=16&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ display: "block", width: "100%", height: "220px", border: "0", borderRadius: "8px", background: "#E7EBEF" }}></iframe>
                <a className="link" href="https://www.google.com/maps/search/?api=1&amp;query=Mile+12+International+Market%2C+Lagos" target="_blank" rel="noopener noreferrer">Open in Google Maps →</a>
              </div>
              <div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <h2 className="h3" style={{ fontSize: "18px" }}>What happens next</h2>
                <ol style={{ margin: "0", paddingLeft: "20px", display: "grid", gap: "6px" }} className="muted">
                  <li>We review your requirement.</li>
                  <li>We may call to clarify details.</li>
                  <li>We confirm availability and next steps.</li>
                </ol>
              </div>
            </aside>
          </div>
        </section>
      </div>


    </>
  );
}
