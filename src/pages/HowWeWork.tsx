import { Link } from 'react-router';

export default function HowWeWork() {
  return (
    <>

      <div>
        <section className="page-hero relative overflow-hidden" aria-labelledby="howwework-pg-title">
          <img src="/images/trucks-row.webp" alt="" aria-hidden="true" fetchPriority="high" width="1000" height="667" className="absolute inset-0 w-full h-full object-cover object-[center]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,26,44,.95)_0%,_rgba(11,26,44,.85)_50%,_rgba(11,26,44,.55)_100%)]"></div>
          <div className="wrap relative flex flex-col gap-5">
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">How We Work</span></nav>
            <span className="eyebrow text-gold">How we work</span>
            <h1 id="howwework-pg-title" className="h1 text-white text-[52px] max-w-[820px]">A structured process behind every assignment.</h1>
            <p className="lead text-mist max-w-[680px]">Matari coordinates haulage through third-party transport partners. Here is exactly how an assignment moves from your enquiry to delivery confirmation.</p>
          </div>
        </section>

        <section className="sec" aria-labelledby="howwework-ops-title">
          <div className="wrap flex flex-col gap-12">
            <div className="g2 items-end gap-12">
              <div className="flex flex-col gap-4">
                <span className="eyebrow">Our operations</span>
                <h2 id="howwework-ops-title" className="h2 text-balance">Every Delivery Deserves Proper Coordination.</h2>
              </div>
              <div className="flex flex-col gap-3.5">
                <p className="lead">Our operations are built around planning, coordination and delivery monitoring.</p>
                <p className="muted">Successful transportation involves more than assigning a truck. It requires proper communication, coordination with transport partners, attention to cargo handling and follow-up throughout the delivery process.</p>
              </div>
            </div>
            <ol className="gauto list-none m-0 p-0 gap-4">

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">01</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4zM8 9h8M8 12h5"></path></svg></span>
                  <h3 className="h3 text-[18px]">Enquiry</h3>
                  <p className="muted text-[15px]">The client shares the cargo details, pickup location, destination and transportation requirements.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">02</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4h6v3H9zM7 6H5v15h14V6h-2M9 12l2 2 4-4M9 17h6"></path></svg></span>
                  <h3 className="h3 text-[18px]">Assessment</h3>
                  <p className="muted text-[15px]">We assess the cargo, route, truck capacity and delivery requirements.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">03</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"></path></svg></span>
                  <h3 className="h3 text-[18px]">Truck Coordination</h3>
                  <p className="muted text-[15px]">We source and coordinate a suitable truck through our transport network.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">04</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"></path></svg></span>
                  <h3 className="h3 text-[18px]">Loading and Dispatch</h3>
                  <p className="muted text-[15px]">We coordinate the loading process and dispatch.</p>
                </li>

                <li className="card p-6 flex flex-col gap-3.5">
                  <span className="num" aria-hidden="true">05</span>
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6"></path></svg></span>
                  <h3 className="h3 text-[18px]">Delivery Monitoring</h3>
                  <p className="muted text-[15px]">We follow up on the movement and confirm delivery.</p>
                </li>

            </ol>
            <div className="g2 gap-4">
              <img loading="lazy" decoding="async" src="/images/forklift-flatbed.webp" alt="Forklift loading materials onto a flatbed truck on site" width="1000" height="656" className="block w-full h-[340px] object-cover rounded-[10px]" />
              <img loading="lazy" decoding="async" src="/images/truck-loading-dusk.webp" alt="Truck being loaded with pallets at a warehouse at dusk" width="800" height="800" className="block w-full h-[340px] object-cover rounded-[10px]" />
            </div>
            <p className="lead max-w-[760px]">At every stage, Matari provides coordination and follow-up, so you always know where your cargo is in the process, from collection to confirmed delivery.</p>
          </div>
        </section>

        <section className="sec bg-white border-t border-t-line border-b border-b-line" aria-labelledby="howwework-info-title">
          <div className="wrap g2 items-start">
            <div className="flex flex-col gap-4">
              <span className="eyebrow">Before you enquire</span>
              <h2 id="howwework-info-title" className="h2">Information that helps us respond faster.</h2>
              <p className="muted">The more detail you share at the start, the quicker we can assess your requirement and coordinate suitable capacity.</p>
              <div className="mt-2"><Link className="btn btn-navy" to="/contact">Start a haulage enquiry</Link></div>
            </div>
            <ul className="list-none m-0 p-0 grid gap-3">

                <li className="flex gap-3.5 items-start py-4 px-5 border border-line rounded-[8px] bg-paper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Cargo description</strong> <span className="muted">— what is being moved and how it is packed</span></span>
                </li>

                <li className="flex gap-3.5 items-start py-4 px-5 border border-line rounded-[8px] bg-paper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Weight or quantity</strong> <span className="muted">— an estimate is fine</span></span>
                </li>

                <li className="flex gap-3.5 items-start py-4 px-5 border border-line rounded-[8px] bg-paper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Pickup location</strong> <span className="muted">— town, area or full address</span></span>
                </li>

                <li className="flex gap-3.5 items-start py-4 px-5 border border-line rounded-[8px] bg-paper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Delivery destination</strong> <span className="muted">— and a receiving contact</span></span>
                </li>

                <li className="flex gap-3.5 items-start py-4 px-5 border border-line rounded-[8px] bg-paper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Truck type</strong> <span className="muted">— if you know what you need</span></span>
                </li>

                <li className="flex gap-3.5 items-start py-4 px-5 border border-line rounded-[8px] bg-paper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-none mt-0.5" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
                  <span><strong>Expected pickup date</strong> <span className="muted">— and any timing constraints</span></span>
                </li>

            </ul>
          </div>
        </section>

        <section className="sec" aria-labelledby="howwework-cta-title">
          <div className="wrap">
            <div className="on-dark cta-box rounded-[14px] flex flex-wrap items-center justify-between gap-8 border-t-[4px] border-t-gold">
              <div className="flex flex-col gap-3 max-w-[600px]">
                <h2 id="howwework-cta-title" className="h2 text-white">Ready to start?</h2>
                <p className="lead">Send your requirement and our team will take it from stage one.</p>
              </div>
              <div className="btn-row flex flex-wrap gap-3">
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
