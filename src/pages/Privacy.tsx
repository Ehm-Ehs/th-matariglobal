import { Link } from 'react-router';

export default function Privacy() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="privacy-pg-title">
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Privacy Policy</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>Legal</span>
            <h1 id="privacy-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "52px" }}>Privacy Policy</h1>
            <p className="lead" style={{ color: "#C5CEDA", maxWidth: "660px" }}>How T.H. Matari Global Concept Limited collects, uses and protects your personal information.</p>
            <p style={{ fontSize: "14px", color: "#AEB9C8" }}>Effective date: Lorem ipsum 2026</p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
            <nav aria-label="Policy contents" style={{ flex: "1 1 240px", maxWidth: "300px" }}>
              <span style={{ display: "block", fontFamily: "Montserrat, sans-serif", fontWeight: "700", fontSize: "13px", letterSpacing: ".12em", textTransform: "uppercase", color: "#7D5F24", marginBottom: "10px" }}>Contents</span>
              <ol style={{ listStyle: "none", margin: "0", padding: "0", borderLeft: "2px solid #E3E1DA", paddingLeft: "16px" }}><li><Link to="/privacy#privacy-introduction" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>1. Introduction</Link></li><li><Link to="/privacy#privacy-information" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>2. Information We Collect</Link></li><li><Link to="/privacy#privacy-use" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>3. How We Use Your Information</Link></li><li><Link to="/privacy#privacy-legal" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>4. Legal Basis for Processing</Link></li><li><Link to="/privacy#privacy-sharing" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>5. Sharing of Personal Information</Link></li><li><Link to="/privacy#privacy-security" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>6. Data Storage and Security</Link></li><li><Link to="/privacy#privacy-retention" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>7. Data Retention</Link></li><li><Link to="/privacy#privacy-cookies" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>8. Cookies and Website Technologies</Link></li><li><Link to="/privacy#privacy-rights" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>9. Your Data Protection Rights</Link></li><li><Link to="/privacy#privacy-third-party" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>10. Third-Party Websites and Services</Link></li><li><Link to="/privacy#privacy-transfers" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>11. International Data Transfers</Link></li><li><Link to="/privacy#privacy-children" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>12. Children's Privacy</Link></li><li><Link to="/privacy#privacy-changes" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>13. Changes to This Privacy Policy</Link></li><li><Link to="/privacy#privacy-contact-us" style={{ display: "block", padding: "6px 0", color: "#3A4A5E", textDecoration: "none", fontSize: "14.5px" }}>14. Contact Us</Link></li></ol>
            </nav>
            <article style={{ flex: "999 1 560px", minWidth: "0", maxWidth: "780px", display: "flex", flexDirection: "column", gap: "32px" }}>
    <section id="privacy-introduction" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>1. Introduction</h2>
      <p className="muted">T.H. Matari Global Concept Limited ("Matari", "we", "our" or "us") is committed to respecting and protecting the privacy of individuals and organisations that interact with our business and website.</p>
      <p className="muted">This Privacy Policy explains how we collect, use, process, store and protect personal information when you visit our website, submit an enquiry, request a quotation, make a booking or use our services.</p>
      <p className="muted">By using our website or providing your information to us, you acknowledge that you have read this Privacy Policy.</p>
    </section>
    <section id="privacy-information" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>2. Information We Collect</h2>
      <p className="muted">Depending on the services you request, we may collect the following information:</p>
      <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "16px", margin: "6px 0 0" }}>Personal Information</h3>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Full name.</li><li>Telephone number.</li><li>Email address.</li><li>Residential or business address.</li><li>Company name and business details.</li></ul>
      <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "16px", margin: "6px 0 0" }}>Logistics and Transportation Information</h3>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Pickup and delivery addresses.</li><li>Cargo descriptions and transportation requirements.</li><li>Preferred delivery dates.</li><li>Truck capacity requirements.</li><li>Recipient and delivery contact information.</li></ul>
      <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "16px", margin: "6px 0 0" }}>Travel and Reservation Information</h3>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Passenger names and contact details.</li><li>Travel dates and destinations.</li><li>Booking preferences.</li><li>Information required by airlines, hotels and other travel service providers.</li></ul>
      <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "16px", margin: "6px 0 0" }}>Technical Information</h3>
      <p className="muted">When you visit our website, certain technical information may be collected, including your IP address, browser type, device information, website usage data and cookie preferences.</p>
      <p className="muted">We only seek information relevant to the service or purpose for which it is collected.</p>
    </section>
    <section id="privacy-use" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>3. How We Use Your Information</h2>
      <p className="muted">Matari may use collected information to:</p>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Respond to enquiries and customer requests.</li><li>Prepare quotations and service proposals.</li><li>Arrange haulage and transportation services.</li><li>Coordinate cargo collection and delivery.</li><li>Process travel and accommodation requests.</li><li>Communicate booking confirmations and service updates.</li><li>Manage customer relationships.</li><li>Process payments and maintain business records.</li><li>Improve our website and customer experience.</li><li>Meet applicable legal, regulatory and contractual obligations.</li></ul>
      <p className="muted">We will not use personal information for purposes unrelated to its original collection without an appropriate lawful basis.</p>
    </section>
    <section id="privacy-legal" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>4. Legal Basis for Processing</h2>
      <p className="muted">We process personal information on appropriate lawful grounds under applicable Nigerian data protection laws.</p>
      <p className="muted">These may include:</p>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Your consent.</li><li>The performance of a contract or steps taken at your request before entering into a contract.</li><li>Compliance with legal obligations.</li><li>Legitimate interests, where applicable and where your rights do not override those interests.</li></ul>
      <p className="muted">Where consent is required, you may withdraw it, subject to applicable legal requirements.</p>
    </section>
    <section id="privacy-sharing" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>5. Sharing of Personal Information</h2>
      <p className="muted">Matari does not sell customers' personal information.</p>
      <p className="muted">However, we may share relevant information with trusted third parties where necessary to provide our services or fulfil legal obligations.</p>
      <p className="muted">These may include:</p>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Truck owners and transportation partners.</li><li>Airlines and travel booking partners.</li><li>Hotels and accommodation providers.</li><li>Airport transfer and vehicle service providers.</li><li>Payment service providers and financial institutions.</li><li>Website hosting, technology and IT service providers.</li><li>Government agencies and regulatory authorities where legally required.</li></ul>
      <p className="muted">We expect relevant service providers to handle personal information responsibly and in accordance with applicable data protection requirements.</p>
    </section>
    <section id="privacy-security" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>6. Data Storage and Security</h2>
      <p className="muted">We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.</p>
      <p className="muted">Access to personal information is restricted to authorised personnel and service providers who require the information to perform their duties.</p>
      <p className="muted">However, no method of electronic transmission or storage can be guaranteed to be completely secure.</p>
    </section>
    <section id="privacy-retention" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>7. Data Retention</h2>
      <p className="muted">We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, provide our services, maintain business records and comply with applicable legal obligations.</p>
      <p className="muted">When information is no longer required, it will be securely deleted, anonymised or otherwise disposed of in accordance with applicable requirements.</p>
    </section>
    <section id="privacy-cookies" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>8. Cookies and Website Technologies</h2>
      <p className="muted">Our website may use cookies and similar technologies to support website functionality, improve user experience, analyse website performance and understand visitor interactions.</p>
      <p className="muted">Where required, visitors will be provided with a cookie notice allowing them to accept or reject non-essential cookies.</p>
      <p className="muted">You may also manage cookies through your browser settings.</p>
    </section>
    <section id="privacy-rights" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>9. Your Data Protection Rights</h2>
      <p className="muted">Subject to applicable law, you may have the right to:</p>
      <ul className="muted" style={{ margin: "0", paddingLeft: "22px", display: "grid", gap: "6px" }}><li>Request access to your personal information.</li><li>Request correction of inaccurate or incomplete information.</li><li>Request deletion of personal information where legally permitted.</li><li>Object to certain types of processing.</li><li>Request restriction of processing in applicable circumstances.</li><li>Request transfer of your information where applicable.</li><li>Withdraw consent where processing is based on consent.</li><li>Lodge a complaint with the Nigeria Data Protection Commission.</li></ul>
      <p className="muted">To exercise any of these rights, please contact us using the details provided below.</p>
    </section>
    <section id="privacy-third-party" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>10. Third-Party Websites and Services</h2>
      <p className="muted">Our website may contain links to third-party websites, booking platforms or service providers.</p>
      <p className="muted">These external platforms operate under their own privacy policies and terms. Matari is not responsible for the privacy practices of websites or services that we do not control.</p>
      <p className="muted">We encourage visitors to review the applicable policies before providing personal information to third parties.</p>
    </section>
    <section id="privacy-transfers" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>11. International Data Transfers</h2>
      <p className="muted">Where providing a service requires personal information to be transferred outside Nigeria, we will take appropriate steps to ensure that such transfers comply with applicable Nigerian data protection requirements.</p>
    </section>
    <section id="privacy-children" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>12. Children's Privacy</h2>
      <p className="muted">Our services and website are primarily intended for adults and business users. We do not knowingly collect children's personal information unless it is necessary for a specific service and processed in accordance with applicable legal requirements.</p>
    </section>
    <section id="privacy-changes" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "32px", borderBottom: "1px solid #E3E1DA" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>13. Changes to This Privacy Policy</h2>
      <p className="muted">Matari may update this Privacy Policy periodically to reflect changes in our services, business operations, technology or applicable legal requirements.</p>
      <p className="muted">Updated versions will be published on this website with a revised effective date.</p>
    </section>
    <section id="privacy-contact-us" style={{ scrollMarginTop: "96px", display: "flex", flexDirection: "column", gap: "14px" }}>
      <h2 className="h3" style={{ fontSize: "22px" }}>14. Contact Us</h2>
      <p className="muted">For questions, complaints or requests relating to this Privacy Policy or the handling of your personal information, please contact:</p>
      <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <strong style={{ fontFamily: "Montserrat, sans-serif" }}>T.H. Matari Global Concept Limited</strong>
        <span>Email: <a href="mailto:info@matariglobal.com" style={{ color: "#10243D", fontWeight: "600" }}>info@matariglobal.com</a></span>
        <span>Phone: <a href="tel:+2349030005759" style={{ color: "#10243D", fontWeight: "600" }}>+234 903 000 5759</a></span>
        <span>Address: Mile 12 International Market, Block 17, Kosofe, Lagos 100247 · <a href="https://www.google.com/maps/search/?api=1&amp;query=Mile+12+International+Market%2C+Lagos" target="_blank" rel="noopener noreferrer" style={{ color: "#7D5F24", fontWeight: "600" }}>View on Google Maps</a></span>
      </div>
      <p className="muted">You also have the right to lodge a complaint with the Nigeria Data Protection Commission where applicable.</p>
    </section>
            </article>
          </div>
        </section>
      </div>

    </>
  );
}
