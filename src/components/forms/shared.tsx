import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';

import type { EnquiryKind, EnquiryResponse, Errors } from '../../lib/enquiry';

export { EMAIL, phoneErr, today, type Errors } from '../../lib/enquiry';
import { today } from '../../lib/enquiry';

/**
 * Today's date for date inputs' `min`. Empty in the pre-built HTML (built on another day) and filled in
 * once the page is running in the visitor's browser.
 */
export function useToday() {
  const [d, setD] = useState('');
  useEffect(() => setD(today()), []);
  return d || undefined;
}

export type Values = Record<string, string | boolean>;

/**
 * Form state shared by both enquiry forms. Errors appear only after the first submit attempt,
 * then update live as the user types. Submit posts to /api/enquiry, which emails the business inbox.
 */
export function useEnquiryForm<V extends Values>(opts: {
  initial: V;
  /** Field keys in on-screen order, used to focus the first invalid field. */
  order: (keyof V & string)[];
  idPrefix: string;
  /** Which email /api/enquiry sends. */
  kind: EnquiryKind;
  validate: (v: V) => Errors;
  /** Files to upload with the form, by field name. When there are any, the form is sent as multipart/form-data. */
  files?: Record<string, File[]>;
}) {
  const { initial, order, idPrefix, kind, validate, files } = opts;
  const [values, setValues] = useState<V>(initial);
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ values: V; ref: string } | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [sendError, setSendError] = useState('');

  const errors: Errors = tried ? validate(values) : {};
  const errorCount = Object.keys(errors).length;

  const set = <K extends keyof V>(k: K, v: V[K]) => setValues((prev) => ({ ...prev, [k]: v }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setTried(true);
    setSendError('');
    const errs = validate(values);
    const first = order.find((k) => errs[k]);
    if (first) {
      document.getElementById(idPrefix + first)?.focus();
      return;
    }
    setSending(true);
    try {
      const payload = JSON.stringify({ kind, values, website: honeypot });
      const attached = files ? Object.entries(files).filter(([, list]) => list.length) : [];
      let body: BodyInit = payload;
      if (attached.length) {
        const fd = new FormData();
        fd.append('payload', payload);
        for (const [name, list] of attached) for (const f of list) fd.append(name, f, f.name);
        body = fd;
      }
      // FormData sets its own multipart Content-Type (with the boundary); JSON needs it set by hand
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: attached.length ? undefined : { 'Content-Type': 'application/json' },
        body,
      });
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (data?.ok) setSent({ values, ref: data.ref });
      else if (res.status === 413) setSendError('Your documents are too large to send together.');
      else setSendError(data?.error || 'We could not send your enquiry right now.');
    } catch {
      setSendError('We could not send your enquiry. Please check your internet connection.');
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setValues(initial);
    setTried(false);
    setSent(null);
    setHoneypot('');
    setSendError('');
  };

  /** Props for an error-capable control. */
  const invalid = (k: string) => ({
    'aria-invalid': !!errors[k],
  });

  return { values, set, errors, errorCount, tried, sending, sent, sendError, onSubmit, reset, honeypot, setHoneypot, invalid };
}

// ---------- presentational pieces ----------
/** Form section heading ("1 · Your details"). */
export const LEGEND = 'font-heading font-bold text-[13px] tracking-[.12em] uppercase text-gold-ink p-0 mb-4';
/** Form section wrapper. Add a gap-* class when the default 16px spacing doesn't suit. */
export const FIELDSET = 'border-0 m-0 p-0 flex flex-col';

export const Req = () => <span className="req" aria-hidden="true">*</span>;

export function ErrorText({ id, msg }: { id: string; msg?: string }) {
  return msg ? <span className="err" id={id}>{msg}</span> : null;
}

interface FieldProps {
  prefix: string;
  name: string;
  label: ReactNode;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  children: (p: { id: string; className: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean; 'aria-required'?: boolean }) => ReactNode;
}

/** Label + control + optional hint + error message, wired with the right ids and aria attributes. */
export function Field({ prefix, name, label, required, error, hint, children }: FieldProps) {
  const id = prefix + name;
  const hintId = hint ? `${prefix}hint-${name}` : undefined;
  const errId = `${prefix}err-${name}`;
  const describedBy = [hintId, required || error !== undefined ? errId : undefined].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required ? ' ' : null}
        {required ? <Req /> : null}
      </label>
      {children({
        id,
        className: 'inp' + (error ? ' bad' : ''),
        'aria-describedby': describedBy,
        'aria-invalid': !!error,
        'aria-required': required || undefined,
      })}
      {hint ? <span className="hint" id={hintId}>{hint}</span> : null}
      <ErrorText id={errId} msg={error} />
    </div>
  );
}

export function ErrorSummary({ count }: { count: number }) {
  if (!count) return null;
  return (
    <div className="alert alert-bad" role="alert">
      <strong>Please check {count} {count === 1 ? 'field' : 'fields'}.</strong> The highlighted fields need your attention.
    </div>
  );
}

