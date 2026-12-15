import { Link } from 'react-router';

export default function Services() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="services-pg-title" style={{ position: "relative", overflow: "hidden" }}>
          <img src="/images/flatbed-highway.webp" alt="" aria-hidden="true" fetchPriority="high" width="1000" height="571" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,26,44,.95) 0%, rgba(11,26,44,.85) 50%, rgba(11,26,44,.55) 100%)" }}></div>
          <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Our Services</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>Our services</span>
            <h1 id="services-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "44px", textWrap: "balance" }}>What we can coordinate for your business.</h1>
            <p className="lead" style={{ color: "#C5CEDA", maxWidth: "680px" }}>We provide practical transportation and logistics solutions designed to support business operations and movement of goods across Nigeria.</p>
            <nav aria-label="Jump to service" style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "8px" }}>
              <Link className="btn btn-ghost" to="/services#services-general-haulage" style={{ fontSize: "14px" }}>General Haulage</Link>
              <Link className="btn btn-ghost" to="/services#services-interstate" style={{ fontSize: "14px" }}>Interstate Transportation</Link>
              <Link className="btn btn-ghost" to="/services#services-truck-sourcing" style={{ fontSize: "14px" }}>Truck Sourcing and Coordination</Link>
              <Link className="btn btn-ghost" to="/services#services-distribution" style={{ fontSize: "14px" }}>Distribution Support</Link>
              <Link className="btn btn-ghost" to="/services#services-cargo-handling" style={{ fontSize: "14px" }}>Cargo Handling and Delivery Coordination</Link>
              <Link className="btn btn-ghost" to="/services#services-travel-bookings" style={{ fontSize: "14px" }}>Travel Booking Assistance</Link>
            </nav>
          </div>
        </section>


          <section className="sec" id="services-general-haulage" aria-labelledby="services-h-general-haulage" style={{ scrollMarginTop: "80px" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              <span className="eyebrow">Service 01</span>
              <h2 id="services-h-general-haulage" className="h2" style={{ textWrap: "balance" }}>General Haulage</h2>
            </div>
            <div className="wrap g2" style={{ alignItems: "start" }}>
              <img loading="lazy" decoding="async" src="/images/truck-loading-dock.webp" alt="White articulated truck being loaded at a warehouse dock" width="422" height="750" style={{ display: "block", width: "100%", height: "420px", objectFit: "cover", objectPosition: "center", borderRadius: "10px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="lead">We coordinate the transportation of commercial and industrial goods across Nigeria, connecting businesses with suitable trucks for their cargo requirements.</p>
                <div className="g2" style={{ gap: "16px", alignItems: "stretch" }}>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>Who it's for</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Manufacturers, distributors and traders moving raw materials, packaged goods, palletised stock or industrial products by road.</p>
                  </div>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>To get started</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Cargo description, estimated weight or quantity, pickup and delivery locations, and preferred date.</p>
                  </div>
                </div>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for General Haulage">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec" id="services-interstate" aria-labelledby="services-h-interstate" style={{ scrollMarginTop: "80px", background: "#FFFFFF", borderTop: "1px solid #E3E1DA", borderBottom: "1px solid #E3E1DA" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              <span className="eyebrow">Service 02</span>
              <h2 id="services-h-interstate" className="h2" style={{ textWrap: "balance" }}>Interstate Transportation</h2>
            </div>
            <div className="wrap g2" style={{ alignItems: "start" }}>
              <img loading="lazy" decoding="async" src="/images/truck-highway.webp" alt="Truck travelling on a highway between fields" width="1600" height="900" style={{ display: "block", width: "100%", height: "420px", objectFit: "cover", objectPosition: "60% center", borderRadius: "10px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="lead">We arrange long-distance transportation of goods between states, supporting businesses with planned and scheduled cargo movements.</p>
                <div className="g2" style={{ gap: "16px", alignItems: "stretch" }}>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>Who it's for</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Businesses that supply customers, branches or depots in other states, whether for one-off loads or regular scheduled runs.</p>
                  </div>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>To get started</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Origin and destination states, cargo type, weight or quantity, and pickup date.</p>
                  </div>
                </div>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Interstate Transportation">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec" id="services-truck-sourcing" aria-labelledby="services-h-truck-sourcing" style={{ scrollMarginTop: "80px" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              <span className="eyebrow">Service 03</span>
              <h2 id="services-h-truck-sourcing" className="h2" style={{ textWrap: "balance" }}>Truck Sourcing and Coordination</h2>
            </div>
            <div className="wrap g2" style={{ alignItems: "start" }}>
              <img loading="lazy" decoding="async" src="/images/trucks-row.webp" alt="Row of medium-duty trucks parked side by side" width="1000" height="667" style={{ display: "block", width: "100%", height: "420px", objectFit: "cover", objectPosition: "center", borderRadius: "10px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="lead">We connect customers with suitable third-party truck owners and transport partners based on cargo type, weight, destination and delivery requirements.</p>
                <div className="g2" style={{ gap: "16px", alignItems: "stretch" }}>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>Who it's for</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Businesses that need the right truck for a specific load without having to find and negotiate with truck owners themselves.</p>
                  </div>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>To get started</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Cargo type, weight, destination, delivery requirements and preferred loading date.</p>
                  </div>
                </div>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Truck Sourcing and Coordination">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec" id="services-distribution" aria-labelledby="services-h-distribution" style={{ scrollMarginTop: "80px", background: "#FFFFFF", borderTop: "1px solid #E3E1DA", borderBottom: "1px solid #E3E1DA" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              <span className="eyebrow">Service 04</span>
              <h2 id="services-h-distribution" className="h2" style={{ textWrap: "balance" }}>Distribution Support</h2>
            </div>
            <div className="wrap g2" style={{ alignItems: "start" }}>
              <img loading="lazy" decoding="async" src="/images/forklift-warehouse.webp" alt="Forklift moving through a warehouse aisle of stacked goods" width="900" height="600" style={{ display: "block", width: "100%", height: "420px", objectFit: "cover", objectPosition: "center", borderRadius: "10px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="lead">We coordinate the movement of goods from factories and warehouses to distributors, retailers and other delivery destinations.</p>
                <div className="g2" style={{ gap: "16px", alignItems: "stretch" }}>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>Who it's for</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Manufacturers, FMCG companies, wholesalers and distributors with regular outbound deliveries to multiple destinations.</p>
                  </div>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>To get started</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Collection points, delivery destinations, volumes and how often deliveries are needed.</p>
                  </div>
                </div>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Distribution Support">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec" id="services-cargo-handling" aria-labelledby="services-h-cargo-handling" style={{ scrollMarginTop: "80px" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              <span className="eyebrow">Service 05</span>
              <h2 id="services-h-cargo-handling" className="h2" style={{ textWrap: "balance" }}>Cargo Handling and Delivery Coordination</h2>
            </div>
            <div className="wrap g2" style={{ alignItems: "start" }}>
              <img loading="lazy" decoding="async" src="/images/forklift-curtainside.webp" alt="Forklift loading bagged goods onto a curtain-side truck" width="563" height="750" style={{ display: "block", width: "100%", height: "420px", objectFit: "cover", objectPosition: "center", borderRadius: "10px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="lead">We coordinate loading, dispatch, delivery monitoring and offloading arrangements to support smooth cargo movement.</p>
                <div className="g2" style={{ gap: "16px", alignItems: "stretch" }}>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>Who it's for</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Operations and supply-chain teams that want loading, dispatch, delivery monitoring and offloading arranged through one point of contact.</p>
                  </div>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>To get started</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Loading point details, cargo handling needs, delivery contact and any documentation requirements.</p>
                  </div>
                </div>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Cargo Handling and Delivery Coordination">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec" id="services-travel-bookings" aria-labelledby="services-h-travel-bookings" style={{ scrollMarginTop: "80px", background: "#FFFFFF", borderTop: "1px solid #E3E1DA", borderBottom: "1px solid #E3E1DA" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
              <span className="eyebrow">Service 06</span>
              <h2 id="services-h-travel-bookings" className="h2" style={{ textWrap: "balance" }}>Travel Booking Assistance</h2>
            </div>
            <div className="wrap g2" style={{ alignItems: "start" }}>
              <img loading="lazy" decoding="async" src="/images/traveller-passport.webp" alt="Traveller holding a passport and boarding pass" width="900" height="600" style={{ display: "block", width: "100%", height: "420px", objectFit: "cover", objectPosition: "center", borderRadius: "10px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="lead">We assist customers with travel enquiries and booking arrangements, including flight booking support, subject to availability and confirmation.</p>
                <div className="g2" style={{ gap: "16px", alignItems: "stretch" }}>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>Who it's for</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Individuals, business travellers and organisations who need help arranging flights. Please note: submitting an enquiry does not confirm a booking. Bookings are only confirmed once our team has checked availability and agreed the details with you.</p>
                  </div>
                  <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: ".06em", textTransform: "uppercase", color: "#7D5F24" }}>To get started</span>
                    <p className="muted" style={{ fontSize: "15px" }}>Destination, travel dates, number of travellers and any preferences.</p>
                  </div>
                </div>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-navy" to="/travel-enquiry" aria-label="Enquire about travel bookings">Enquire About Travel Bookings</Link>
                  <a className="btn btn-line" href="tel:+2349030005759">Call our team</a>
                </div>
              </div>
            </div>
          </section>


        <section className="sec" aria-labelledby="services-cta-title" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="on-dark cta-box" style={{ borderRadius: "14px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px", borderTop: "4px solid #C9A45C" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "600px" }}>
                <h2 id="services-cta-title" className="h2" style={{ color: "#FFFFFF" }}>Tell us what you need to move.</h2>
                <p className="lead">Not sure which service fits? Describe your cargo and route and we'll advise.</p>
              </div>
              <Link className="btn btn-gold" to="/contact">Start a haulage enquiry</Link>
            </div>
          </div>
        </section>
      </div>


    </>
  );
}
