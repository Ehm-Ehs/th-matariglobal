import { Link } from 'react-router';
import { CLIENTS } from '../data/clients';

export default function About() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="about-pg-title" style={{ position: "relative", overflow: "hidden" }}>
          <img src="/images/truck-loading-dusk.webp" alt="" aria-hidden="true" fetchPriority="high" width="800" height="800" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,26,44,.95) 0%, rgba(11,26,44,.85) 50%, rgba(11,26,44,.55) 100%)" }}></div>
          <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">About Us</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>About T.H. Matari</span>
            <h1 id="about-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "52px", maxWidth: "860px", textWrap: "balance" }}>Moving Businesses Forward Through Reliable Logistics.</h1>
            <p className="lead" style={{ color: "#DCE2EA", maxWidth: "660px" }}>We provide haulage and logistics coordination services that help businesses move goods safely and efficiently across Nigeria.</p>
            <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "4px" }}>
              <Link className="btn btn-gold" to="/contact">Request a Quote</Link>
              <Link className="btn btn-ghost" to="/services">Our Services</Link>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-who-title">
          <div className="wrap g2" style={{ alignItems: "start" }}>
            <img loading="lazy" decoding="async" src="/images/forklift-loading-trailer.webp" alt="Forklift operator loading pallets onto a trailer" width="1027" height="685" style={{ display: "block", width: "100%", height: "520px", objectFit: "cover", borderRadius: "10px" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="eyebrow">Who we are</span>
              <h2 id="about-who-title" className="h2" style={{ textWrap: "balance" }}>A dependable partner for moving goods.</h2>
              <p className="lead">T.H. Matari Global Concept Limited is a Nigerian haulage and logistics company supporting manufacturers, distributors and other businesses with dependable transportation solutions.</p>
              <p className="muted">We understand that moving goods is more than getting cargo from one location to another. Businesses need reliable transportation, proper coordination, timely communication and careful handling of their consignments.</p>
              <p className="muted">At Matari, we work with a network of transport partners to provide suitable truck capacity for different cargo types, routes and delivery requirements. From the initial enquiry to delivery follow-up, we coordinate the process to make goods movement easier for our clients.</p>
              <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "600", fontSize: "18px", lineHeight: "1.5", paddingLeft: "20px", borderLeft: "3px solid #C9A45C" }}>Our focus is to help businesses transport their products with confidence while they concentrate on running their operations.</p>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-story-title" style={{ background: "#FFFFFF", borderTop: "1px solid #E3E1DA", borderBottom: "1px solid #E3E1DA" }}>
          <div className="wrap g2" style={{ alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="eyebrow">Our story</span>
              <h2 id="about-story-title" className="h2" style={{ textWrap: "balance" }}>Built to solve real transport challenges.</h2>
              <p className="lead">T.H. Matari Global Concept Limited was established to support businesses with practical and dependable haulage and logistics solutions.</p>
              <p className="muted">We recognise the challenges businesses face when arranging transportation, including truck availability, delivery coordination and communication across different locations.</p>
              <p className="muted">Our approach is built around understanding each client's needs, sourcing suitable transportation capacity and maintaining clear communication throughout the delivery process.</p>
              <p className="muted">As we grow, we remain committed to building strong business relationships and providing logistics support that businesses can depend on.</p>
            </div>
            <img loading="lazy" decoding="async" src="/images/covered-truck-depot.webp" alt="Medium-duty covered body truck in a depot" width="1000" height="750" style={{ display: "block", width: "100%", height: "460px", objectFit: "cover", borderRadius: "10px" }} />
          </div>
        </section>

        <section className="sec on-dark" aria-label="Mission and vision">
          <div className="wrap g2" style={{ alignItems: "stretch", gap: "24px" }}>
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "3px solid #C9A45C" }}>
              <span className="eyebrow">Our mission</span>
              <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "600", lineHeight: "1.5", color: "#FFFFFF" }}>To provide reliable, efficient and professionally coordinated haulage and logistics solutions that help businesses move goods safely, meet delivery commitments and manage their transportation needs with confidence.</p>
              <p className="muted">Through operational excellence, strategic partnerships and customer-focused service, we are committed to creating value for our clients and contributing to a more connected supply chain.</p>
            </div>
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: "16px", borderTop: "3px solid #C9A45C" }}>
              <span className="eyebrow">Our vision</span>
              <p style={{ fontFamily: "Montserrat, sans-serif", fontSize: "20px", fontWeight: "600", lineHeight: "1.5", color: "#FFFFFF" }}>To become a leading and trusted logistics and transportation company in Nigeria and across Africa, recognised for operational excellence, service reliability, innovation and lasting business partnerships.</p>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-apart-title">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
              <span className="eyebrow">What sets us apart</span>
              <h2 id="about-apart-title" className="h2">Why businesses work with Matari.</h2>
            </div>
            <div className="gauto">

                <div className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4zM8 9h8M8 12h5"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Reliable Coordination</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We manage communication and follow-up from the initial enquiry through delivery.</p>
                </div>

                <div className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Flexible Truck Capacity</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We coordinate access to different truck types and sizes to suit varying cargo and transportation needs.</p>
                </div>

                <div className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Interstate Reach</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We support cargo movement across Lagos and other states in Nigeria.</p>
                </div>

                <div className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Cargo Protection</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>Insurance coverage of up to ₦30 million per carriage, subject to the applicable policy terms, conditions and exclusions.</p>
                </div>

                <div className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Business-Focused Service</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We understand that transportation affects business operations, and we work to provide responsive and professional support.</p>
                </div>

            </div>
          </div>
        </section>

        <section className="sec" id="about-partners" aria-labelledby="about-partners-title" style={{ background: "#FFFFFF", borderTop: "1px solid #E3E1DA", scrollMarginTop: "80px" }}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            <div className="g2" style={{ alignItems: "end", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span className="eyebrow">Business relationships</span>
                <h2 id="about-partners-title" className="h2">Our Partners</h2>
              </div>
              <p className="muted">Companies and organisations with which Matari has established business partnerships and working relationships.</p>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px", maxWidth: "840px" }}>

                <li style={{ height: "180px", border: "1px solid #E3E1DA", borderRadius: "12px", background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px", padding: "28px 32px", textAlign: "center" }}>
                  <img loading="lazy" decoding="async" src="/images/logo-sonnex-packaging.png" alt="Sonnex Packaging Nigeria logo" style={{ display: "block", maxWidth: "100%", height: "52px", objectFit: "contain" }} />
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6575" }}>Sonnex Packaging Nigeria</span>
                </li>

                <li style={{ height: "180px", border: "1px solid #E3E1DA", borderRadius: "12px", background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px", padding: "28px 32px", textAlign: "center" }}>
                  <img loading="lazy" decoding="async" src="/images/logo-meyer.png" alt="Meyer Plc logo" style={{ display: "block", maxWidth: "100%", height: "84px", objectFit: "contain" }} />
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6575" }}>Meyer Plc</span>
                </li>

            </ul>
          </div>
        </section>

        <section className="sec" id="about-clients" aria-labelledby="about-clients-title" style={{ scrollMarginTop: "80px" }}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            <div className="g2" style={{ alignItems: "end", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span className="eyebrow">Our experience</span>
                <h2 id="about-clients-title" className="h2">Companies We've Worked With</h2>
              </div>
              <p className="muted">Businesses Matari has supported with haulage, transportation and logistics services.</p>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(max(140px, calc((100% - 3px) / 4)), 1fr))", gap: "1px", background: "#E3E1DA", border: "1px solid #E3E1DA", borderRadius: "10px", overflow: "hidden" }}>

                {CLIENTS.map((c) => (
                  <li key={c.name} style={{ height: "120px", background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", padding: "16px", textAlign: "center" }}>
                  {c.logo ? <img loading="lazy" decoding="async" src={c.logo} alt={`${c.name} logo`} style={{ display: "block", maxWidth: "100%", maxHeight: "72px", objectFit: "contain" }} /> : <><span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "17px", color: "#5A6575" }}>{c.name}</span>
                  <span style={{ fontSize: "12px", color: "#5A6575" }}>Approved logo</span></>}
                </li>
                ))}

            </ul>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-cta-title" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="on-dark cta-box" style={{ borderRadius: "14px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px", borderTop: "4px solid #C9A45C" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "640px" }}>
                <h2 id="about-cta-title" className="h2" style={{ color: "#FFFFFF" }}>Let's Move Your Business Forward.</h2>
                <p className="lead">Whether you need transportation for a single delivery or regular business distribution, our team is ready to understand your requirements and coordinate a suitable solution.</p>
              </div>
              <Link className="btn btn-gold" to="/contact">Request a Quote</Link>
            </div>
          </div>
        </section>
      </div>


    </>
  );
}
