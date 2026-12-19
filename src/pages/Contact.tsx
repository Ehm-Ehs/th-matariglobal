import { Link } from 'react-router';
import QuoteForm from '../components/forms/QuoteForm';

export default function Contact() {
  return (
    <>

      <div>
        <section className="page-hero pb-30 relative overflow-hidden" aria-labelledby="contact-pg-title">
          <img src="/images/truck-highway.webp" alt="" aria-hidden="true" fetchPriority="high" width="1600" height="900" className="absolute inset-0 w-full h-full object-cover object-[60%_center]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(11,26,44,.95)_0%,_rgba(11,26,44,.85)_50%,_rgba(11,26,44,.55)_100%)]"></div>
          <div className="wrap relative flex flex-col gap-5">
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Contact</span></nav>
            <span className="eyebrow text-gold">Request a quote</span>
            <h1 id="contact-pg-title" className="h1 text-white text-[52px] max-w-[760px]">Tell us what you need to move.</h1>
            <p className="lead text-mist max-w-[640px]">Complete the form and our team will review your requirement and respond with next steps. Prefer to talk? Call or WhatsApp us.</p>
          </div>
        </section>

        <section aria-label="Enquiry form and contact options" className="lift -mt-20 pb-24">
          <div className="wrap flex flex-wrap gap-6 items-start">

            <div className="card flex-[999_1_560px] min-w-0 p-5 sm:p-8 lg:p-10 shadow-[0_10px_40px_rgba(11,26,44,.08)]">



                <QuoteForm />

            </div>

            <aside aria-label="Other ways to reach us" className="flex-[1_1_300px] flex flex-col gap-4">
              <div className="on-dark rounded-[10px] p-8 flex flex-col gap-5">
                <h2 className="h3 text-white">Speak with our team</h2>
                <a className="btn btn-gold justify-start" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z"></path></svg>Chat on WhatsApp</a>
                <a className="btn btn-ghost justify-start" href="tel:+2349030005759"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"></path></svg>Call us</a>
                <a className="btn btn-ghost justify-start" href="mailto:info@matariglobal.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>Email us</a>
              </div>
              <div className="card p-7 flex flex-col gap-3.5">
                <h2 className="h3 text-[18px]">Office</h2>
                <p className="flex gap-2.5 items-start"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="1.8" className="flex-none mt-[3px]" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg><span>Mile 12 International Market, Block 17, Kosofe, Lagos 100247</span></p>
                <p className="muted flex gap-2.5 items-start"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7D5F24" strokeWidth="1.8" strokeLinecap="round" className="flex-none mt-[3px]" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg><span>Monday – Friday: 8:00am – 5:00pm<br />Saturday: 9:00am – 1:00pm</span></p>
                <iframe className="map-embed block w-full h-[220px] border-0 rounded-[8px] bg-fog" title="Map showing the office location" src="https://www.google.com/maps?q=Mile%2012%20International%20Market%2C%20Lagos&amp;z=16&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                <a className="link" href="https://www.google.com/maps/search/?api=1&amp;query=Mile+12+International+Market%2C+Lagos" target="_blank" rel="noopener noreferrer">Open in Google Maps →</a>
              </div>
              <div className="card p-7 flex flex-col gap-2.5">
                <h2 className="h3 text-[18px]">What happens next</h2>
                <ol className="muted m-0 pl-5 grid gap-1.5">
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
