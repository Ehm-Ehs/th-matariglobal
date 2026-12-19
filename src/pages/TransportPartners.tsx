import { Link } from 'react-router';
import PartnerForm from '../components/forms/PartnerForm';

const STEPS: [string, string][] = [
  ['Register your truck', "Complete the form with your details, the truck owner's details and the truck information."],
  ['Verification', 'Our team reviews your truck details and documents and may contact the truck owner directly.'],
  ['Approval', 'Approved trucks join our network of transportation providers.'],
  ['Get matched', 'We contact you when a request matches your truck type, capacity, location and availability.'],
];

export default function TransportPartners() {
  return (
    <div>
      <section className="page-hero relative overflow-hidden" aria-labelledby="transportpartners-pg-title">
        <img src="/images/truck-yard.webp" alt="" aria-hidden="true" fetchPriority="high" width="1000" height="667" className="absolute inset-0 w-full h-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,26,44,.96)_0%,_rgba(11,26,44,.86)_55%,_rgba(11,26,44,.6)_100%)]"></div>
        <div className="wrap relative flex flex-col gap-5">
          <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Transport Partners</span></nav>
          <span className="eyebrow text-gold">Become a T.H. Matari Transport Partner</span>
          <h1 id="transportpartners-pg-title" className="h1 text-white text-[52px] max-w-[820px] text-balance">Put Your Trucks to Work. Grow with Matari.</h1>
          <p className="lead text-haze max-w-[680px]">Are you a truck owner or fleet manager looking for more business opportunities? Register your trucks with T.H. Matari Global Concept Limited and become part of our growing network of transportation providers.</p>
          <div className="btn-row flex flex-wrap gap-3 mt-1">
            <Link className="btn btn-gold" to="/transport-partners#transportpartners-register">Register Your Truck</Link>
            <a className="btn btn-ghost" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer">Ask a question on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="transportpartners-why-title">
        <div className="wrap flex flex-col gap-10">
          <div className="g2 items-start gap-12">
            <div className="flex flex-col gap-4">
              <span className="eyebrow">How it works</span>
              <h2 id="transportpartners-why-title" className="h2 text-balance">Join our network of transportation providers.</h2>
            </div>
            <div className="flex flex-col gap-3.5">
              <p className="lead">We connect businesses with suitable haulage services and work with reliable truck owners and fleet managers to meet transportation needs across Nigeria.</p>
              <p className="muted">By registering with us, you give Matari the opportunity to contact you when transportation requests match your truck type, capacity, location and availability.</p>
            </div>
          </div>
          <ol className="gauto list-none m-0 p-0 grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="card p-6 flex flex-col gap-3">
                <span className="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 text-[18px]">{title}</h3>
                <p className="muted text-[15px]">{text}</p>
              </li>
            ))}
          </ol>
          <div className="alert bg-sand text-sand-ink border border-sand-line flex gap-3.5 items-start">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="flex-none mt-0.5" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16v.01"></path></svg>
            <p><strong>Please note:</strong> Registration is free. Registering does not automatically make you an approved Matari transport partner or guarantee haulage jobs. All truck details and supporting documents are reviewed and verified by Matari before approval.</p>
          </div>
        </div>
      </section>

      <section id="transportpartners-register" aria-labelledby="transportpartners-form-title" className="pt-0 pr-0 pb-24 pl-0 scroll-mt-20">
        <div className="wrap flex flex-wrap gap-6 items-start">
          <div className="card flex-[999_1_600px] min-w-0 p-5 sm:p-8 lg:p-10 shadow-[0_10px_40px_rgba(11,26,44,.08)]">
            <PartnerForm />
          </div>

          <aside aria-label="Registration information" className="flex-[1_1_300px] flex flex-col gap-4">
            <div className="on-dark rounded-[10px] p-7 flex flex-col gap-3.5">
              <h2 className="h3 text-white text-[19px]">Who can register</h2>
              <ul className="m-0 pl-5 grid gap-2 text-mist text-[15px]">
                <li>Direct truck owners</li>
                <li>Fleet managers</li>
                <li>Authorised representatives</li>
                <li>Independent agents and intermediaries, with the truck owner's details</li>
              </ul>
            </div>
            <div className="card p-7 flex flex-col gap-2.5" id="transportpartners-privacy-notice">
              <h2 className="h3 text-[18px]">How we use your information</h2>
              <p className="muted text-[14.5px]">We collect the applicant's and truck owner's contact details, truck details and supporting documents to assess and verify registrations and to contact you about suitable transportation requests.</p>
              <p className="muted text-[14.5px]">Information and documents are stored securely, accessed only by Matari's authorised team, and kept only as long as needed for these purposes or as required by law. We do not sell your information.</p>
              <Link className="link" to="/privacy">Read the full Privacy Policy →</Link>
            </div>
            <div className="card p-7 flex flex-col gap-2.5">
              <h2 className="h3 text-[18px]">Questions?</h2>
              <a className="link" href="tel:+2349030005759">Call +234 903 000 5759</a>
              <a className="link" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
