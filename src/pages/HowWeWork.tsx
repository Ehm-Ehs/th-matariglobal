import { Link } from 'react-router';

export default function HowWeWork() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="howwework-pg-title" style={{ position: "relative", overflow: "hidden" }}>
          <img src="/images/trucks-row.webp" alt="" aria-hidden="true" fetchPriority="high" width="1000" height="667" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,26,44,.95) 0%, rgba(11,26,44,.85) 50%, rgba(11,26,44,.55) 100%)" }}></div>
          <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">How We Work</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>How we work</span>
            <h1 id="howwework-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "52px", maxWidth: "820px" }}>A structured process behind every assignment.</h1>
            <p className="lead" style={{ color: "#C5CEDA", maxWidth: "680px" }}>Matari coordinates haulage through third-party transport partners. Here is exactly how an assignment moves from your enquiry to delivery confirmation.</p>
          </div>
        </section>

        <section className="sec" aria-labelledby="howwework-ops-title">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="g2" style={{ alignItems: "end", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span className="eyebrow">Our operations</span>
                <h2 id="howwework-ops-title" className="h2" style={{ textWrap: "balance" }}>Every Delivery Deserves Proper Coordination.</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="lead">Our operations are built around planning, coordination and delivery monitoring.</p>
                <p className="muted">Successful transportation involves more than assigning a truck. It requires proper communication, coordination with transport partners, attention to cargo handling and follow-up throughout the delivery process.</p>
              </div>
            </div>
            <ol className="gauto" style={{ listStyle: "none", margin: "0", padding: "0", gap: "16px" }}>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">01</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4zM8 9h8M8 12h5"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Enquiry</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>The client shares the cargo details, pickup location, destination and transportation requirements.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">02</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4h6v3H9zM7 6H5v15h14V6h-2M9 12l2 2 4-4M9 17h6"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Assessment</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We assess the cargo, route, truck capacity and delivery requirements.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">03</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Truck Coordination</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We source and coordinate a suitable truck through our transport network.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">04</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Loading and Dispatch</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We coordinate the loading process and dispatch.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">05</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6"></path></svg></span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Delivery Monitoring</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We follow up on the movement and confirm delivery.</p>
                </li>

            </ol>
            <div className="g2" style={{ gap: "16px" }}>
              <img loading="lazy" decoding="async" src="/images/forklift-flatbed.webp" alt="Forklift loading materials onto a flatbed truck on site" width="1000" height="656" style={{ display: "block", width: "100%", height: "340px", objectFit: "cover", borderRadius: "10px" }} />
              <img loading="lazy" decoding="async" src="/images/truck-loading-dusk.webp" alt="Truck being loaded with pallets at a warehouse at dusk" width="800" height="800" style={{ display: "block", width: "100%", height: "340px", objectFit: "cover", borderRadius: "10px" }} />
            </div>
            <p className="lead" style={{ maxWidth: "760px" }}>At every stage, Matari provides coordination and follow-up, so you always know where your cargo is in the process, from collection to confirmed delivery.</p>
          </div>
        </section>

        <section className="sec" aria-labelledby="howwework-info-title" style={{ background: "#FFFFFF", borderTop: "1px solid #E3E1DA", borderBottom: "1px solid #E3E1DA" }}>
          <div className="wrap g2" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <span className="eyebrow">Before you enquire</span>
              <h2 id="howwework-info-title" className="h2">Information that helps us respond faster.</h2>
              <p className="muted">The more detail you share at the start, the quicker we can assess your requirement and coordinate suitable capacity.</p>
              <div style={{ marginTop: "8px" }}><Link className="btn btn-navy" to="/contact">Start a haulage enquiry</Link></div>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gap: "12px" }}>

                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 20px", border: "1px solid #E3E1DA", borderRadius: "8px", background: "#F5F5F2" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }} aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Cargo description</strong> <span className="muted">— what is being moved and how it is packed</span></span>
                </li>

                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 20px", border: "1px solid #E3E1DA", borderRadius: "8px", background: "#F5F5F2" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }} aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Weight or quantity</strong> <span className="muted">— an estimate is fine</span></span>
                </li>

                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 20px", border: "1px solid #E3E1DA", borderRadius: "8px", background: "#F5F5F2" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }} aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Pickup location</strong> <span className="muted">— town, area or full address</span></span>
                </li>

                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 20px", border: "1px solid #E3E1DA", borderRadius: "8px", background: "#F5F5F2" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }} aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Delivery destination</strong> <span className="muted">— and a receiving contact</span></span>
                </li>

                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 20px", border: "1px solid #E3E1DA", borderRadius: "8px", background: "#F5F5F2" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }} aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Truck type</strong> <span className="muted">— if you know what you need</span></span>
                </li>

                <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 20px", border: "1px solid #E3E1DA", borderRadius: "8px", background: "#F5F5F2" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }} aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Expected pickup date</strong> <span className="muted">— and any timing constraints</span></span>
                </li>

            </ul>
          </div>
        </section>

        <section className="sec" aria-labelledby="howwework-cta-title">
          <div className="wrap">
            <div className="on-dark cta-box" style={{ borderRadius: "14px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px", borderTop: "4px solid #C9A45C" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "600px" }}>
                <h2 id="howwework-cta-title" className="h2" style={{ color: "#FFFFFF" }}>Ready to start?</h2>
                <p className="lead">Send your requirement and our team will take it from stage one.</p>
              </div>
              <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link className="btn btn-gold" to="/contact">Start a haulage enquiry</Link>
                <a className="btn btn-ghost" href="tel:+2349030005759">Call our team</a>
              </div>
            </div>
          </div>
        </section>
      </div>


    </>
  );
}
