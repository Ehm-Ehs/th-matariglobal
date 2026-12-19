import { useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  ErrorSummary, ErrorText, Field, FIELDSET, Honeypot, LEGEND, Req, SendError, SubmitBar, SuccessPanel, useEnquiryForm,
} from './shared';
import {
  actsForOwner, AVAILABILITY, BODY_TYPES, CAPACITIES, DOC_ACCEPT, DOC_MAX_FILES, DOC_MAX_TOTAL, DOC_TYPES, docExt, INTERSTATE,
  PARTNER_DOCS, PARTNER_INITIAL, RELATIONS, validatePartner, type DocKey, type PartnerValues,
} from '../../lib/enquiry';

const P = 'transportpartners-';
const PER_FILE_MAX = 5 * 1024 * 1024;

const mb = (bytes: number) => (bytes / 1024 / 1024).toFixed(1) + ' MB';

/**
 * Phone photos of documents are often 3 to 8 MB. Shrink JPG/PNG images to at most 2000px on the long side
 * (still easily readable) so several documents fit in one upload. PDFs are sent as they are.
 */
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png)$/.test(file.type) || file.size < 400 * 1024 || typeof createImageBitmap !== 'function') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.fillStyle = '#FFFFFF'; // PNG transparency becomes white, not black, in a JPEG
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close?.();
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.(png|jpe?g)$/i, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

type Docs = Record<DocKey, File[]>;
const NO_DOCS = Object.fromEntries(PARTNER_DOCS.map((d) => [d.key, []])) as unknown as Docs;

