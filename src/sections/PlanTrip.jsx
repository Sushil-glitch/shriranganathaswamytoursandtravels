import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import * as m from 'motion/react-m';
import Img from '../components/Img.jsx';
import { destinations, planPhoto, tripTypes } from '../config/site.config.js';
import { enquiryMessage, enquiryRows, today, validateEnquiry, whatsappUrl } from '../lib/contact.js';
import { useEnquiry } from '../lib/enquiry.jsx';

const EMPTY = { name: '', mobile: '', pickup: '', destination: '', date: '', passengers: '', tripType: '', vehicle: '' };

function Field({ id, label, error, hint, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-bold">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-note`} className="mt-1.5 text-[0.92rem] text-slate">{hint}</p>}
      {error && <p id={`${id}-note`} className="mt-1.5 text-[0.95rem] font-semibold text-error">{error}</p>}
    </div>
  );
}

export default function PlanTrip() {
  const { prefill } = useEnquiry();
  const form = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sentUrl, setSentUrl] = useState(null);
  const [minDate, setMinDate] = useState(undefined);

  useEffect(() => setMinDate(today()), []);

  useEffect(() => {
    if (!prefill) return;
    const next = Object.fromEntries(['destination', 'tripType', 'vehicle'].filter((k) => prefill[k]).map((k) => [k, prefill[k]]));
    setValues((v) => ({ ...v, ...next }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !next[k])));
    setSentUrl(null);
  }, [prefill]);

  const update = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    setSentUrl(null);
    if (errors[name]) setErrors({ ...errors, [name]: validateEnquiry(next)[name] });
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const first = Object.keys(EMPTY).find((k) => found[k]);
    if (first) {
      form.current.elements[first]?.focus();
      return;
    }
    const url = whatsappUrl(enquiryMessage(values));
    setSentUrl(url);
    window.open(url, '_blank', 'noopener');
  };

  const bind = (name, hasHint) => ({
    id: `trip-${name}`,
    name,
    value: values[name],
    onChange: update,
    className: 'field',
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] || hasHint ? `trip-${name}-note` : undefined,
  });

  return (
    <section id="plan" aria-labelledby="plan-heading" className="relative overflow-hidden bg-forest-deep text-ivory">
      <div data-parallax className="absolute inset-x-0 -inset-y-[9%]">
        <Img photo={planPhoto} alt="" />
      </div>
      <div className="absolute inset-0 bg-forest-deep/70" />
      <div className="shell relative grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <h2 id="plan-heading" tabIndex={-1} className="section-title focus:outline-none">Plan your trip</h2>
          <p className="mt-5 max-w-[44ch] text-lg">
            Fill in what you know. Your details become a WhatsApp message that you can check before sending.
          </p>

          <div className="mt-10 hidden border-t border-ivory/30 pt-6 lg:block" aria-hidden="true">
            <p className="font-display text-xl">Your message so far</p>
            <dl className="mt-4 grid grid-cols-[9.5rem_1fr] gap-x-4 gap-y-2.5">
              {enquiryRows(values).map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-ivory/80">{label}</dt>
                  <dd className="min-h-[1.65em] border-b border-ivory/20 font-semibold break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <form ref={form} noValidate onSubmit={submit} className="grid content-start gap-x-5 gap-y-5 bg-ivory p-5 text-charcoal sm:grid-cols-2 sm:p-9 lg:col-span-7" aria-labelledby="plan-heading">
          <Field id="trip-name" label="Name" error={errors.name}>
            <input type="text" autoComplete="name" maxLength={80} required {...bind('name')} />
          </Field>
          <Field id="trip-mobile" label="Mobile number" error={errors.mobile}>
            <input type="tel" inputMode="tel" autoComplete="tel" maxLength={16} required {...bind('mobile')} />
          </Field>
          <Field id="trip-pickup" label="Pickup location" error={errors.pickup} hint="Area or landmark, such as Jayanagar">
            <input type="text" maxLength={120} required {...bind('pickup', true)} />
          </Field>
          <Field id="trip-destination" label="Destination" error={errors.destination} hint="More than one place is fine">
            <input type="text" list="destination-list" maxLength={120} required {...bind('destination', true)} />
            <datalist id="destination-list">
              {destinations.map((d) => <option key={d.id} value={d.name} />)}
            </datalist>
          </Field>
          <Field id="trip-date" label="Travel date" error={errors.date}>
            <input type="date" min={minDate} required {...bind('date')} />
          </Field>
          <Field id="trip-passengers" label="Passengers" error={errors.passengers}>
            <input type="number" inputMode="numeric" min="1" max="60" step="1" required {...bind('passengers')} />
          </Field>
          <Field id="trip-tripType" label="Trip type" error={errors.tripType} className="sm:col-span-2">
            <select required {...bind('tripType')}>
              <option value="">Choose one</option>
              {tripTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>

          {values.vehicle && (
            <p className="flex items-center gap-2 sm:col-span-2">
              <span>Preferred vehicle: <strong>{values.vehicle}</strong></span>
              <button type="button" className="grid size-11 place-items-center hover:text-error" aria-label={`Remove ${values.vehicle}`} onClick={() => setValues((v) => ({ ...v, vehicle: '' }))}>
                <X size={18} />
              </button>
            </p>
          )}

          <div className="sm:col-span-2">
            <button type="submit" className="btn btn-gold w-full sm:w-auto">
              <MessageCircle size={20} aria-hidden="true" /> Send on WhatsApp
            </button>
            <div role="status">
              {sentUrl && (
                <m.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 border-l-2 border-gold pl-3">
                  WhatsApp should now be open with your message. Press send there to reach us. If it did not open,{' '}
                  <a className="font-bold underline" href={sentUrl} target="_blank" rel="noopener noreferrer">open WhatsApp here</a>.
                </m.p>
              )}
            </div>
            <p className="mt-4 text-[0.92rem] text-slate">This website does not store your details.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
