import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="page-hero py-30 px-0" aria-labelledby="nf-title">
      <div className="wrap flex flex-col gap-5 items-start">
        <span className="eyebrow text-gold">Page not found</span>
        <h1 id="nf-title" className="h1 text-white">We couldn't find that page.</h1>
        <p className="lead text-mist max-w-[640px]">The link may be out of date, or the page hasn't been published yet.</p>
        <div className="btn-row flex flex-wrap gap-3">
          <Link className="btn btn-gold" to="/">Back to home</Link>
          <Link className="btn btn-ghost" to="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
