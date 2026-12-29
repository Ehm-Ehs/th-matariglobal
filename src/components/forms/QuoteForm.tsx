import { Link } from 'react-router';
import {
  EnquiryTabs, ErrorSummary, Field, FIELDSET, Honeypot, LEGEND,
  SendError, SuccessPanel, SubmitBar, ConsentBox, useEnquiryForm, useToday,
} from './shared';
import { QUOTE_INITIAL, validateQuote, type QuoteValues } from '../../lib/enquiry';

const P = 'contact-';

const SERVICES = [
  ['General Haulage', 'General Haulage'],
  ['Interstate Transportation', 'Interstate Transportation'],
  ['Truck Sourcing and Coordination', 'Truck Sourcing and Coordination'],
  ['Distribution Support', 'Distribution Support'],
  ['Cargo Handling and Delivery Coordination', 'Cargo Handling and Delivery Coordination'],
  ['Not sure', 'Not sure — please advise'],
];
const TRUCKS = [
  '3-ton J5 box truck',
  '5-ton box truck',
  '5 ton open/sergent body (Canter) Truck',
  '10-ton box truck',
  '10-ton open / sergent body',
  '15 ton box truck',
  '15-ton open / sergent body',
  '20 ton box truck',
  '20-ton open / sergent body',
  '30-ton open body trailer',
  '30 tons flatbed',
  '45-ton flatbed trailer',
  '45 ton longhaul trailer (Dangote truck)',
  '60-ton heavy-duty trailer',
  'Lowbed',
];


export default function QuoteForm() {
  const form = useEnquiryForm({
    initial: QUOTE_INITIAL,
    order: ['fullName', 'company', 'email', 'phone', 'service', 'cargo', 'pickup', 'delivery', 'weight', 'date', 'consent'],
    idPrefix: P,
    kind: 'haulage',
    validate: validateQuote,
  });
  const { values: v, set, errors, errorCount, sending, sent, sendError } = form;
  const minDate = useToday();

  if (sent) {
    return (
      <SuccessPanel
        name={sent.values.fullName}
        refCode={sent.ref}
        heading="Your haulage enquiry has reached our team."
        steps={[
          ['Enquiry received', 'Your details are with our team now.'],
          ['We review your requirement', 'We check the cargo, route and a suitable truck through our transport partners.'],
          ['We contact you', 'With a quote and next steps.'],
        ]}
        againLabel="Submit another enquiry"
        onAgain={form.reset}
      />
    );
  }


  const text = (name: keyof QuoteValues, label: string, opts: { placeholder?: string; autoComplete?: string; inputMode?: 'text' | 'email' | 'tel'; type?: string } = {}) => (
    <Field prefix={P} name={name} label={label} required error={errors[name]}>
      {(p) => (
        <input
          {...p}
          name={name}
          type={opts.type ?? 'text'}
          autoComplete={opts.autoComplete}
          inputMode={opts.inputMode}
          placeholder={opts.placeholder}
          min={opts.type === 'date' ? minDate : undefined}
          value={v[name] as string}
          onChange={(e) => set(name, e.target.value)}
        />
      )}
    </Field>
  );

  return (
    <>
      <EnquiryTabs current="contact" />
      <form noValidate aria-labelledby="contact-form-title" onSubmit={form.onSubmit} className="flex flex-col gap-7">
        <div className="flex flex-col gap-1.5">
          <h2 id="contact-form-title" className="h3 text-[24px]">Haulage enquiry</h2>
          <p className="hint">Fields marked <span className="req">*</span> are required. Takes about 2 minutes.</p>
        </div>
        <ErrorSummary count={errorCount} />

        <fieldset className={`${FIELDSET} gap-4`}>
          <legend className={LEGEND}>1 · Your details</legend>
          <div className="g2 gap-x-5 gap-y-6 items-start">
            {text('fullName', 'Full name', { autoComplete: 'name', inputMode: 'text', placeholder: 'e.g. Adaeze Okafor' })}
            {text('company', 'Company name', { autoComplete: 'organization', inputMode: 'text', placeholder: 'e.g. Okafor Foods Ltd' })}
            {text('email', 'Business email', { type: 'email', autoComplete: 'email', inputMode: 'email', placeholder: 'name@company.com' })}
            {text('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '0803 123 4567' })}
          </div>
        </fieldset>

        <fieldset className={`${FIELDSET} gap-4`}>
          <legend className={LEGEND}>2 · Your requirement</legend>
          <div className="g2 gap-x-5 gap-y-6 items-start">
            <Field prefix={P} name="service" label="Service required" required error={errors.service}>
              {(p) => (
                <select {...p} name="service" value={v.service} onChange={(e) => set('service', e.target.value)}>
                  <option value="">Select a service</option>
                  {SERVICES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              )}
            </Field>
            <Field prefix={P} name="truck" label="Truck type / capacity" hint="Coordinated through our transport partners, subject to availability.">
              {(p) => (
                <>
                  <input
                    {...p}
                    name="truck"
                    type="search"
                    list={`${P}truck-options`}
                    autoComplete="off"
                    placeholder="Search trucks, or leave blank if not sure"
                    value={v.truck}
                    onChange={(e) => set('truck', e.target.value)}
                  />
                  <datalist id={`${P}truck-options`}>
                    {TRUCKS.map((t) => <option key={t} value={t} />)}
                  </datalist>
                </>
              )}
            </Field>
          </div>
          <Field prefix={P} name="cargo" label="Cargo description" required error={errors.cargo}>
            {(p) => (
              <textarea {...p} name="cargo" rows={3} placeholder="e.g. 600 cartons of packaged beverages on pallets" value={v.cargo} onChange={(e) => set('cargo', e.target.value)} />
            )}
          </Field>
          <div className="g2 gap-x-5 gap-y-6 items-start">
            {text('pickup', 'Pickup location', { placeholder: 'e.g. Agbara, Ogun State' })}
            {text('delivery', 'Delivery destination', { placeholder: 'e.g. Kano, Kano State' })}
            {text('weight', 'Estimated weight or quantity', { placeholder: 'e.g. 20 tonnes or 600 cartons' })}
            {text('date', 'Expected pickup date', { type: 'date' })}
          </div>
          <Field prefix={P} name="notes" label="Additional information">
            {({ id, className }) => (
              <textarea id={id} className={className} name="notes" rows={3} placeholder="Special handling, loading times, documentation needs, recurring schedule…" value={v.notes} onChange={(e) => set('notes', e.target.value)} />
            )}
          </Field>
        </fieldset>

        <Honeypot prefix={P} value={form.honeypot} onChange={form.setHoneypot} />

        <ConsentBox prefix={P} checked={v.consent} onChange={(c) => set('consent', c)} error={errors.consent}>
          I agree that Matari may use these details to respond to my enquiry, as described in the{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </ConsentBox>

        <SendError msg={sendError} />
        <SubmitBar sending={sending} label="Submit Haulage Enquiry" note="Sent securely to our official business inbox. Protected against spam." />
      </form>
    </>
  );
}
