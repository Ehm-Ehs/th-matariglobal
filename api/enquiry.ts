/**
 * POST /api/enquiry: emails a haulage quote, travel enquiry or truck registration to the business inbox
 * (Vercel Function). Truck registrations may arrive as multipart/form-data with documents attached; those
 * are forwarded as email attachments.
 *
 * Environment variables (set them in Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY  required in production. From resend.com, after verifying enquiry.matariglobal.com there.
 *   ENQUIRY_TO      optional, default info@matariglobal.com
 *   ENQUIRY_FROM    optional, default "T.H. Matari Website <website@enquiry.matariglobal.com>".
 *                   Must be an address on the domain verified in Resend (enquiry.matariglobal.com),
 *                   or Resend rejects the email.
 *
 * Without RESEND_API_KEY outside Vercel (npm run dev), the email is printed to the terminal instead of sent.
 */
import {
  DOC_MAX_FILES, DOC_MAX_TOTAL, DOC_TYPES, docExt, PARTNER_DOCS, PARTNER_INITIAL, partnerSections, QUOTE_INITIAL, QUOTE_LABELS,
  RELATIONS, TRAVEL_INITIAL, travelLabels, validatePartner, validateQuote, validateTravel,
  type EnquiryResponse, type PartnerValues, type QuoteValues, type TravelValues,
} from '../src/lib/enquiry.js';

const TO = process.env.ENQUIRY_TO || 'info@matariglobal.com';
const FROM = process.env.ENQUIRY_FROM || 'T.H. Matari Website <website@enquiry.matariglobal.com>';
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

/** A [label, value] row, or a section heading. */
type Row = [string, string] | { heading: string };