/** Shown when the enquiry could not be sent; the form keeps what the visitor typed. */
export function SendError({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <div className="alert alert-bad" role="alert">
      <strong>{msg}</strong> Please try again, or reach us on{' '}
      <a className="text-inherit font-semibold" href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer">WhatsApp</a>, by phone on{' '}
      <a className="text-inherit font-semibold" href="tel:+2349030005759">+234 903 000 5759</a> or by email at{' '}
      <a className="text-inherit font-semibold" href="mailto:info@matariglobal.com">info@matariglobal.com</a>.
    </div>
  );
}

export function Honeypot({ prefix, value, onChange }: { prefix: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor={prefix + 'website'}>Website</label>
      <input id={prefix + 'website'} name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function EnquiryTabs({ current }: { current: 'contact' | 'travel-enquiry' }) {
  return (
    <nav aria-label="Choose an enquiry type" className="tabs">
      <Link to="/contact" aria-current={current === 'contact' ? 'page' : undefined}>Haulage quote</Link>
      <Link to="/travel-enquiry" aria-current={current === 'travel-enquiry' ? 'page' : undefined}>Travel booking</Link>
    </nav>
  );
}

/** How soon the team replies, shown on the thank-you screen. Replace with the approved wording, e.g. 'one working day'. */
export const RESPONSE_TIME = '[approved response time]';

/** The "I agree" checkbox, as a card that highlights when ticked or when it has an error. */
export function ConsentBox({ prefix, checked, onChange, error, children }: { prefix: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className={'consent' + (error ? ' bad' : '')}>
        <input
          id={prefix + 'consent'}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={prefix + 'err-consent'}
        />
        <span>{children} <Req /></span>
      </label>
      <ErrorText id={prefix + 'err-consent'} msg={error} />
    </div>
  );
}

/** Submit button with a send icon (spinner while sending) and a reassurance line. */
export function SubmitBar({ sending, label, note }: { sending: boolean; label: string; note: ReactNode }) {
  return (
    <div className="submit-bar">
      <button className="btn btn-gold btn-submit" type="submit" disabled={sending} aria-busy={sending}>
        {sending ? <span className="spinner" aria-hidden="true"></span> : null}
        <span>{sending ? 'Sending…' : label}</span>
        {sending ? null : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6"></path>
          </svg>
        )}
      </button>
      <p className="hint submit-note">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>
        </svg>
        <span>{note}</span>
      </p>
    </div>
  );
}

/** Shown in place of the tabs and form after a successful submit. */
export function SuccessPanel({
  name, refCode, heading, steps, note, againLabel, onAgain, eyebrow = 'Enquiry sent', status,
}: {
  eyebrow?: string;
  /** Shown beside the reference, e.g. "Pending review". */
  status?: string;
  name: string;
  refCode: string;
  heading: string;
  /** "What happens next": the first step is shown as done. */
  steps: [string, string][];
  note?: ReactNode;
  againLabel: string;
  onAgain: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    // bring the card's top into view just below the sticky header
    const card = ref.current?.parentElement;
    if (card) window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - 96 });
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the code is still visible to copy by hand */
    }
  };
  return (
    <div ref={ref} role="status" tabIndex={-1} className="success">
      <div className="success-head">
        <span className="success-badge" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path className="success-tick" d="M5 12.5l4.5 4.5L19 7.5"></path>
          </svg>
        </span>
        <div className="flex flex-col gap-1.5">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="success-title">Thank you, {firstName(name)}.</h2>
          <p className="muted">{heading}</p>
        </div>
      </div>

      <div className="ticket">
        <div className="flex flex-col gap-0.5 min-w-[0]">
          <span className="ticket-label">Your reference</span>
          <span className="ticket-code">{refCode}</span>
          {status ? <span className="ticket-status">Status: <strong>{status}</strong></span> : null}
        </div>
        <button type="button" className="ticket-copy" onClick={copy} aria-label={copied ? 'Reference copied' : 'Copy reference ' + refCode}>
          {copied ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 012-2h10"></path></svg>
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="flex flex-col gap-3.5">
        <span className="success-sub">What happens next</span>
        <ol className="next-steps">
          {steps.map(([title, text], i) => (
            <li key={title} className={i === 0 ? 'done' : ''}>
              <span className="dot" aria-hidden="true">{i === 0 ? '✓' : i + 1}</span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {note}

      <div className="success-actions">
        <button className="btn btn-navy" type="button" onClick={onAgain}>{againLabel}</button>
        <Link className="btn btn-line" to="/">Back to home</Link>
      </div>
      <p className="hint">
        Need it sooner?{' '}
        <a href="https://wa.me/2349030005759" target="_blank" rel="noopener noreferrer" className="text-navy font-semibold">
          Message us on WhatsApp
        </a>{' '}
        and quote your reference.
      </p>
    </div>
  );
}

export const firstName = (full: string) => full.trim().split(' ')[0] || 'there';
