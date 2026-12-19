import { Link } from 'react-router';

const TEAM = [
  { name: 'Tasiu Zubairu', role: 'Managing Director', photo: '/images/team-tasiu-zubairu.webp' },
  { name: 'Saminu Hassan', role: 'Deputy Managing Director', photo: '/images/team-saminu-hassan.webp' },
  { name: 'Hamisu Zubairu', role: 'Director / Fleet Manager', photo: '/images/team-hamisu-zubairu.webp' },
  { name: 'Oyindamola Omitogun', role: 'Chief Operations Officer / Head of HR', photo: '/images/team-oyindamola-omitogun.webp' },
  { name: 'Ummie Lawal', role: 'Accountant / Operations Manager', photo: '/images/team-ummie-lawal.webp' },
];

export default function About() {
  return (
    <>

      <div>
        <section className="page-hero relative overflow-hidden" aria-labelledby="about-pg-title">
          <img src="/images/truck-loading-dusk.webp" alt="" aria-hidden="true" fetchPriority="high" width="800" height="800" className="absolute inset-0 w-full h-full object-cover object-[center_60%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,26,44,.95)_0%,_rgba(11,26,44,.85)_50%,_rgba(11,26,44,.55)_100%)]"></div>
          <div className="wrap relative flex flex-col gap-5">
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">About Us</span></nav>
            <span className="eyebrow text-gold">About T.H. Matari</span>
            <h1 id="about-pg-title" className="h1 text-white text-[52px] max-w-[860px] text-balance">Moving Businesses Forward Through Reliable Logistics.</h1>
            <p className="lead text-haze max-w-[660px]">We provide haulage and logistics coordination services that help businesses move goods safely and efficiently across Nigeria.</p>
            <div className="btn-row flex flex-wrap gap-3 mt-1">
              <Link className="btn btn-gold" to="/contact">Request a Quote</Link>
              <Link className="btn btn-ghost" to="/services">Our Services</Link>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-who-title">
          <div className="wrap g2 items-start">
            <img loading="lazy" decoding="async" src="/images/forklift-loading-trailer.webp" alt="Forklift operator loading pallets onto a trailer" width="1027" height="685" className="block w-full h-[520px] object-cover rounded-[10px]" />
            <div className="flex flex-col gap-4.5">
              <span className="eyebrow">Who we are</span>
              <h2 id="about-who-title" className="h2 text-balance">A dependable partner for moving goods.</h2>
              <p className="lead">T.H. Matari Global Concept Limited is a Nigerian haulage and logistics company supporting manufacturers, distributors and other businesses with dependable transportation solutions.</p>
              <p className="muted">We understand that moving goods is more than getting cargo from one location to another. Businesses need reliable transportation, proper coordination, timely communication and careful handling of their consignments.</p>
              <p className="muted">At Matari, we work with a network of transport partners to provide suitable truck capacity for different cargo types, routes and delivery requirements. From the initial enquiry to delivery follow-up, we coordinate the process to make goods movement easier for our clients.</p>
              <p className="font-heading font-semibold text-[18px] leading-[1.5] pl-5 border-l-[3px] border-l-gold">Our focus is to help businesses transport their products with confidence while they concentrate on running their operations.</p>
            </div>
          </div>
        </section>

        <section className="sec bg-white border-t border-t-line border-b border-b-line" aria-labelledby="about-story-title">
          <div className="wrap g2 items-center">
            <div className="flex flex-col gap-4.5">
              <span className="eyebrow">Our story</span>
              <h2 id="about-story-title" className="h2 text-balance">Built to solve real transport challenges.</h2>
              <p className="lead">T.H. Matari Global Concept Limited was established to support businesses with practical and dependable haulage and logistics solutions.</p>
              <p className="muted">We recognise the challenges businesses face when arranging transportation, including truck availability, delivery coordination and communication across different locations.</p>
              <p className="muted">Our approach is built around understanding each client's needs, sourcing suitable transportation capacity and maintaining clear communication throughout the delivery process.</p>
              <p className="muted">As we grow, we remain committed to building strong business relationships and providing logistics support that businesses can depend on.</p>
            </div>
            <img loading="lazy" decoding="async" src="/images/covered-truck-depot.webp" alt="Medium-duty covered body truck in a depot" width="1000" height="750" className="block w-full h-[460px] object-cover rounded-[10px]" />
          </div>
        </section>

        <section className="sec on-dark" aria-label="Mission and vision">
          <div className="wrap g2 items-stretch gap-6">
            <div className="card flex flex-col gap-4 border-t-[3px] border-t-gold">
              <span className="eyebrow">Our mission</span>
              <p className="font-heading text-[20px] font-semibold leading-[1.5] text-white">To provide reliable, efficient and professionally coordinated haulage and logistics solutions that help businesses move goods safely, meet delivery commitments and manage their transportation needs with confidence.</p>
              <p className="muted">Through operational excellence, strategic partnerships and customer-focused service, we are committed to creating value for our clients and contributing to a more connected supply chain.</p>
            </div>
            <div className="card flex flex-col gap-4 border-t-[3px] border-t-gold">
              <span className="eyebrow">Our vision</span>
              <p className="font-heading text-[20px] font-semibold leading-[1.5] text-white">To become a leading and trusted logistics and transportation company in Nigeria and across Africa, recognised for operational excellence, service reliability, innovation and lasting business partnerships.</p>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-apart-title">
          <div className="wrap flex flex-col gap-12">
            <div className="flex flex-col gap-4 max-w-[640px]">
              <span className="eyebrow">What sets us apart</span>
              <h2 id="about-apart-title" className="h2">Why businesses work with Matari.</h2>
            </div>
            <div className="gauto">

                <div className="card p-6.5 flex flex-col gap-3.5">
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4zM8 9h8M8 12h5"></path></svg></span>
                  <h3 className="h3 text-[18px]">Reliable Coordination</h3>
                  <p className="muted text-[15px]">We manage communication and follow-up from the initial enquiry through delivery.</p>
                </div>

                <div className="card p-6.5 flex flex-col gap-3.5">
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"></path></svg></span>
                  <h3 className="h3 text-[18px]">Flexible Truck Capacity</h3>
                  <p className="muted text-[15px]">We coordinate access to different truck types and sizes to suit varying cargo and transportation needs.</p>
                </div>

                <div className="card p-6.5 flex flex-col gap-3.5">
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"></path></svg></span>
                  <h3 className="h3 text-[18px]">Interstate Reach</h3>
                  <p className="muted text-[15px]">We support cargo movement across Lagos and other states in Nigeria.</p>
                </div>

                <div className="card p-6.5 flex flex-col gap-3.5">
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4"></path></svg></span>
                  <h3 className="h3 text-[18px]">Cargo Protection</h3>
                  <p className="muted text-[15px]">Insurance coverage of up to ₦30 million per carriage, subject to the applicable policy terms, conditions and exclusions.</p>
                </div>

                <div className="card p-6.5 flex flex-col gap-3.5">
                  <span className="icon-box"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg></span>
                  <h3 className="h3 text-[18px]">Business-Focused Service</h3>
                  <p className="muted text-[15px]">We understand that transportation affects business operations, and we work to provide responsive and professional support.</p>
                </div>

            </div>
          </div>
        </section>

        <section className="sec scroll-mt-20" id="about-team" aria-labelledby="about-team-title">
          <div className="wrap flex flex-col gap-11">
            <div className="g2 items-end gap-12">
              <div className="flex flex-col gap-4">
                <span className="eyebrow">Our leadership</span>
                <h2 id="about-team-title" className="h2">Meet the Team</h2>
              </div>
              <p className="muted">The people who lead Matari's operations, fleet coordination and client relationships.</p>
            </div>
            <ul className="list-none m-0 p-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-5">
              {TEAM.map((m) => (
                <li key={m.name} className="flex flex-col gap-3.5">
                  <img loading="lazy" decoding="async" src={m.photo} alt={`Portrait of ${m.name}`} width="600" height="750" className="block w-full h-auto aspect-[4/5] object-cover object-[center_top] rounded-[10px] bg-fog" />
                  <div className="flex flex-col gap-1">
                    <span className="font-heading font-bold text-[17px] text-navy">{m.name}</span>
                    <span className="text-[14px] text-gold-ink font-semibold leading-[1.4]">{m.role}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec bg-white border-t border-t-line scroll-mt-20" id="about-partners" aria-labelledby="about-partners-title">
          <div className="wrap flex flex-col gap-10">
            <div className="g2 items-end gap-12">
              <div className="flex flex-col gap-4">
                <span className="eyebrow">Business relationships</span>
                <h2 id="about-partners-title" className="h2">Our Partners</h2>
              </div>
              <p className="muted">Companies and organisations with which Matari has established business partnerships and working relationships.</p>
            </div>
            <ul className="list-none m-0 p-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 max-w-[840px]">

                <li className="h-[180px] border border-line rounded-[12px] bg-white flex flex-col items-center justify-center gap-3.5 py-7 px-8 text-center">
                  <img loading="lazy" decoding="async" src="/images/logo-sonnex-packaging.png" alt="Sonnex Packaging Nigeria logo" className="block max-w-full h-[52px] object-contain" />
                  <span className="text-[13px] font-semibold text-ink-faint">Sonnex Packaging Nigeria</span>
                </li>

                <li className="h-[180px] border border-line rounded-[12px] bg-white flex flex-col items-center justify-center gap-3.5 py-7 px-8 text-center">
                  <img loading="lazy" decoding="async" src="/images/logo-meyer.png" alt="Meyer Plc logo" className="block max-w-full h-[84px] object-contain" />
                  <span className="text-[13px] font-semibold text-ink-faint">Meyer Plc</span>
                </li>

            </ul>
          </div>
        </section>

        <section className="sec pt-0" aria-labelledby="about-cta-title">
          <div className="wrap">
            <div className="on-dark cta-box rounded-[14px] flex flex-wrap items-center justify-between gap-8 border-t-[4px] border-t-gold">
              <div className="flex flex-col gap-3 max-w-[640px]">
                <h2 id="about-cta-title" className="h2 text-white">Let's Move Your Business Forward.</h2>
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
