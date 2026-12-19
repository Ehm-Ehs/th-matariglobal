import { Link } from 'react-router';
import LogoCarousel from '../components/LogoCarousel';

export default function Home() {
  return (
    <>

      <div id="home-main">

        <section className="hero" aria-labelledby="home-hero-title">
          <img src="/images/truck-highway.webp" className="hero-img w-full h-full object-cover object-[60%_center]" alt="White articulated truck travelling on a highway between golden fields" width="1600" height="900" fetchPriority="high" />
          <div className="hero-shade"></div>
          <div className="wrap relative">
            <div className="max-w-[660px] flex flex-col gap-5.5">
              <h1 id="home-hero-title" className="h1 text-white text-balance">
                {/* the small line above the slogan is part of the heading so search engines read "haulage company in Lagos" as the page topic */}
                <span className="eyebrow hero-kicker text-gold flex mb-5.5 leading-[1.4]">Haulage &amp; Logistics Company in Lagos, Nigeria</span>{" "}
                Moving Businesses <span className="text-gold">Forward.</span>
              </h1>
              <p className="lead text-white text-[21px] font-medium max-w-[580px]">Reliable haulage and logistics solutions that keep your business moving.</p>
              <p className="text-mist max-w-[580px]">At T.H. Matari Global Concept Limited, we help businesses move goods across Nigeria through dependable haulage, logistics coordination and distribution services. From collection to final delivery, we focus on safe handling, timely transportation and reliable service.</p>
              <div className="btn-row flex flex-wrap gap-3 mt-2">
                <Link className="btn btn-gold" to="/contact">Request a Quote <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></Link>
                <Link className="btn btn-ghost" to="/#home-services">Our Services</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="home-who-title">
          <div className="wrap g2 items-start">
            <img loading="lazy" decoding="async" src="/images/forklift-loading-trailer.webp" alt="Forklift operator loading pallets of goods onto a trailer at a warehouse" width="1027" height="685" className="block w-full h-[560px] object-cover rounded-[10px]" />
            <div className="flex flex-col gap-4.5">
              <span className="eyebrow">Who we are</span>
              <h2 id="home-who-title" className="h2 text-balance">More than moving goods.</h2>
              <p className="lead">T.H. Matari Global Concept Limited is a Nigerian logistics and haulage company providing transportation and logistics support to businesses across the country.</p>
              <p className="muted">We understand that delayed deliveries, unreliable transportation and poor coordination can disrupt business operations and affect customer satisfaction.</p>
              <p className="muted">That is why we focus on providing dependable haulage solutions that help businesses move their products efficiently from one location to another.</p>
              <p className="muted">Through our network of transport partners and coordinated operations, we support businesses with flexible transportation capacity, professional service and a commitment to reliable delivery.</p>
              <p className="font-heading font-semibold text-[18px] leading-[1.5] pl-5 border-l-[3px] border-l-gold">Our goal is simple: to make the movement of goods easier, safer and more dependable for every business we serve.</p>
              <Link className="link" to="/about">Learn more about Matari <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></Link>
            </div>
          </div>
        </section>

        <section className="sec on-dark scroll-mt-20" id="home-services" aria-labelledby="home-svc-title">
          <div className="wrap">
            <div className="flex flex-wrap justify-between items-end gap-6 mb-12">
              <div className="flex flex-col gap-4 max-w-[640px]">
                <span className="eyebrow">What we do</span>
                <h2 id="home-svc-title" className="h2 text-white">Our Services</h2>
                <p className="muted">We provide practical transportation and logistics solutions designed to support business operations and movement of goods across Nigeria.</p>
              </div>
              <Link className="btn btn-ghost" to="/services">Explore all services</Link>
            </div>
            <div className="g3 items-stretch">

                <article className="card p-0 overflow-hidden flex flex-col">
                  <img loading="lazy" decoding="async" src="/images/truck-loading-dock.webp" alt="White articulated truck being loaded at a warehouse dock" width="422" height="750" className="block w-full h-[200px] object-cover object-[center]" />
                  <div className="p-6.5 flex flex-col gap-3 flex-1">
                    <h3 className="h3 text-white text-[20px]">General Haulage</h3>
                    <p className="muted flex-1 text-[15px]">We coordinate the transportation of commercial and industrial goods across Nigeria, connecting businesses with suitable trucks for their cargo requirements.</p>
                    <Link className="link" to="/services#services-general-haulage" aria-label="Learn more about General Haulage">Learn more →</Link>
                  </div>
                </article>

                <article className="card p-0 overflow-hidden flex flex-col">
                  <img loading="lazy" decoding="async" src="/images/truck-highway.webp" alt="Truck travelling on a highway between fields" width="1600" height="900" className="block w-full h-[200px] object-cover object-[60%_center]" />
                  <div className="p-6.5 flex flex-col gap-3 flex-1">
                    <h3 className="h3 text-white text-[20px]">Interstate Transportation</h3>
                    <p className="muted flex-1 text-[15px]">We arrange long-distance transportation of goods between states, supporting businesses with planned and scheduled cargo movements.</p>
                    <Link className="link" to="/services#services-interstate" aria-label="Learn more about Interstate Transportation">Learn more →</Link>
                  </div>
                </article>

                <article className="card p-0 overflow-hidden flex flex-col">
                  <img loading="lazy" decoding="async" src="/images/trucks-row.webp" alt="Row of medium-duty trucks parked side by side" width="1000" height="667" className="block w-full h-[200px] object-cover object-[center]" />
                  <div className="p-6.5 flex flex-col gap-3 flex-1">
                    <h3 className="h3 text-white text-[20px]">Truck Sourcing and Coordination</h3>
                    <p className="muted flex-1 text-[15px]">We connect customers with suitable third-party truck owners and transport partners based on cargo type, weight, destination and delivery requirements.</p>
                    <Link className="link" to="/services#services-truck-sourcing" aria-label="Learn more about Truck Sourcing and Coordination">Learn more →</Link>
                  </div>
                </article>

                <article className="card p-0 overflow-hidden flex flex-col">
                  <img loading="lazy" decoding="async" src="/images/forklift-warehouse.webp" alt="Forklift moving through a warehouse aisle of stacked goods" width="900" height="600" className="block w-full h-[200px] object-cover object-[center]" />
                  <div className="p-6.5 flex flex-col gap-3 flex-1">
                    <h3 className="h3 text-white text-[20px]">Distribution Support</h3>
                    <p className="muted flex-1 text-[15px]">We coordinate the movement of goods from factories and warehouses to distributors, retailers and other delivery destinations.</p>
                    <Link className="link" to="/services#services-distribution" aria-label="Learn more about Distribution Support">Learn more →</Link>
                  </div>
                </article>

                <article className="card p-0 overflow-hidden flex flex-col">
                  <img loading="lazy" decoding="async" src="/images/forklift-curtainside.webp" alt="Forklift loading bagged goods onto a curtain-side truck" width="563" height="750" className="block w-full h-[200px] object-cover object-[center]" />
                  <div className="p-6.5 flex flex-col gap-3 flex-1">
                    <h3 className="h3 text-white text-[20px]">Cargo Handling and Delivery Coordination</h3>
                    <p className="muted flex-1 text-[15px]">We coordinate loading, dispatch, delivery monitoring and offloading arrangements to support smooth cargo movement.</p>
                    <Link className="link" to="/services#services-cargo-handling" aria-label="Learn more about Cargo Handling and Delivery Coordination">Learn more →</Link>
                  </div>
                </article>

                <article className="card p-0 overflow-hidden flex flex-col">
                  <img loading="lazy" decoding="async" src="/images/traveller-passport.webp" alt="Traveller holding a passport and boarding pass" width="900" height="600" className="block w-full h-[200px] object-cover object-[center]" />
                  <div className="p-6.5 flex flex-col gap-3 flex-1">
                    <h3 className="h3 text-white text-[20px]">Travel Booking Assistance</h3>
                    <p className="muted flex-1 text-[15px]">We assist customers with travel enquiries and booking arrangements, including flight booking support, subject to availability and confirmation.</p>
                    <Link className="link" to="/travel-enquiry" aria-label="Make a travel booking enquiry">Make a travel enquiry →</Link>
                  </div>
                </article>

            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="home-how-title">
          <div className="wrap flex flex-col gap-12">
            <div className="g2 items-end gap-12">
              <div className="flex flex-col gap-4">
                <span className="eyebrow">How we work</span>
                <h2 id="home-how-title" className="h2 text-balance">Every Delivery Deserves Proper Coordination.</h2>
              </div>
              <div className="flex flex-col gap-3.5">
                <p className="lead">Our operations are built around planning, coordination and delivery monitoring.</p>
                <p className="muted">Successful transportation involves more than assigning a truck. It requires proper communication, coordination with transport partners, attention to cargo handling and follow-up throughout the delivery process.</p>
              </div>
            </div>
            <ol className="gauto list-none m-0 p-0 gap-4">

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">01</span>
                  <h3 className="h3 text-[18px]">Enquiry</h3>
                  <p className="muted text-[15px]">The client shares the cargo details, pickup location, destination and transportation requirements.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">02</span>
                  <h3 className="h3 text-[18px]">Assessment</h3>
                  <p className="muted text-[15px]">We assess the cargo, route, truck capacity and delivery requirements.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">03</span>
                  <h3 className="h3 text-[18px]">Truck Coordination</h3>
                  <p className="muted text-[15px]">We source and coordinate a suitable truck through our transport network.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">04</span>
                  <h3 className="h3 text-[18px]">Loading and Dispatch</h3>
                  <p className="muted text-[15px]">We coordinate the loading process and dispatch.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">05</span>
                  <h3 className="h3 text-[18px]">Delivery Monitoring</h3>
                  <p className="muted text-[15px]">We follow up on the movement and confirm delivery.</p>
                </li>

            </ol>
            <div className="flex flex-wrap items-center justify-between gap-5">
              <p className="muted max-w-[640px]">Matari provides coordination and follow-up throughout the transportation process, from the first enquiry to confirmed delivery.</p>
              <Link className="btn btn-navy" to="/how-we-work">See our process</Link>
            </div>
          </div>
        </section>

        <section className="sec bg-white border-t border-t-line" aria-labelledby="home-cap-title">
          <div className="wrap flex flex-col gap-12">
            <div className="g2 items-end gap-12">
              <div className="flex flex-col gap-4">
                <span className="eyebrow">Transport capacity</span>
                <h2 id="home-cap-title" className="h2 text-balance">Truck Capacity and Transportation Options</h2>
              </div>
              <div className="flex flex-col gap-3.5">
                <p className="lead">Through our network of transport partners, we coordinate access to different truck types and capacities to meet the transportation needs of businesses across Nigeria.</p>
                <p className="muted">Our team helps customers select suitable vehicles based on cargo weight, dimensions, destination and delivery requirements.</p>
              </div>
            </div>
            <ul className="list-none m-0 p-0 flex flex-wrap gap-5">

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/truck-3t-box.webp" alt="3-ton j5 box truck" width="750" height="534" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">3-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">J5 box truck</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">Compact enclosed truck for smaller commercial goods, cartons, packaged products and local deliveries.</span>
                  </div>
                </li>

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/truck-5t-box.webp" alt="5-ton box truck" width="500" height="360" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">5-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">Box truck</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">Suitable for medium-sized cargo, packaged goods, supplies and commercial deliveries requiring an enclosed body.</span>
                  </div>
                </li>

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/truck-10t-box.webp" alt="10-ton box truck" width="750" height="562" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">10-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">Box truck</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">Designed for larger volumes of packaged goods and commercial cargo requiring protection from weather exposure.</span>
                  </div>
                </li>

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/truck-10t-open.webp" alt="10-ton open / sergent body truck" width="1000" height="562" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">10-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">Open / sergent body truck</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">Suitable for general cargo, industrial materials and goods that do not require a fully enclosed body.</span>
                  </div>
                </li>

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/truck-20t-open.webp" alt="20-ton open / sergent body truck" width="927" height="488" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">20-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">Open / sergent body truck</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">Suitable for large-volume industrial goods, bulk materials and heavy commercial cargo.</span>
                  </div>
                </li>

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/trailer-30t-open.webp" alt="30-ton open body trailer" width="1000" height="563" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">30-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">Open body trailer</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">For heavy industrial cargo, machinery, construction materials and goods requiring transportation.</span>
                  </div>
                </li>

                <li className="flex-[1_1_calc((100%_-_60px)_/_4)] min-w-[240px] border border-line rounded-[10px] bg-paper overflow-hidden flex flex-col">

                    <div className="aspect-[16/10] bg-fog overflow-hidden"><img loading="lazy" decoding="async" src="/images/trailer-45t-flatbed.webp" alt="45-ton flatbed trailer" width="1000" height="562" className="block w-full h-full object-cover object-[center]" /></div>


                  <div className="pt-5 pr-5.5 pb-5.5 pl-5.5 flex flex-col gap-1">
                    <span className="font-heading font-extrabold text-[28px] text-navy leading-[1.1]">45-ton</span>
                    <span className="font-semibold text-[15px] text-ink-soft">Flatbed trailer</span>
                    <span className="muted text-[14px] leading-[1.5] mt-1.5">For heavy industrial cargo, machinery, construction materials and goods requiring flatbed transportation.</span>
                  </div>
                </li>

            </ul>
            <div className="g2 gap-6 items-center">
              <p className="muted">We coordinate suitable transport capacity through our network of transport partners, depending on the nature of each delivery. Our priority is to match every transportation requirement with a suitable vehicle.</p>
              <div className="flex justify-end"><Link className="btn btn-line" to="/contact">Tell us about your cargo</Link></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="home-tp-title" className="pb-16 md:pb-24 bg-white">
          <div className="wrap">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-7 p-6 sm:p-8 lg:py-9 lg:px-10 rounded-[14px] bg-sand border border-sand-line">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5.5 flex-1">
                <span className="icon-box w-14 h-14 sm:w-16 sm:h-16 bg-navy text-gold flex-none"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"></path><circle cx="7" cy="18" r="2"></circle><circle cx="17" cy="18" r="2"></circle></svg></span>
                <div className="flex flex-col gap-1.5">
                  <h2 id="home-tp-title" className="h3 text-[22px] sm:text-[26px] text-balance">Own a Truck? Partner with Matari.</h2>
                  <p className="muted">Truck owners and fleet managers can register their trucks to be considered for haulage requests that match their truck type, capacity and location. Registration is free.</p>
                </div>
              </div>
              <Link className="btn btn-navy self-start lg:self-auto flex-none whitespace-nowrap" to="/transport-partners">Register Your Truck</Link>
            </div>
          </div>
        </section>

        <section className="sec on-dark scroll-mt-20" id="home-cargo-protection" aria-labelledby="home-ins-title">
          <div className="wrap flex flex-wrap items-center gap-14">
            <div className="flex-[1_1_280px] flex justify-center">
              <div className="relative w-[260px] h-[290px] flex items-center justify-center">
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
            <div className="flex-[2_1_460px] flex flex-col gap-4.5">
              <span className="eyebrow">Cargo Protection and Insurance Coverage</span>
              <h2 id="home-ins-title" className="h2 text-white text-balance">Your Cargo. Our Commitment to Protection.</h2>
              <p className="lead">At T.H. Matari Global Concept Limited, we understand the importance of protecting goods throughout transportation.</p>
              <p className="muted">We prioritise responsible cargo handling and coordinate haulage services with insurance arrangements designed to provide protection during transit.</p>
              <div className="flex flex-wrap items-center gap-5 py-5.5 px-6 border border-[#24426A] border-l-[4px] border-l-gold rounded-[10px] bg-[#0F2A47]">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] tracking-[.1em] uppercase text-mist font-semibold">Insurance coverage of up to</span>
                  <span className="font-heading font-extrabold text-[40px] text-gold leading-[1.1]">₦30 million</span>
                  <span className="font-semibold text-white">per carriage</span>
                </div>
                <p className="flex-[1_1_220px] text-[14px] text-mist">Subject to the applicable policy terms, conditions and exclusions.</p>
              </div>
              <p className="muted">We are committed to giving our clients greater confidence and peace of mind when moving their goods.</p>
            </div>
          </div>
        </section>

        <section className="sec on-dark bg-navy-deep" aria-labelledby="home-ind-title">
          <div className="wrap flex flex-col gap-12">
            <div className="g2 items-end gap-12">
              <div className="flex flex-col gap-4">
                <span className="eyebrow">Industries and clients</span>
                <h2 id="home-ind-title" className="h2 text-white text-balance">Supporting Businesses Across Industries</h2>
              </div>
              <p className="lead">We provide haulage and logistics support to businesses that depend on the efficient movement of goods.</p>
            </div>
            <ul className="gauto list-none m-0 p-0 gap-3 grid-cols-[repeat(auto-fill,minmax(max(150px,calc((100%_-_48px)_/_5)),1fr))]">

                <li className="relative h-[300px] rounded-[10px] overflow-hidden bg-[#1A3352]">
                  <img loading="lazy" decoding="async" src="/images/food-production-line.webp" alt="Workers on a food manufacturing production line" width="800" height="800" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,26,44,0)_35%,_rgba(11,26,44,.9)_100%)]"></div>
                  <span className="absolute left-5 right-5 bottom-4.5 font-heading font-bold text-[18px] text-white">Manufacturing</span>
                </li>

                <li className="relative h-[300px] rounded-[10px] overflow-hidden bg-[#1A3352]">
                  <img loading="lazy" decoding="async" src="/images/warehouse-aisle.webp" alt="Warehouse aisle lined with palletised goods" width="800" height="446" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,26,44,0)_35%,_rgba(11,26,44,.9)_100%)]"></div>
                  <span className="absolute left-5 right-5 bottom-4.5 font-heading font-bold text-[18px] text-white">Warehousing</span>
                </li>

                <li className="relative h-[300px] rounded-[10px] overflow-hidden bg-[#1A3352]">
                  <img loading="lazy" decoding="async" src="/images/bagged-pallets.webp" alt="Shrink-wrapped pallets of bagged industrial materials" width="553" height="580" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,26,44,0)_35%,_rgba(11,26,44,.9)_100%)]"></div>
                  <span className="absolute left-5 right-5 bottom-4.5 font-heading font-bold text-[18px] text-white">Industrial Goods</span>
                </li>

                <li className="relative h-[300px] rounded-[10px] overflow-hidden bg-[#1A3352]">
                  <img loading="lazy" decoding="async" src="/images/distribution-aerial.webp" alt="Aerial view of trucks at a distribution centre" width="667" height="500" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,26,44,0)_35%,_rgba(11,26,44,.9)_100%)]"></div>
                  <span className="absolute left-5 right-5 bottom-4.5 font-heading font-bold text-[18px] text-white">Distribution</span>
                </li>

                <li className="relative h-[300px] rounded-[10px] overflow-hidden bg-[#1A3352]">
                  <img loading="lazy" decoding="async" src="/images/truck-loading-dusk.webp" alt="Truck being loaded with pallets at a warehouse at dusk" width="800" height="800" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(11,26,44,0)_35%,_rgba(11,26,44,.9)_100%)]"></div>
                  <span className="absolute left-5 right-5 bottom-4.5 font-heading font-bold text-[18px] text-white">Operations</span>
                </li>

            </ul>
            <div className="flex flex-col gap-3.5">
              <span className="font-heading font-bold text-[13px] tracking-[.12em] uppercase text-gold">Our target industries include</span>
              <ul className="list-none m-0 p-0 flex flex-wrap gap-2.5">

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Manufacturing and Industrial Production</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Food and Beverage</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Packaging and Plastics</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Paints and Building Materials</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">FMCG and Consumer Goods</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Agriculture and Agro-processing</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Wholesale and Distribution</li>

                  <li className="py-2 px-4 border border-[#2A4466] rounded-[999px] text-[15px] text-[#E6EAF0]">Construction and Infrastructure</li>

              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-5">
              <p className="muted max-w-[680px]">We understand that every industry has different transportation requirements. Our approach is to provide practical logistics solutions that meet each customer's needs.</p>
              <Link className="btn btn-ghost" to="/industries">View industries</Link>
            </div>
          </div>
        </section>

        <section className="sec bg-white border-b border-b-line" aria-labelledby="home-worked-title">
          <div className="wrap flex flex-col gap-9">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div className="flex flex-col gap-3.5">
                <span className="eyebrow">Our experience</span>
                <h2 id="home-worked-title" className="h2">Companies We've Worked With</h2>
              </div>
              <Link className="link" to="/about#about-partners">See our partners →</Link>
            </div>
            <LogoCarousel />
          </div>
        </section>

        <section className="sec" aria-labelledby="home-cta-title">
          <div className="wrap">
            <div className="on-dark cta-box rounded-[14px] border-t-[4px] border-t-gold flex flex-wrap gap-12 justify-between">
              <div className="flex-[1_1_420px] flex flex-col gap-4">
                <h2 id="home-cta-title" className="h2 text-white text-balance">Let's Move Your Business Forward.</h2>
                <p className="lead">Looking for a dependable haulage and logistics partner?</p>
                <p className="muted">Tell us what you need to move, where it is going and when you need it delivered. Our team will be happy to discuss a suitable transportation solution.</p>
                <div className="btn-row flex flex-wrap gap-3 mt-2">
                  <Link className="btn btn-gold" to="/contact">Request a Quote</Link>
                  <a className="btn btn-ghost" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                </div>
              </div>
              <div className="cta-aside flex-[1_1_300px] max-w-[420px] flex flex-col gap-4">
                <span className="font-heading font-bold text-[17px] text-white">T.H. Matari Global Concept Limited</span>
                <ul className="list-none m-0 p-0 grid gap-3.5 text-mist">
                  <li className="flex gap-3"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="flex-none mt-[3px]" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg><span><span className="text-[#8FA0B5]">Phone: </span><a href="tel:+2349030005759" className="text-white">+234 903 000 5759</a></span></li>
                  <li className="flex gap-3"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="flex-none mt-[3px]" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg><span><span className="text-[#8FA0B5]">Email: </span><a href="mailto:info@matariglobal.com" className="text-white">info@matariglobal.com</a></span></li>
                  <li className="flex gap-3"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="1.8" className="flex-none mt-[3px]" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg><span><span className="text-[#8FA0B5]">Address: </span>Mile 12 International Market, Block 17, Kosofe, Lagos 100247</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>


    </>
  );
}
