import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="page-hero" aria-labelledby="nf-title" style={{ padding: '120px 0' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
        <span className="eyebrow" style={{ color: '#C9A45C' }}>Page not found</span>
        <h1 id="nf-title" className="h1" style={{ color: '#FFFFFF' }}>We couldn't find that page.</h1>
        <p className="lead" style={{ color: '#C5CEDA', maxWidth: '640px' }}>The link may be out of date, or the page hasn't been published yet.</p>
        <div className="btn-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Link className="btn btn-gold" to="/">Back to home</Link>
          <Link className="btn btn-ghost" to="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
