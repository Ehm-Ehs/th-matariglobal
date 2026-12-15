import { Link } from 'react-router';
import LogoCarousel from '../components/LogoCarousel';

export default function Home() {
  return (
    <>

      <div id="home-main">

        <section className="hero" aria-labelledby="home-hero-title">
          <img src="/images/truck-highway.webp" className="hero-img" alt="White articulated truck travelling on a highway between golden fields" width="1600" height="900" fetchPriority="high" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% center" }} />
          <div className="hero-shade"></div>
          <div className="wrap" style={{ position: "relative" }}>
            <div style={{ maxWidth: "660px", display: "flex", flexDirection: "column", gap: "22px" }}>
              <h1 id="home-hero-title" className="h1" style={{ color: "#FFFFFF", textWrap: "balance" }}>
                {/* the small line above the slogan is part of the heading so search engines read "haulage company in Lagos" as the page topic */}
                <span className="eyebrow hero-kicker" style={{ color: "#C9A45C", display: "flex", marginBottom: "22px", lineHeight: "1.4" }}>Haulage &amp; Logistics Company in Lagos, Nigeria</span>{" "}
                Moving Businesses <span style={{ color: "#C9A45C" }}>Forward.</span>
              </h1>
              <p className="lead" style={{ color: "#FFFFFF", fontSize: "21px", fontWeight: "500", maxWidth: "580px" }}>Reliable haulage and logistics solutions that keep your business moving.</p>
              <p style={{ color: "#C5CEDA", maxWidth: "580px" }}>At T.H. Matari Global Concept Limited, we help businesses move goods across Nigeria through dependable haulage, logistics coordination and distribution services. From collection to final delivery, we focus on safe handling, timely transportation and reliable service.</p>
              <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
                <Link className="btn btn-gold" to="/contact">Request a Quote <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></Link>
                <Link className="btn btn-ghost" to="/#home-services">Our Services</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="home-who-title">
          <div className="wrap g2" style={{ alignItems: "start" }}>
            <img loading="lazy" decoding="async" src="/images/forklift-loading-trailer.webp" alt="Forklift operator loading pallets of goods onto a trailer at a warehouse" width="1027" height="685" style={{ display: "block", width: "100%", height: "560px", objectFit: "cover", borderRadius: "10px" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="eyebrow">Who we are</span>
              <h2 id="home-who-title" className="h2" style={{ textWrap: "balance" }}>More than moving goods.</h2>
              <p className="lead">T.H. Matari Global Concept Limited is a Nigerian logistics and haulage company providing transportation and logistics support to businesses across the country.</p>
              <p className="muted">We understand that delayed deliveries, unreliable transportation and poor coordination can disrupt business operations and affect customer satisfaction.</p>
              <p className="muted">That is why we focus on providing dependable haulage solutions that help businesses move their products efficiently from one location to another.</p>
              <p className="muted">Through our network of transport partners and coordinated operations, we support businesses with flexible transportation capacity, professional service and a commitment to reliable delivery.</p>
              <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "600", fontSize: "18px", lineHeight: "1.5", paddingLeft: "20px", borderLeft: "3px solid #C9A45C" }}>Our goal is simple: to make the movement of goods easier, safer and more dependable for every business we serve.</p>
              <Link className="link" to="/about">Learn more about Matari <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></Link>
            </div>
          </div>
        </section>

        <section className="sec on-dark" id="home-services" aria-labelledby="home-svc-title" style={{ scrollMarginTop: "80px" }}>
          <div className="wrap">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", marginBottom: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
                <span className="eyebrow">What we do</span>
                <h2 id="home-svc-title" className="h2" style={{ color: "#FFFFFF" }}>Our Services</h2>
                <p className="muted">We provide practical transportation and logistics solutions designed to support business operations and movement of goods across Nigeria.</p>
              </div>
              <Link className="btn btn-ghost" to="/services">Explore all services</Link>
            </div>
            <div className="g3" style={{ alignItems: "stretch" }}>

                <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img loading="lazy" decoding="async" src="/images/truck-loading-dock.webp" alt="White articulated truck being loaded at a warehouse dock" width="422" height="750" style={{ display: "block", width: "100%", height: "200px", objectFit: "cover", objectPosition: "center" }} />
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                    <h3 className="h3" style={{ color: "#FFFFFF", fontSize: "20px" }}>General Haulage</h3>
                    <p className="muted" style={{ flex: "1", fontSize: "15px" }}>We coordinate the transportation of commercial and industrial goods across Nigeria, connecting businesses with suitable trucks for their cargo requirements.</p>
                    <Link className="link" to="/services#services-general-haulage" aria-label="Learn more about General Haulage">Learn more →</Link>
                  </div>
                </article>

                <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img loading="lazy" decoding="async" src="/images/truck-highway.webp" alt="Truck travelling on a highway between fields" width="1600" height="900" style={{ display: "block", width: "100%", height: "200px", objectFit: "cover", objectPosition: "60% center" }} />
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                    <h3 className="h3" style={{ color: "#FFFFFF", fontSize: "20px" }}>Interstate Transportation</h3>
                    <p className="muted" style={{ flex: "1", fontSize: "15px" }}>We arrange long-distance transportation of goods between states, supporting businesses with planned and scheduled cargo movements.</p>
                    <Link className="link" to="/services#services-interstate" aria-label="Learn more about Interstate Transportation">Learn more →</Link>
                  </div>
                </article>

                <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img loading="lazy" decoding="async" src="/images/trucks-row.webp" alt="Row of medium-duty trucks parked side by side" width="1000" height="667" style={{ display: "block", width: "100%", height: "200px", objectFit: "cover", objectPosition: "center" }} />
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                    <h3 className="h3" style={{ color: "#FFFFFF", fontSize: "20px" }}>Truck Sourcing and Coordination</h3>
                    <p className="muted" style={{ flex: "1", fontSize: "15px" }}>We connect customers with suitable third-party truck owners and transport partners based on cargo type, weight, destination and delivery requirements.</p>
                    <Link className="link" to="/services#services-truck-sourcing" aria-label="Learn more about Truck Sourcing and Coordination">Learn more →</Link>
                  </div>
                </article>

                <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img loading="lazy" decoding="async" src="/images/forklift-warehouse.webp" alt="Forklift moving through a warehouse aisle of stacked goods" width="900" height="600" style={{ display: "block", width: "100%", height: "200px", objectFit: "cover", objectPosition: "center" }} />
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                    <h3 className="h3" style={{ color: "#FFFFFF", fontSize: "20px" }}>Distribution Support</h3>
                    <p className="muted" style={{ flex: "1", fontSize: "15px" }}>We coordinate the movement of goods from factories and warehouses to distributors, retailers and other delivery destinations.</p>
                    <Link className="link" to="/services#services-distribution" aria-label="Learn more about Distribution Support">Learn more →</Link>
                  </div>
                </article>

                <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img loading="lazy" decoding="async" src="/images/forklift-curtainside.webp" alt="Forklift loading bagged goods onto a curtain-side truck" width="563" height="750" style={{ display: "block", width: "100%", height: "200px", objectFit: "cover", objectPosition: "center" }} />
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                    <h3 className="h3" style={{ color: "#FFFFFF", fontSize: "20px" }}>Cargo Handling and Delivery Coordination</h3>
                    <p className="muted" style={{ flex: "1", fontSize: "15px" }}>We coordinate loading, dispatch, delivery monitoring and offloading arrangements to support smooth cargo movement.</p>
                    <Link className="link" to="/services#services-cargo-handling" aria-label="Learn more about Cargo Handling and Delivery Coordination">Learn more →</Link>
                  </div>
                </article>

                <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <img loading="lazy" decoding="async" src="/images/traveller-passport.webp" alt="Traveller holding a passport and boarding pass" width="900" height="600" style={{ display: "block", width: "100%", height: "200px", objectFit: "cover", objectPosition: "center" }} />
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                    <h3 className="h3" style={{ color: "#FFFFFF", fontSize: "20px" }}>Travel Booking Assistance</h3>
                    <p className="muted" style={{ flex: "1", fontSize: "15px" }}>We assist customers with travel enquiries and booking arrangements, including flight booking support, subject to availability and confirmation.</p>
                    <Link className="link" to="/travel-enquiry" aria-label="Make a travel booking enquiry">Make a travel enquiry →</Link>
                  </div>
                </article>

            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="home-how-title">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="g2" style={{ alignItems: "end", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span className="eyebrow">How we work</span>
                <h2 id="home-how-title" className="h2" style={{ textWrap: "balance" }}>Every Delivery Deserves Proper Coordination.</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="lead">Our operations are built around planning, coordination and delivery monitoring.</p>
                <p className="muted">Successful transportation involves more than assigning a truck. It requires proper communication, coordination with transport partners, attention to cargo handling and follow-up throughout the delivery process.</p>
              </div>
            </div>
            <ol className="gauto" style={{ listStyle: "none", margin: "0", padding: "0", gap: "16px" }}>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">01</span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Enquiry</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>The client shares the cargo details, pickup location, destination and transportation requirements.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">02</span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Assessment</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We assess the cargo, route, truck capacity and delivery requirements.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">03</span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Truck Coordination</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We source and coordinate a suitable truck through our transport network.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">04</span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Loading and Dispatch</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We coordinate the loading process and dispatch.</p>
                </li>

                <li className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="num" aria-hidden="true">05</span>
                  <h3 className="h3" style={{ fontSize: "18px" }}>Delivery Monitoring</h3>
                  <p className="muted" style={{ fontSize: "15px" }}>We follow up on the movement and confirm delivery.</p>
                </li>

            </ol>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
              <p className="muted" style={{ maxWidth: "640px" }}>Matari provides coordination and follow-up throughout the transportation process, from the first enquiry to confirmed delivery.</p>
              <Link className="btn btn-navy" to="/how-we-work">See our process</Link>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="home-cap-title" style={{ background: "#FFFFFF", borderTop: "1px solid #E3E1DA" }}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="g2" style={{ alignItems: "end", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span className="eyebrow">Transport capacity</span>
                <h2 id="home-cap-title" className="h2" style={{ textWrap: "balance" }}>Truck Capacity and Transportation Options</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="lead">Through our network of transport partners, we coordinate access to different truck types and capacities to meet the transportation needs of businesses across Nigeria.</p>
                <p className="muted">Our team helps customers select suitable vehicles based on cargo weight, dimensions, destination and delivery requirements.</p>
              </div>
            </div>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "20px" }}>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/truck-3t-box.webp" alt="3-ton j5 box truck" width="750" height="534" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>3-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>J5 box truck</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>Compact enclosed truck for smaller commercial goods, cartons, packaged products and local deliveries.</span>
                  </div>
                </li>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/truck-5t-box.webp" alt="5-ton box truck" width="500" height="360" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>5-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>Box truck</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>Suitable for medium-sized cargo, packaged goods, supplies and commercial deliveries requiring an enclosed body.</span>
                  </div>
                </li>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/truck-10t-box.webp" alt="10-ton box truck" width="750" height="562" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>10-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>Box truck</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>Designed for larger volumes of packaged goods and commercial cargo requiring protection from weather exposure.</span>
                  </div>
                </li>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/truck-10t-open.webp" alt="10-ton open / sergent body truck" width="1000" height="562" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>10-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>Open / sergent body truck</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>Suitable for general cargo, industrial materials and goods that do not require a fully enclosed body.</span>
                  </div>
                </li>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/truck-20t-open.webp" alt="20-ton open / sergent body truck" width="927" height="488" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>20-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>Open / sergent body truck</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>Suitable for large-volume industrial goods, bulk materials and heavy commercial cargo.</span>
                  </div>
                </li>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/trailer-30t-open.webp" alt="30-ton open body trailer" width="1000" height="563" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>30-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>Open body trailer</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>For heavy industrial cargo, machinery, construction materials and goods requiring transportation.</span>
                  </div>
                </li>

                <li style={{ flex: "1 1 calc((100% - 60px) / 4)", minWidth: "240px", border: "1px solid #E3E1DA", borderRadius: "10px", background: "#F5F5F2", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                    <div style={{ aspectRatio: "16 / 10", background: "#E7EBEF", overflow: "hidden" }}><img loading="lazy" decoding="async" src="/images/trailer-45t-flatbed.webp" alt="45-ton flatbed trailer" width="1000" height="562" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /></div>


                  <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "28px", color: "#10243D", lineHeight: "1.1" }}>45-ton</span>
                    <span style={{ fontWeight: "600", fontSize: "15px", color: "#3A4A5E" }}>Flatbed trailer</span>
                    <span className="muted" style={{ fontSize: "14px", lineHeight: "1.5", marginTop: "6px" }}>For heavy industrial cargo, machinery, construction materials and goods requiring flatbed transportation.</span>
                  </div>
                </li>

            </ul>
            <div className="g2" style={{ gap: "24px", alignItems: "center" }}>
              <p className="muted">We coordinate suitable transport capacity through our network of transport partners, depending on the nature of each delivery. Our priority is to match every transportation requirement with a suitable vehicle.</p>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><Link className="btn btn-line" to="/contact">Tell us about your cargo</Link></div>
            </div>
          </div>
        </section>

        <section className="sec on-dark" id="home-cargo-protection" aria-labelledby="home-ins-title" style={{ scrollMarginTop: "80px" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px" }}>
            <div style={{ flex: "1 1 280px", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "260px", height: "290px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="260" height="290" viewBox="0 0 260 290" role="img" aria-label="Cargo protection shield">
                  <path d="M130 8 L246 50 V140 C246 210 196 262 130 282 C64 262 14 210 14 140 V50 Z" fill="#162E4C" stroke="#C9A45C" strokeWidth="4"></path>
                  <path d="M130 34 L222 68 V140 C222 196 183 238 130 255 C77 238 38 196 38 140 V68 Z" fill="none" stroke="#C9A45C" strokeOpacity=".35" strokeWidth="2"></path>
                  <rect x="88" y="104" width="84" height="66" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="5"></rect>
                  <path d="M88 126 H172 M130 104 V126" stroke="#FFFFFF" strokeWidth="5"></path>
                  <circle cx="176" cy="178" r="24" fill="#C9A45C"></circle>
                  <path d="M165 178 l8 8 l14 -16" fill="none" stroke="#10243D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
            </div>
            <div style={{ flex: "2 1 460px", display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="eyebrow">Cargo Protection and Insurance Coverage</span>
              <h2 id="home-ins-title" className="h2" style={{ color: "#FFFFFF", textWrap: "balance" }}>Your Cargo. Our Commitment to Protection.</h2>
              <p className="lead">At T.H. Matari Global Concept Limited, we understand the importance of protecting goods throughout transportation.</p>
              <p className="muted">We prioritise responsible cargo handling and coordinate haulage services with insurance arrangements designed to provide protection during transit.</p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px", padding: "22px 24px", border: "1px solid #24426A", borderLeft: "4px solid #C9A45C", borderRadius: "10px", background: "#0F2A47" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "13px", letterSpacing: ".1em", textTransform: "uppercase", color: "#C5CEDA", fontWeight: "600" }}>Insurance coverage of up to</span>
                  <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "800", fontSize: "40px", color: "#C9A45C", lineHeight: "1.1" }}>₦30 million</span>
                  <span style={{ fontWeight: "600", color: "#FFFFFF" }}>per carriage</span>
                </div>
                <p style={{ flex: "1 1 220px", fontSize: "14px", color: "#C5CEDA" }}>Subject to the applicable policy terms, conditions and exclusions.</p>
              </div>
              <p className="muted">We are committed to giving our clients greater confidence and peace of mind when moving their goods.</p>
            </div>
          </div>
        </section>

        <section className="sec on-dark" aria-labelledby="home-ind-title" style={{ background: "#0B1A2C" }}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <div className="g2" style={{ alignItems: "end", gap: "48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span className="eyebrow">Industries and clients</span>
                <h2 id="home-ind-title" className="h2" style={{ color: "#FFFFFF", textWrap: "balance" }}>Supporting Businesses Across Industries</h2>
              </div>
              <p className="lead">We provide haulage and logistics support to businesses that depend on the efficient movement of goods.</p>
            </div>
            <ul className="gauto" style={{ listStyle: "none", margin: "0", padding: "0", gap: "12px", gridTemplateColumns: "repeat(auto-fill, minmax(max(150px, calc((100% - 48px) / 5)), 1fr))" }}>

                <li style={{ position: "relative", height: "300px", borderRadius: "10px", overflow: "hidden", background: "#1A3352" }}>
                  <img loading="lazy" decoding="async" src="/images/food-production-line.webp" alt="Workers on a food manufacturing production line" width="800" height="800" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,26,44,0) 35%, rgba(11,26,44,.9) 100%)" }}></div>
                  <span style={{ position: "absolute", left: "20px", right: "20px", bottom: "18px", fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "18px", color: "#FFFFFF" }}>Manufacturing</span>
                </li>

                <li style={{ position: "relative", height: "300px", borderRadius: "10px", overflow: "hidden", background: "#1A3352" }}>
                  <img loading="lazy" decoding="async" src="/images/warehouse-aisle.webp" alt="Warehouse aisle lined with palletised goods" width="800" height="446" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,26,44,0) 35%, rgba(11,26,44,.9) 100%)" }}></div>
                  <span style={{ position: "absolute", left: "20px", right: "20px", bottom: "18px", fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "18px", color: "#FFFFFF" }}>Warehousing</span>
                </li>

                <li style={{ position: "relative", height: "300px", borderRadius: "10px", overflow: "hidden", background: "#1A3352" }}>
                  <img loading="lazy" decoding="async" src="/images/bagged-pallets.webp" alt="Shrink-wrapped pallets of bagged industrial materials" width="553" height="580" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,26,44,0) 35%, rgba(11,26,44,.9) 100%)" }}></div>
                  <span style={{ position: "absolute", left: "20px", right: "20px", bottom: "18px", fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "18px", color: "#FFFFFF" }}>Industrial Goods</span>
                </li>

                <li style={{ position: "relative", height: "300px", borderRadius: "10px", overflow: "hidden", background: "#1A3352" }}>
                  <img loading="lazy" decoding="async" src="/images/distribution-aerial.webp" alt="Aerial view of trucks at a distribution centre" width="667" height="500" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,26,44,0) 35%, rgba(11,26,44,.9) 100%)" }}></div>
                  <span style={{ position: "absolute", left: "20px", right: "20px", bottom: "18px", fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "18px", color: "#FFFFFF" }}>Distribution</span>
                </li>

                <li style={{ position: "relative", height: "300px", borderRadius: "10px", overflow: "hidden", background: "#1A3352" }}>
                  <img loading="lazy" decoding="async" src="/images/truck-loading-dusk.webp" alt="Truck being loaded with pallets at a warehouse at dusk" width="800" height="800" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,26,44,0) 35%, rgba(11,26,44,.9) 100%)" }}></div>
                  <span style={{ position: "absolute", left: "20px", right: "20px", bottom: "18px", fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "18px", color: "#FFFFFF" }}>Operations</span>
                </li>

            </ul>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "13px", letterSpacing: ".12em", textTransform: "uppercase", color: "#C9A45C" }}>Our target industries include</span>
              <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "10px" }}>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Manufacturing and Industrial Production</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Food and Beverage</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Packaging and Plastics</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Paints and Building Materials</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>FMCG and Consumer Goods</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Agriculture and Agro-processing</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Wholesale and Distribution</li>

                  <li style={{ padding: "8px 16px", border: "1px solid #2A4466", borderRadius: "999px", fontSize: "15px", color: "#E6EAF0" }}>Construction and Infrastructure</li>

              </ul>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
              <p className="muted" style={{ maxWidth: "680px" }}>We understand that every industry has different transportation requirements. Our approach is to provide practical logistics solutions that meet each customer's needs.</p>
              <Link className="btn btn-ghost" to="/industries">View industries</Link>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="home-worked-title" style={{ background: "#FFFFFF", borderBottom: "1px solid #E3E1DA" }}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <span className="eyebrow">Our experience</span>
                <h2 id="home-worked-title" className="h2">Companies We've Worked With</h2>
              </div>
              <Link className="link" to="/about#about-clients">See partners and clients →</Link>
            </div>
            <LogoCarousel />
          </div>
        </section>

        <section className="sec" aria-labelledby="home-cta-title">
          <div className="wrap">
            <div className="on-dark cta-box" style={{ borderRadius: "14px", borderTop: "4px solid #C9A45C", display: "flex", flexWrap: "wrap", gap: "48px", justifyContent: "space-between" }}>
              <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <h2 id="home-cta-title" className="h2" style={{ color: "#FFFFFF", textWrap: "balance" }}>Let's Move Your Business Forward.</h2>
                <p className="lead">Looking for a dependable haulage and logistics partner?</p>
                <p className="muted">Tell us what you need to move, where it is going and when you need it delivered. Our team will be happy to discuss a suitable transportation solution.</p>
                <div className="btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
                  <Link className="btn btn-gold" to="/contact">Request a Quote</Link>
                  <a className="btn btn-ghost" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                </div>
              </div>
              <div className="cta-aside" style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "17px", color: "#FFFFFF" }}>T.H. Matari Global Concept Limited</span>
                <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gap: "14px", color: "#C5CEDA" }}>
                  <li style={{ display: "flex", gap: "12px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" style={{ flex: "none", marginTop: "3px" }} aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg><span><span style={{ color: "#8FA0B5" }}>Phone: </span><a href="tel:+2349030005759" style={{ color: "#FFFFFF" }}>+234 903 000 5759</a></span></li>
                  <li style={{ display: "flex", gap: "12px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" style={{ flex: "none", marginTop: "3px" }} aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg><span><span style={{ color: "#8FA0B5" }}>Email: </span><a href="mailto:info@matariglobal.com" style={{ color: "#FFFFFF" }}>info@matariglobal.com</a></span></li>
                  <li style={{ display: "flex", gap: "12px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" style={{ flex: "none", marginTop: "3px" }} aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg><span><span style={{ color: "#8FA0B5" }}>Address: </span>Mile 12 International Market, Block 17, Kosofe, Lagos 100247</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>


    </>
  );
}
