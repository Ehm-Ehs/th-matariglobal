import { Link } from 'react-router';

export default function Services() {
  return (
    <>

      <div>
        <section className="page-hero relative overflow-hidden" aria-labelledby="services-pg-title">
          <img src="/images/flatbed-highway.webp" alt="" aria-hidden="true" fetchPriority="high" width="1000" height="571" className="absolute inset-0 w-full h-full object-cover object-[center]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,26,44,.95)_0%,_rgba(11,26,44,.85)_50%,_rgba(11,26,44,.55)_100%)]"></div>
          <div className="wrap relative flex flex-col gap-5">
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Our Services</span></nav>
            <span className="eyebrow text-gold">Our services</span>
            <h1 id="services-pg-title" className="h1 text-white text-[44px] text-balance">What we can coordinate for your business.</h1>
            <p className="lead text-mist max-w-[680px]">We provide practical transportation and logistics solutions designed to support business operations and movement of goods across Nigeria.</p>
            <nav aria-label="Jump to service" className="flex flex-wrap gap-2.5 mt-2">
              <Link className="btn btn-ghost text-[14px]" to="/services#services-general-haulage">General Haulage</Link>
              <Link className="btn btn-ghost text-[14px]" to="/services#services-interstate">Interstate Transportation</Link>
              <Link className="btn btn-ghost text-[14px]" to="/services#services-truck-sourcing">Truck Sourcing and Coordination</Link>
              <Link className="btn btn-ghost text-[14px]" to="/services#services-distribution">Distribution Support</Link>
              <Link className="btn btn-ghost text-[14px]" to="/services#services-cargo-handling">Cargo Handling and Delivery Coordination</Link>
              <Link className="btn btn-ghost text-[14px]" to="/services#services-travel-bookings">Travel Booking Assistance</Link>
            </nav>
          </div>
        </section>


          <section className="sec scroll-mt-20" id="services-general-haulage" aria-labelledby="services-h-general-haulage">
            <div className="wrap flex flex-col gap-4 mb-10">
              <span className="eyebrow">Service 01</span>
              <h2 id="services-h-general-haulage" className="h2 text-balance">General Haulage</h2>
            </div>
            <div className="wrap g2 items-start">
              <img loading="lazy" decoding="async" src="/images/truck-loading-dock.webp" alt="White articulated truck being loaded at a warehouse dock" width="422" height="750" className="block w-full h-[420px] object-cover object-[center] rounded-[10px]" />
              <div className="flex flex-col gap-5">
                <p className="lead">We coordinate the transportation of commercial and industrial goods across Nigeria, connecting businesses with suitable trucks for their cargo requirements.</p>
                <div className="g2 gap-4 items-stretch">
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">Who it's for</span>
                    <p className="muted text-[15px]">Manufacturers, distributors and traders moving raw materials, packaged goods, palletised stock or industrial products by road.</p>
                  </div>
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">To get started</span>
                    <p className="muted text-[15px]">Cargo description, estimated weight or quantity, pickup and delivery locations, and preferred date.</p>
                  </div>
                </div>
                <div className="btn-row flex flex-wrap gap-3">
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for General Haulage">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec scroll-mt-20 bg-white border-t border-t-line border-b border-b-line" id="services-interstate" aria-labelledby="services-h-interstate">
            <div className="wrap flex flex-col gap-4 mb-10">
              <span className="eyebrow">Service 02</span>
              <h2 id="services-h-interstate" className="h2 text-balance">Interstate Transportation</h2>
            </div>
            <div className="wrap g2 items-start">
              <img loading="lazy" decoding="async" src="/images/truck-highway.webp" alt="Truck travelling on a highway between fields" width="1600" height="900" className="block w-full h-[420px] object-cover object-[60%_center] rounded-[10px]" />
              <div className="flex flex-col gap-5">
                <p className="lead">We arrange long-distance transportation of goods between states, supporting businesses with planned and scheduled cargo movements.</p>
                <div className="g2 gap-4 items-stretch">
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">Who it's for</span>
                    <p className="muted text-[15px]">Businesses that supply customers, branches or depots in other states, whether for one-off loads or regular scheduled runs.</p>
                  </div>
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">To get started</span>
                    <p className="muted text-[15px]">Origin and destination states, cargo type, weight or quantity, and pickup date.</p>
                  </div>
                </div>
                <div className="btn-row flex flex-wrap gap-3">
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Interstate Transportation">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec scroll-mt-20" id="services-truck-sourcing" aria-labelledby="services-h-truck-sourcing">
            <div className="wrap flex flex-col gap-4 mb-10">
              <span className="eyebrow">Service 03</span>
              <h2 id="services-h-truck-sourcing" className="h2 text-balance">Truck Sourcing and Coordination</h2>
            </div>
            <div className="wrap g2 items-start">
              <img loading="lazy" decoding="async" src="/images/trucks-row.webp" alt="Row of medium-duty trucks parked side by side" width="1000" height="667" className="block w-full h-[420px] object-cover object-[center] rounded-[10px]" />
              <div className="flex flex-col gap-5">
                <p className="lead">We connect customers with suitable third-party truck owners and transport partners based on cargo type, weight, destination and delivery requirements.</p>
                <div className="g2 gap-4 items-stretch">
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">Who it's for</span>
                    <p className="muted text-[15px]">Businesses that need the right truck for a specific load without having to find and negotiate with truck owners themselves.</p>
                  </div>
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">To get started</span>
                    <p className="muted text-[15px]">Cargo type, weight, destination, delivery requirements and preferred loading date.</p>
                  </div>
                </div>
                <div className="btn-row flex flex-wrap gap-3">
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Truck Sourcing and Coordination">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec scroll-mt-20 bg-white border-t border-t-line border-b border-b-line" id="services-distribution" aria-labelledby="services-h-distribution">
            <div className="wrap flex flex-col gap-4 mb-10">
              <span className="eyebrow">Service 04</span>
              <h2 id="services-h-distribution" className="h2 text-balance">Distribution Support</h2>
            </div>
            <div className="wrap g2 items-start">
              <img loading="lazy" decoding="async" src="/images/forklift-warehouse.webp" alt="Forklift moving through a warehouse aisle of stacked goods" width="900" height="600" className="block w-full h-[420px] object-cover object-[center] rounded-[10px]" />
              <div className="flex flex-col gap-5">
                <p className="lead">We coordinate the movement of goods from factories and warehouses to distributors, retailers and other delivery destinations.</p>
                <div className="g2 gap-4 items-stretch">
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">Who it's for</span>
                    <p className="muted text-[15px]">Manufacturers, FMCG companies, wholesalers and distributors with regular outbound deliveries to multiple destinations.</p>
                  </div>
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">To get started</span>
                    <p className="muted text-[15px]">Collection points, delivery destinations, volumes and how often deliveries are needed.</p>
                  </div>
                </div>
                <div className="btn-row flex flex-wrap gap-3">
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Distribution Support">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec scroll-mt-20" id="services-cargo-handling" aria-labelledby="services-h-cargo-handling">
            <div className="wrap flex flex-col gap-4 mb-10">
              <span className="eyebrow">Service 05</span>
              <h2 id="services-h-cargo-handling" className="h2 text-balance">Cargo Handling and Delivery Coordination</h2>
            </div>
            <div className="wrap g2 items-start">
              <img loading="lazy" decoding="async" src="/images/forklift-curtainside.webp" alt="Forklift loading bagged goods onto a curtain-side truck" width="563" height="750" className="block w-full h-[420px] object-cover object-[center] rounded-[10px]" />
              <div className="flex flex-col gap-5">
                <p className="lead">We coordinate loading, dispatch, delivery monitoring and offloading arrangements to support smooth cargo movement.</p>
                <div className="g2 gap-4 items-stretch">
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">Who it's for</span>
                    <p className="muted text-[15px]">Operations and supply-chain teams that want loading, dispatch, delivery monitoring and offloading arranged through one point of contact.</p>
                  </div>
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">To get started</span>
                    <p className="muted text-[15px]">Loading point details, cargo handling needs, delivery contact and any documentation requirements.</p>
                  </div>
                </div>
                <div className="btn-row flex flex-wrap gap-3">
                  <Link className="btn btn-navy" to="/contact" aria-label="Request a quote for Cargo Handling and Delivery Coordination">Request a Quote</Link>
                  <Link className="btn btn-line" to="/how-we-work">How we work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sec scroll-mt-20 bg-white border-t border-t-line border-b border-b-line" id="services-travel-bookings" aria-labelledby="services-h-travel-bookings">
            <div className="wrap flex flex-col gap-4 mb-10">
              <span className="eyebrow">Service 06</span>
              <h2 id="services-h-travel-bookings" className="h2 text-balance">Travel Booking Assistance</h2>
            </div>
            <div className="wrap g2 items-start">
              <img loading="lazy" decoding="async" src="/images/traveller-passport.webp" alt="Traveller holding a passport and boarding pass" width="900" height="600" className="block w-full h-[420px] object-cover object-[center] rounded-[10px]" />
              <div className="flex flex-col gap-5">
                <p className="lead">We assist customers with travel enquiries and booking arrangements, including flight booking support, subject to availability and confirmation.</p>
                <div className="g2 gap-4 items-stretch">
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">Who it's for</span>
                    <p className="muted text-[15px]">Individuals, business travellers and organisations who need help arranging flights. Please note: submitting an enquiry does not confirm a booking. Bookings are only confirmed once our team has checked availability and agreed the details with you.</p>
                  </div>
                  <div className="card p-5 flex flex-col gap-1.5">
                    <span className="font-heading font-bold text-[14px] tracking-[.06em] uppercase text-gold-ink">To get started</span>
                    <p className="muted text-[15px]">Destination, travel dates, number of travellers and any preferences.</p>
                  </div>
                </div>
                <div className="btn-row flex flex-wrap gap-3">
                  <Link className="btn btn-navy" to="/travel-enquiry" aria-label="Enquire about travel bookings">Enquire About Travel Bookings</Link>
                  <a className="btn btn-line" href="tel:+2349030005759">Call our team</a>
                </div>
              </div>
            </div>
          </section>


        <section className="sec pt-0" aria-labelledby="services-cta-title">
          <div className="wrap">
            <div className="on-dark cta-box rounded-[14px] flex flex-wrap items-center justify-between gap-8 border-t-[4px] border-t-gold">
              <div className="flex flex-col gap-3 max-w-[600px]">
                <h2 id="services-cta-title" className="h2 text-white">Tell us what you need to move.</h2>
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
