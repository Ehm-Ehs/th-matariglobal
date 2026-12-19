import { Link } from 'react-router';
import {
  EnquiryTabs, ErrorSummary, Field, FIELDSET, Honeypot, LEGEND,
  SendError, Req, SuccessPanel, SubmitBar, ConsentBox, RESPONSE_TIME, useEnquiryForm, useToday,
} from './shared';
import { TRAVEL_INITIAL, validateTravel } from '../../lib/enquiry';

const P = 'travelenquiry-';


const BOOKING_TYPES = [
  { value: 'flight', title: 'Flight', hint: 'Domestic or international' },
  { value: 'hotel', title: 'Hotel', hint: 'Rooms and accommodation' },
];

export default function TravelForm() {
  const form = useEnquiryForm({
    initial: TRAVEL_INITIAL,
    order: ['fullName', 'email', 'phone', 'origin', 'destination', 'date1', 'date2', 'count', 'consent'],
    idPrefix: P,
    kind: 'travel',
    validate: validateTravel,
  });
  const { values: v, set, errors, errorCount, sending, sent, sendError } = form;
  const minDate = useToday();
  const flight = v.bookingType === 'flight';

  if (sent) {
    return (
      <SuccessPanel
        name={sent.values.fullName}
        refCode={sent.ref}
        heading="Your travel enquiry has reached our team."
        steps={[
          ['Enquiry received', 'Your details are with our team now.'],
          ['We check availability', 'We look at options and prices for your dates.'],
          ['We confirm with you', `By phone or email within ${RESPONSE_TIME}. Nothing is booked until you agree.`],
        ]}
        note={
          <div className="alert bg-sand text-sand-ink border border-sand-line">
            <strong>Please note:</strong> this is not a booking confirmation. Flights and rooms are only reserved once our team confirms availability and details with you.
          </div>
        }
        againLabel="Send another enquiry"
        onAgain={form.reset}
      />
    );
  }


  return (
    <>
      <EnquiryTabs current="travel-enquiry" />
      <form noValidate aria-labelledby="travelenquiry-form-title" onSubmit={form.onSubmit} className="flex flex-col gap-7">
        <div className="flex flex-col gap-1.5">
          <h2 id="travelenquiry-form-title" className="h3 text-[24px]">Travel booking enquiry</h2>
          <p className="hint">Fields marked <span className="req">*</span> are required.</p>
        </div>
        <div className="alert bg-sand text-sand-ink border border-sand-line text-[14.5px]">
          <strong>Please note:</strong> submitting this form sends an enquiry only. It does not confirm a booking. Our team will contact you to confirm availability and details before anything is booked.
        </div>
        <ErrorSummary count={errorCount} />

        <fieldset className={`${FIELDSET} gap-4`}>
          <legend className={LEGEND}>1 · Your details</legend>
          <Field prefix={P} name="fullName" label="Full name" required error={errors.fullName}>
            {(p) => <input {...p} name="fullName" type="text" autoComplete="name" placeholder="e.g. Adaeze Okafor" value={v.fullName} onChange={(e) => set('fullName', e.target.value)} />}
          </Field>
          <div className="g2 gap-x-5 gap-y-6 items-start">
            <Field prefix={P} name="email" label="Email address" required error={errors.email}>
              {(p) => <input {...p} name="email" type="email" autoComplete="email" inputMode="email" placeholder="name@email.com" value={v.email} onChange={(e) => set('email', e.target.value)} />}
            </Field>
            <Field prefix={P} name="phone" label="Phone number" required error={errors.phone}>
              {(p) => <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0803 123 4567" value={v.phone} onChange={(e) => set('phone', e.target.value)} />}
            </Field>
          </div>
        </fieldset>

        <fieldset className={`${FIELDSET} gap-4`}>
          <legend className={LEGEND}>2 · Your trip</legend>
          <div role="radiogroup" aria-labelledby="travelenquiry-bt-label" className="flex flex-col gap-2">
            <span id="travelenquiry-bt-label" className="text-[14px] font-semibold">Booking type <Req /></span>
            <div className="choice">
              {BOOKING_TYPES.map((b) => (
                <label key={b.value} className={'tb-opt' + (v.bookingType === b.value ? ' sel' : '')}>
                  <input
                    type="radio"
                    name="bookingType"
                    value={b.value}
                    checked={v.bookingType === b.value}
                    onChange={() => set('bookingType', b.value)} className="w-[20px] h-[20px] m-0 accent-navy"
                  />
                  <span><strong className="block">{b.title}</strong><span className="hint">{b.hint}</span></span>
                </label>
              ))}
            </div>
          </div>

          <div className="g2 gap-x-5 gap-y-6 items-start">
            {flight && (
              <Field prefix={P} name="origin" label="Departing from" required error={errors.origin}>
                {(p) => <input {...p} name="origin" type="text" placeholder="e.g. Lagos" value={v.origin} onChange={(e) => set('origin', e.target.value)} />}
              </Field>
            )}
            <Field prefix={P} name="destination" label="Destination" required error={errors.destination}>
              {(p) => (
                <input {...p} name="destination" type="text" placeholder={flight ? 'e.g. Abuja or London' : 'e.g. Victoria Island, Lagos'} value={v.destination} onChange={(e) => set('destination', e.target.value)} />
              )}
            </Field>
            <Field prefix={P} name="date1" label={flight ? 'Departure date' : 'Check-in date'} required error={errors.date1}>
              {(p) => <input {...p} name="date1" type="date" min={minDate} value={v.date1} onChange={(e) => set('date1', e.target.value)} />}
            </Field>
            <Field
              prefix={P}
              name="date2"
              label={flight ? 'Return date' : 'Check-out date'}
              required={!flight}
              error={errors.date2}
              hint={flight ? 'Leave blank for a one-way trip.' : undefined}
            >
              {(p) => <input {...p} name="date2" type="date" min={v.date1 || minDate} value={v.date2} onChange={(e) => set('date2', e.target.value)} />}
            </Field>
            <Field prefix={P} name="count" label={flight ? 'Number of travellers' : 'Number of rooms'} required error={errors.count}>
              {(p) => <input {...p} name="count" type="number" min={1} max={99} inputMode="numeric" value={v.count} onChange={(e) => set('count', e.target.value)} />}
            </Field>
          </div>
          <Field prefix={P} name="notes" label="Additional details">
            {({ id, className }) => (
              <textarea
                id={id}
                className={className}
                name="notes"
                rows={3}
                placeholder={flight ? 'Preferred airline or times, cabin class, baggage, flexible dates…' : 'Number of guests, budget range, preferred area or hotel, special requests…'}
                value={v.notes}
                onChange={(e) => set('notes', e.target.value)}
              />
            )}
          </Field>
        </fieldset>

        <Honeypot prefix={P} value={form.honeypot} onChange={form.setHoneypot} />

        <ConsentBox prefix={P} checked={v.consent} onChange={(c) => set('consent', c)} error={errors.consent}>
          I understand this is an enquiry, not a booking, and agree that Matari may use these details to follow up, as described in the{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </ConsentBox>

        <SendError msg={sendError} />
        <SubmitBar sending={sending} label="Submit Travel Enquiry" note="No payment is taken here. Prices and availability are confirmed by our team." />
      </form>
    </>
  );
}