function buildEmail(title: string, ref: string, rows: Row[], footer: string) {
  // drop empty values, then headings with nothing under them
  const kept = rows.filter((r) => !Array.isArray(r) || r[1]);
  const filled = kept.filter((r, i) => Array.isArray(r) || (kept[i + 1] && Array.isArray(kept[i + 1])));
  const text = [
    `${title} (${ref})`,
    '',
    ...filled.map((r) => (Array.isArray(r) ? `${r[0]}: ${r[1]}` : `\n${r.heading.toUpperCase()}`)),
    '',
    footer,
  ].join('\n');
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#F5F5F2;font-family:Arial,Helvetica,sans-serif;color:#10243D">
<table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E3E1DA;border-radius:8px;border-collapse:separate">
<tr><td style="padding:24px 28px;border-bottom:3px solid #C9A45C"><h1 style="margin:0;font-size:20px">${esc(title)}</h1><p style="margin:6px 0 0;color:#4A5566;font-size:14px">Reference ${esc(ref)}</p></td></tr>
<tr><td style="padding:12px 28px 24px"><table role="presentation" width="100%" style="border-collapse:collapse;font-size:15px">
${filled
  .map((r) =>
    Array.isArray(r)
      ? `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #EEECE6;color:#4A5566;vertical-align:top;white-space:nowrap">${esc(r[0])}</td><td style="padding:10px 0;border-bottom:1px solid #EEECE6;white-space:pre-wrap">${esc(r[1])}</td></tr>`
      : `<tr><td colspan="2" style="padding:22px 0 6px;font-size:12px;font-weight:bold;letter-spacing:.1em;text-transform:uppercase;color:#7D5F24">${esc(r.heading)}</td></tr>`,
  )
  .join('\n')}
</table><p style="margin:20px 0 0;font-size:13px;color:#4A5566">${esc(footer)}</p></td></tr>
</table></body></html>`;
  return { text, html };
}

type Attachment = { filename: string; content: string };

/** Read the uploaded documents: allowed types only, within the count and size limits. */
async function readDocs(fd: FormData): Promise<{ attachments: Attachment[]; listed: Row[] } | { error: string; status: number }> {
  const attachments: Attachment[] = [];
  const listed: Row[] = [];
  let total = 0;
  for (const { key, label } of PARTNER_DOCS) {
    const names: string[] = [];
    for (const item of fd.getAll(key)) {
      if (typeof item === 'string' || !item.size) continue;
      const ext = docExt(item.name);
      if (!DOC_TYPES[ext]) return { error: `${item.name} is not a PDF, JPG or PNG file.`, status: 422 };
      total += item.size;
      if (attachments.length >= DOC_MAX_FILES || total > DOC_MAX_TOTAL) return { error: 'Your documents are too large to send together.', status: 413 };
      // a safe file name: the document type plus a number, keeping the real extension
      const base = label.split(' ').slice(0, 3).join('-').replace(/[^A-Za-z-]/g, '').toLowerCase();
      const filename = `${base}-${names.length + 1}.${ext === 'jpeg' ? 'jpg' : ext}`;
      attachments.push({ filename, content: Buffer.from(await item.arrayBuffer()).toString('base64') });
      names.push(`${filename} (from "${oneLine(item.name)}")`);
    }
    if (names.length) listed.push([label, names.join('\n')]);
  }
  return { attachments, listed };
}

export async function POST(request: Request): Promise<Response> {
  let body: { kind?: unknown; values?: unknown; website?: unknown };
  let form: FormData | null = null;
  try {
    if ((request.headers.get('content-type') || '').includes('multipart/form-data')) {
      form = await request.formData();
      const payload = form.get('payload');
      body = JSON.parse(typeof payload === 'string' ? payload : '');
    } else {
      body = await request.json();
    }
    if (!body || typeof body !== 'object') throw new Error('bad body');
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  const prefix = ({ travel: 'TRV-', partner: 'TP-' } as Record<string, string>)[String(body.kind)] ?? 'MAT-';
  const fullRef = prefix + String(Date.now()).slice(-6);
  // Honeypot filled in: almost certainly a bot. Pretend it worked and send nothing.
  if (typeof body.website === 'string' && body.website.trim()) return json({ ok: true, ref: fullRef });

  let subject: string, title: string, rows: Row[], replyTo: string | undefined, footer: string;
  let attachments: Attachment[] = [];
  if (body.kind === 'haulage') {
    const v: QuoteValues = clean(QUOTE_INITIAL, body.values);
    const errors = validateQuote(v);
    if (Object.keys(errors).length) return json({ ok: false, error: 'Please check the highlighted fields.', errors }, 422);
    title = 'New haulage quote request';
    subject = oneLine(`Haulage quote ${fullRef}: ${v.fullName}, ${v.company} (${v.pickup} to ${v.delivery})`);
    rows = QUOTE_LABELS.map(([k, label]) => [label, String(v[k])]);
    replyTo = v.email;
    footer = `Reply to this email to answer ${v.fullName} directly.`;
  } else if (body.kind === 'travel') {
    const v: TravelValues = clean(TRAVEL_INITIAL, body.values);
    if (v.bookingType !== 'hotel') v.bookingType = 'flight';
    const errors = validateTravel(v);
    if (Object.keys(errors).length) return json({ ok: false, error: 'Please check the highlighted fields.', errors }, 422);
    title = `New travel enquiry (${v.bookingType})`;
    subject = oneLine(`Travel enquiry ${fullRef}: ${v.bookingType} to ${v.destination}, ${v.fullName}`);
    rows = travelLabels(v).map(([k, label]) => [label, k === 'bookingType' ? (v.bookingType === 'flight' ? 'Flight' : 'Hotel') : String(v[k])]);
    replyTo = v.email;
    footer = `Reply to this email to answer ${v.fullName} directly.`;
  } else if (body.kind === 'partner') {
    const v: PartnerValues = clean(PARTNER_INITIAL, body.values);
    const errors = validatePartner(v);
    if (Object.keys(errors).length) return json({ ok: false, error: 'Please check the highlighted fields.', errors }, 422);
    let listed: Row[] = [];
    if (form) {
      const docs = await readDocs(form);
      if ('error' in docs) return json({ ok: false, error: docs.error }, docs.status);
      ({ attachments, listed } = docs);
    }
    const relation = RELATIONS.find((r) => r.value === v.relation)?.label || v.relation;
    title = 'New truck registration (pending review)';
    subject = oneLine(`Truck registration ${fullRef}: ${v.capacity} ${v.body}, ${v.regNumber}, ${v.fullName}`);
    rows = partnerSections(v).flatMap(([heading, fields]): Row[] => [
      { heading },
      ...fields.map(([k, label]): Row => [label, k === 'relation' ? relation : String(v[k])]),
    ]);
    rows.push({ heading: 'Documents' }, ...(listed.length ? listed : [['Attached', 'None yet. Ask the applicant to send them before approval.'] as Row]));
    rows.push({ heading: 'Declarations' }, ['Information accurate, authorised to register', 'Yes'], ...(v.ownerConsent ? [["Authorised to share owner's details", 'Yes'] as Row] : []), ['Read privacy notice', 'Yes']);
    replyTo = v.email || undefined;
    footer = v.email
      ? `Reply to this email to answer ${v.fullName} directly, or call ${v.phone}.`
      : `${v.fullName} gave no email address. Call or WhatsApp them on ${v.whatsapp || v.phone}.`;
  } else {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  const { text, html } = buildEmail(title, fullRef, rows, footer);
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.VERCEL) {
      console.error('RESEND_API_KEY is not set: enquiry not sent', fullRef);
      return json({ ok: false, error: 'We could not send your enquiry right now.' }, 500);
    }
    const att = attachments.length ? `\nAttachments: ${attachments.map((a) => a.filename).join(', ')}` : '';
    console.log(`\n[dev] Email not sent (no RESEND_API_KEY)\nTo: ${TO}\nFrom: ${FROM}\nReply-To: ${replyTo ?? '(none)'}\nSubject: ${subject}${att}\n\n${text}\n`);
    return json({ ok: true, ref: fullRef });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    // From is always our own verified domain; the customer goes in Reply-To. Sending "from" the
    // customer's address would fail SPF/DKIM checks and land in spam.
    body: JSON.stringify({
      from: FROM, to: [TO], subject, text, html,
      ...(replyTo ? { reply_to: replyTo } : {}),
      ...(attachments.length ? { attachments } : {}),
    }),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''), fullRef);
    return json({ ok: false, error: 'We could not send your enquiry right now.' }, 502);
  }
  return json({ ok: true, ref: fullRef });
}
