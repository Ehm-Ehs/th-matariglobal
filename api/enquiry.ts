/**
 * POST /api/enquiry: emails a haulage quote or travel enquiry to the business inbox (Vercel Function).
 *
 * Environment variables (set them in Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY  required in production. From resend.com, after verifying matariglobal.com there.
 *   ENQUIRY_TO      optional, default info@matariglobal.com
 *   ENQUIRY_FROM    optional, default "T.H. Matari Website <enquiries@matariglobal.com>".
 *                   Must be an address on the domain verified in Resend, or the email is rejected.
 *
 * Without RESEND_API_KEY outside Vercel (npm run dev), the email is printed to the terminal instead of sent.
 */
import {
  QUOTE_INITIAL, QUOTE_LABELS, TRAVEL_INITIAL, travelLabels, validateQuote, validateTravel,
  type EnquiryResponse, type QuoteValues, type TravelValues,
} from '../src/lib/enquiry';

const TO = process.env.ENQUIRY_TO || 'info@matariglobal.com';
const FROM = process.env.ENQUIRY_FROM || 'T.H. Matari Website <enquiries@matariglobal.com>';
const MAX_FIELD = 3000;

const json = (body: EnquiryResponse, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

/** Keep only the known fields, as trimmed strings/booleans of bounded length. */
function clean<V extends Record<string, string | boolean>>(shape: V, raw: unknown): V {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const out = { ...shape };
  for (const k of Object.keys(shape) as (keyof V)[]) {
    const v = src[k as string];
    (out as Record<string, string | boolean>)[k as string] =
      typeof shape[k] === 'boolean' ? v === true : typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, MAX_FIELD) : '';
  }
  return out;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
/** Strip line breaks so user input can't add email headers via the subject. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 120);

function buildEmail(title: string, ref: string, rows: [string, string][], replyName: string) {
  const filled = rows.filter(([, v]) => v);
  const text = [`${title} (${ref})`, '', ...filled.map(([k, v]) => `${k}: ${v}`), '', `Reply to this email to answer ${replyName} directly.`].join('\n');
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#F5F5F2;font-family:Arial,Helvetica,sans-serif;color:#10243D">
<table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E3E1DA;border-radius:8px;border-collapse:separate">
<tr><td style="padding:24px 28px;border-bottom:3px solid #C9A45C"><h1 style="margin:0;font-size:20px">${esc(title)}</h1><p style="margin:6px 0 0;color:#4A5566;font-size:14px">Reference ${esc(ref)}</p></td></tr>
<tr><td style="padding:12px 28px 24px"><table role="presentation" width="100%" style="border-collapse:collapse;font-size:15px">
${filled.map(([k, v]) => `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #EEECE6;color:#4A5566;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #EEECE6;white-space:pre-wrap">${esc(v)}</td></tr>`).join('\n')}
</table><p style="margin:20px 0 0;font-size:13px;color:#4A5566">Reply to this email to answer ${esc(replyName)} directly.</p></td></tr>
</table></body></html>`;
  return { text, html };
}

export async function POST(request: Request): Promise<Response> {
  let body: { kind?: unknown; values?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  const ref = (body.kind === 'travel' ? 'TRV-' : 'MAT-') + String(Date.now()).slice(-6);
  // Honeypot filled in: almost certainly a bot. Pretend it worked and send nothing.
  if (typeof body.website === 'string' && body.website.trim()) return json({ ok: true, ref });

  let subject: string, title: string, rows: [string, string][], replyTo: string, name: string;
  if (body.kind === 'haulage') {
    const v: QuoteValues = clean(QUOTE_INITIAL, body.values);
    const errors = validateQuote(v);
    if (Object.keys(errors).length) return json({ ok: false, error: 'Please check the highlighted fields.', errors }, 422);
    title = 'New haulage quote request';
    subject = oneLine(`Haulage quote ${ref}: ${v.fullName}, ${v.company} (${v.pickup} to ${v.delivery})`);
    rows = QUOTE_LABELS.map(([k, label]) => [label, String(v[k])]);
    replyTo = v.email;
    name = v.fullName;
  } else if (body.kind === 'travel') {
    const v: TravelValues = clean(TRAVEL_INITIAL, body.values);
    if (v.bookingType !== 'hotel') v.bookingType = 'flight';
    const errors = validateTravel(v);
    if (Object.keys(errors).length) return json({ ok: false, error: 'Please check the highlighted fields.', errors }, 422);
    title = `New travel enquiry (${v.bookingType})`;
    subject = oneLine(`Travel enquiry ${ref}: ${v.bookingType} to ${v.destination}, ${v.fullName}`);
    rows = travelLabels(v).map(([k, label]) => [label, k === 'bookingType' ? (v.bookingType === 'flight' ? 'Flight' : 'Hotel') : String(v[k])]);
    replyTo = v.email;
    name = v.fullName;
  } else {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  const { text, html } = buildEmail(title, ref, rows, name);
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.VERCEL) {
      console.error('RESEND_API_KEY is not set: enquiry not sent', ref);
      return json({ ok: false, error: 'We could not send your enquiry right now.' }, 500);
    }
    console.log(`\n[dev] Email not sent (no RESEND_API_KEY)\nTo: ${TO}\nFrom: ${FROM}\nReply-To: ${replyTo}\nSubject: ${subject}\n\n${text}\n`);
    return json({ ok: true, ref });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    // From is always our own verified domain; the customer goes in Reply-To. Sending "from" the
    // customer's address would fail SPF/DKIM checks and land in spam.
    body: JSON.stringify({ from: FROM, to: [TO], reply_to: replyTo, subject, text, html }),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''), ref);
    return json({ ok: false, error: 'We could not send your enquiry right now.' }, 502);
  }
  return json({ ok: true, ref });
}
