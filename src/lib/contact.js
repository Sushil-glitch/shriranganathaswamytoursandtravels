import { business } from '../config/site.config.js';

const digits = (value) => (value ?? '').replace(/\D/g, '');

export const phoneHref = business.phone ? `tel:+${digits(business.phone)}` : null;

export function whatsappUrl(message) {
  const text = encodeURIComponent(message);
  const number = digits(business.whatsapp);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Today's date as YYYY-MM-DD in the visitor's own time zone. */
export function today() {
  const now = new Date();
  return new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function enquiryRows(v) {
  return [
    ['Name', v.name.trim()],
    ['Mobile', v.mobile.trim()],
    ['Trip type', v.tripType],
    ['Pickup', v.pickup.trim()],
    ['Destination', v.destination.trim()],
    ['Travel date', formatDate(v.date)],
    ['Passengers', v.passengers],
    ...(v.vehicle ? [['Preferred vehicle', v.vehicle]] : []),
  ];
}

export function enquiryMessage(v) {
  return [
    `Hello ${business.name}, I would like to plan a trip.`,
    '',
    ...enquiryRows(v).map(([label, value]) => `*${label}:* ${value}`),
    '',
    'Please share the available options. Thank you.',
  ].join('\n');
}

export function validateEnquiry(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Enter your name.';

  const mobile = digits(v.mobile).replace(/^(?:91|0)(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(mobile)) errors.mobile = 'Enter a 10-digit Indian mobile number.';

  if (v.pickup.trim().length < 2) errors.pickup = 'Enter where we should pick you up.';
  if (v.destination.trim().length < 2) errors.destination = 'Enter where you want to go.';

  if (!v.date) errors.date = 'Choose a travel date.';
  else if (v.date < today()) errors.date = 'Choose today or a later date.';

  const count = Number(v.passengers);
  if (!Number.isInteger(count) || count < 1 || count > 60) errors.passengers = 'Enter a number from 1 to 60.';

  if (!v.tripType) errors.tripType = 'Choose a trip type.';
  return errors;
}