export default function PartnerForm() {
  const [docs, setDocs] = useState<Docs>(NO_DOCS);
  const [docNotice, setDocNotice] = useState<Partial<Record<DocKey, string>>>({});
  const allFiles = Object.values(docs).flat();
  const total = allFiles.reduce((n, f) => n + f.size, 0);
  const docsError =
    allFiles.length > DOC_MAX_FILES
      ? `Attach at most ${DOC_MAX_FILES} files. You can send the rest later on WhatsApp.`
      : total > DOC_MAX_TOTAL
        ? `Your documents add up to ${mb(total)}, over the ${mb(DOC_MAX_TOTAL)} limit. Remove some files and send them later on WhatsApp or by email, quoting your reference.`
        : '';

  const form = useEnquiryForm({
    initial: PARTNER_INITIAL,
    order: [
      'relation', 'fullName', 'phone', 'whatsapp', 'email', 'location', 'role', 'ownerName', 'ownerPhone', 'ownerWhatsapp', 'ownerEmail',
      'ownerTrucks', 'capacity', 'body', 'regNumber', 'makeModel', 'year', 'truckCount', 'truckLocation', 'availability', 'interstate',
      'docs', 'declare', 'ownerConsent', 'privacy',
    ] as (keyof PartnerValues & string)[],
    idPrefix: P,
    kind: 'partner',
    validate: (v) => ({ ...validatePartner(v), ...(docsError ? { docs: docsError } : {}) }),
    files: docs,
  });
  const { values: v, set, errors, errorCount, sending, sent, sendError } = form;
  const forOwner = actsForOwner(v.relation);
  const isOwner = v.relation === 'owner';

  const addFiles = async (key: DocKey, list: FileList | null) => {
    if (!list?.length) return;
    const rejected: string[] = [];
    const accepted: File[] = [];
    for (const f of Array.from(list)) {
      if (!DOC_TYPES[docExt(f.name)]) {
        rejected.push(`${f.name} is not a PDF, JPG or PNG`);
        continue;
      }
      const small = await shrinkImage(f);
      if (small.size > PER_FILE_MAX) rejected.push(`${f.name} is ${mb(small.size)}, over 5 MB`);
      else accepted.push(small);
    }
    setDocs((d) => ({ ...d, [key]: [...d[key], ...accepted] }));
    setDocNotice((n) => ({ ...n, [key]: rejected.length ? rejected.join('; ') + '.' : undefined }));
  };
  const removeFile = (key: DocKey, i: number) => setDocs((d) => ({ ...d, [key]: d[key].filter((_, j) => j !== i) }));

  const reset = () => {
    form.reset();
    setDocs(NO_DOCS);
    setDocNotice({});
  };

  if (sent) {
    return (
      <SuccessPanel
        eyebrow="Registration received"
        status="Pending review"
        name={sent.values.fullName}
        refCode={sent.ref}
        heading="Your truck registration has reached our team."
        steps={[
          ['Registration received', 'Your details are with our team now.'],
          ['Verification', 'We review the truck details and documents, and may contact you or the truck owner to confirm them.'],
          ['Approval and matching', 'Approved trucks join our network. We contact you when a request matches your truck, route and availability.'],
        ]}
        note={
          <div className="alert bg-sand text-sand-ink border border-sand-line">
            <strong>Please note:</strong> Registration does not guarantee approval or haulage jobs. If you have documents still to send, share them on WhatsApp and quote your reference.
          </div>
        }
        againLabel="Register another truck"
        onAgain={reset}
      />
    );
  }

  const text = (name: keyof PartnerValues & string, label: string, opts: { required?: boolean; placeholder?: string; type?: string; inputMode?: 'text' | 'tel' | 'email' | 'numeric'; autoComplete?: string; min?: number } = {}) => (
    <Field prefix={P} name={name} label={label} required={opts.required} error={errors[name]}>
      {(p) => (
        <input
          {...p}
          name={name}
          type={opts.type || 'text'}
          inputMode={opts.inputMode}
          autoComplete={opts.autoComplete || 'off'}
          placeholder={opts.placeholder}
          min={opts.min}
          value={String(v[name])}
          onChange={(e) => set(name, e.target.value)}
        />
      )}
    </Field>
  );
  const select = (name: keyof PartnerValues & string, label: string, placeholder: string, options: string[]) => (
    <Field prefix={P} name={name} label={label} required error={errors[name]}>
      {(p) => (
        <select {...p} name={name} value={String(v[name])} onChange={(e) => set(name, e.target.value)}>
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      )}
    </Field>
  );
  const check = (name: 'declare' | 'ownerConsent' | 'privacy', children: ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <label className="check-row">
        <input
          id={P + name}
          type="checkbox"
          checked={v[name]}
          onChange={(e) => set(name, e.target.checked)}
          aria-invalid={!!errors[name]}
          aria-describedby={P + 'err-' + name}
        />
        <span>{children} <Req /></span>
      </label>
      <ErrorText id={P + 'err-' + name} msg={errors[name]} />
    </div>
  );

  return (
    <form noValidate aria-labelledby="transportpartners-form-title" onSubmit={form.onSubmit} className="flex flex-col gap-8">
      <div className="flex flex-col gap-1.5">
        <h2 id="transportpartners-form-title" className="h3 text-[26px]">Truck registration</h2>
        <p className="hint">Fields marked <span className="req">*</span> are required. Takes about 5 minutes.</p>
      </div>
      <ErrorSummary count={errorCount} />

      <fieldset className={`${FIELDSET} gap-2.5`} aria-describedby={P + 'err-relation'}>
        <legend className={LEGEND}>1 · Your relationship with the truck <Req /></legend>
        <div className="choice" role="radiogroup" aria-label="Your relationship with the truck" aria-invalid={!!errors.relation}>
          {RELATIONS.map((r, i) => (
            <label key={r.value} className={'radio-card' + (v.relation === r.value ? ' sel' : '')}>
              <input
                id={i === 0 ? P + 'relation' : undefined}
                type="radio"
                name="relation"
                value={r.value}
                checked={v.relation === r.value}
                onChange={() => set('relation', r.value)}
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
        <ErrorText id={P + 'err-relation'} msg={errors.relation} />
      </fieldset>

      <fieldset className={`${FIELDSET} gap-4`}>
        <legend className={LEGEND}>2 · Your information</legend>
        <div className="g2 gap-x-5 gap-y-6 items-start">
          {text('fullName', 'Full name', { required: true, placeholder: 'e.g. Musa Abdullahi', autoComplete: 'name' })}
          {text('phone', 'Phone number', { required: true, type: 'tel', inputMode: 'tel', placeholder: '0803 123 4567', autoComplete: 'tel' })}
          {text('whatsapp', 'WhatsApp number', { type: 'tel', inputMode: 'tel', placeholder: 'If different from phone' })}
          {text('email', 'Email address', { type: 'email', inputMode: 'email', placeholder: 'name@email.com', autoComplete: 'email' })}
          {text('location', 'Location (state and area)', { required: true, placeholder: 'e.g. Kosofe, Lagos' })}
          {forOwner && text('role', 'Your role / relationship with the truck owner', { required: true, placeholder: 'e.g. Fleet manager for the owner' })}
        </div>
      </fieldset>

      <fieldset className="border-0 border-l-4 border-l-gold m-0 p-4 sm:p-6 flex flex-col gap-4 rounded-[10px] bg-paper">
        <legend className="font-heading font-bold text-[13px] tracking-[.12em] uppercase text-gold-ink float-left w-full p-0 m-0">{isOwner ? '3 · Your business details' : "3 · Actual truck owner's information"}</legend>
        <p className="hint">
          {isOwner
            ? 'Optional details about your trucking business.'
            : 'Required when you are registering on behalf of someone else. Matari must be able to contact the truck owner directly.'}
        </p>
        <div className="g2 gap-x-5 gap-y-6 items-start">
          {!isOwner && text('ownerName', "Truck owner's full name", { required: forOwner, placeholder: 'As it appears on vehicle papers' })}
          {text('ownerCompany', isOwner ? 'Company / business name (optional)' : 'Company / business name, if applicable')}
          {!isOwner && text('ownerPhone', "Owner's direct phone number", { required: forOwner, type: 'tel', inputMode: 'tel', placeholder: '0803 123 4567' })}
          {!isOwner && text('ownerWhatsapp', "Owner's WhatsApp number", { type: 'tel', inputMode: 'tel', placeholder: 'If different' })}
          {!isOwner && text('ownerEmail', "Owner's email address", { type: 'email', inputMode: 'email' })}
          {!isOwner && text('ownerLocation', "Owner's location / state")}
          {text('ownerTrucks', isOwner ? 'Number of trucks you own' : 'Number of trucks owned', { type: 'number', inputMode: 'numeric', min: 1, placeholder: 'e.g. 3' })}
        </div>
      </fieldset>

      <fieldset className={`${FIELDSET} gap-4`}>
        <legend className={LEGEND}>4 · Truck information</legend>
        <div className="g2 gap-x-5 gap-y-6 items-start">
          {select('capacity', 'Truck capacity', 'Select capacity', CAPACITIES)}
          {select('body', 'Truck type / body type', 'Select body type', BODY_TYPES)}
          {text('regNumber', 'Vehicle registration number', { required: true, placeholder: 'e.g. LSR 123 XY' })}
          {text('makeModel', 'Make and model', { required: true, placeholder: 'e.g. HOWO A7' })}
          {text('year', 'Year of manufacture (optional)', { inputMode: 'numeric', placeholder: 'e.g. 2018' })}
          {text('truckCount', 'Number of trucks being registered', { type: 'number', inputMode: 'numeric', min: 1, placeholder: 'e.g. 1' })}
          {text('truckLocation', 'Current truck location', { required: true, placeholder: 'e.g. Apapa, Lagos' })}
          {text('rate', 'Expected rate per trip (₦)', { placeholder: 'e.g. ₦450,000 Lagos – Abuja' })}
          {select('availability', 'Current availability', 'Select availability', AVAILABILITY)}
          {select('interstate', 'Available for interstate trips?', 'Select an option', INTERSTATE)}
        </div>
        <Field prefix={P} name="routes" label="States / routes covered and preferred routes">
          {({ id, className }) => (
            <textarea id={id} className={className} name="routes" rows={2} placeholder="e.g. Lagos – Kano, Lagos – Abuja, South-West states" value={v.routes} onChange={(e) => set('routes', e.target.value)} />
          )}
        </Field>
        <Field prefix={P} name="notes" label="Additional information">
          {({ id, className }) => (
            <textarea id={id} className={className} name="notes" rows={3} placeholder="Anything else we should know about the truck or your availability" value={v.notes} onChange={(e) => set('notes', e.target.value)} />
          )}
        </Field>
      </fieldset>

      <fieldset className={`${FIELDSET} gap-3`}>
        <legend className={LEGEND}>5 · Documents</legend>
        <p className="hint" id={P + 'hint-docs'}>
          PDF, JPG or PNG, up to 5 MB each and {mb(DOC_MAX_TOTAL)} in total (photos are shrunk automatically). Documents are required before approval;
          you can also send them later on WhatsApp.
        </p>
        {PARTNER_DOCS.map((d) => (
          <div key={d.key} className="file-row">
            <label htmlFor={P + d.key} className="text-[15px] font-semibold text-navy">{d.label}</label>
            <input
              id={P + d.key}
              name={d.key}
              type="file"
              className="w-full sm:w-auto text-[14px] text-ink-muted file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-navy file:px-4 file:py-2.5 file:font-heading file:text-[13px] file:font-bold file:text-white hover:file:bg-[#1B3657]"
              accept={DOC_ACCEPT}
              multiple
              aria-describedby={`${P}hint-docs ${P}note-${d.key}`}
              onChange={(e) => {
                const input = e.currentTarget;
                addFiles(d.key, input.files).finally(() => (input.value = '')); // allow choosing the same file again
              }}
            />
            {docs[d.key].length > 0 && (
              <ul className="file-list" aria-label={`Files for ${d.label}`}>
                {docs[d.key].map((f, i) => (
                  <li key={f.name + i}>
                    <span>{f.name} · {mb(f.size)}</span>
                    <button type="button" onClick={() => removeFile(d.key, i)} aria-label={`Remove ${f.name}`}>Remove</button>
                  </li>
                ))}
              </ul>
            )}
            <span id={`${P}note-${d.key}`} className="err" role={docNotice[d.key] ? 'alert' : undefined} hidden={!docNotice[d.key]}>
              {docNotice[d.key] ? `Not added: ${docNotice[d.key]}` : ''}
            </span>
          </div>
        ))}
        {allFiles.length > 0 && (
          <p className="hint" aria-live="polite">{allFiles.length} {allFiles.length === 1 ? 'file' : 'files'} attached, {mb(total)} of {mb(DOC_MAX_TOTAL)}.</p>
        )}
        <div id={P + 'docs'} tabIndex={-1}>
          <ErrorText id={P + 'err-docs'} msg={errors.docs} />
        </div>
      </fieldset>

      <Honeypot prefix={P} value={form.honeypot} onChange={form.setHoneypot} />

      <fieldset className={`${FIELDSET} gap-3`}>
        <legend className={LEGEND}>6 · Declaration and consent</legend>
        {check('declare', 'I confirm that the information provided is accurate and that I am the owner of the vehicle or authorised to register and manage it for transportation services.')}
        {forOwner &&
          check('ownerConsent', "I am authorised to submit these truck details and to share the truck owner's contact information with Matari. I understand that Matari may contact the truck owner directly to verify the information and establish a business relationship.")}
        {check(
          'privacy',
          <>
            I have read how Matari will use and store this information, as described in the notice on this page and the{' '}
            <Link to="/privacy" className="text-navy font-semibold">Privacy Policy</Link>.
          </>,
        )}
      </fieldset>

      <SendError msg={sendError} />
      <SubmitBar sending={sending} label="Submit Registration" note="Registration is free. Submitting does not guarantee approval or haulage jobs." />
    </form>
  );
}
