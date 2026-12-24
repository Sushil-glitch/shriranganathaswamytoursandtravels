import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { business } from '../config/site.config.js';
import { phoneHref, whatsappUrl } from '../lib/contact.js';

const place = `${business.city}, ${business.state}`;
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`;

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4 border-t border-forest/25 py-5">
      <Icon size={22} strokeWidth={1.7} className="mt-1 shrink-0 text-forest" aria-hidden="true" />
      <div>
        <dt className="font-bold text-forest">{label}</dt>
        <dd className="mt-0.5">{children}</dd>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="section-title text-forest">Contact us</h2>
          <dl className="mt-8 border-b border-forest/25">
            <Row icon={MapPin} label="Office">
              {business.address ? (
                <address className="not-italic">{business.address.street}<br />{place} {business.address.postalCode}</address>
              ) : (
                <>{place}<br /><span className="text-slate">Full address will be added soon.</span></>
              )}
            </Row>
            <Row icon={MessageCircle} label="WhatsApp">
              <a className="text-link !min-h-9" href={whatsappUrl(`Hello ${business.name}, I have a question about a trip.`)} target="_blank" rel="noopener noreferrer">Send us a message</a>
            </Row>
            <Row icon={Phone} label="Phone">
              {phoneHref ? <a className="text-link !min-h-9" href={phoneHref}>{business.phone}</a> : <span className="text-slate">Phone number will be added soon.</span>}
            </Row>
            {business.email && (
              <Row icon={Mail} label="Email"><a className="text-link !min-h-9 break-all" href={`mailto:${business.email}`}>{business.email}</a></Row>
            )}
            <Row icon={Clock} label="Hours">
              {business.hours ? business.hours.label : <span className="text-slate">Opening hours will be added soon.</span>}
            </Row>
          </dl>
        </div>
        <div className="flex flex-col lg:col-span-7">
          <iframe title={`Google map of ${business.mapQuery}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="min-h-[24rem] w-full flex-1 border-0 bg-ivory-deep" allowFullScreen />
          <a className="text-link mt-2 self-start text-forest" href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
      </div>
    </section>
  );
}
