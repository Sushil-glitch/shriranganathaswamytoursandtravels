import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { business } from '../config/site.config.js';
import { phoneHref, whatsappUrl } from '../lib/contact.js';
import { useEnquiry } from '../lib/enquiry.jsx';

/** Thumb-reach actions on phones. Hidden over the hero, the form and the contact details. */
export default function MobileBar() {
  const { enquire } = useEnquiry();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setVisible(![...seen.values()].some(Boolean));
    });
    ['home', 'plan', 'contact', 'closing', 'footer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-forest/15 bg-ivory p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${
        visible ? '' : 'translate-y-full'
      }`}
    >
      <button type="button" className="btn btn-gold flex-1 !px-3" onClick={() => enquire()}>
        Plan Your Trip
      </button>
      <a
        className="btn btn-forest flex-1 !px-3"
        href={whatsappUrl(`Hello ${business.name}, I have a question about a trip.`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} aria-hidden="true" /> WhatsApp
      </a>
      {phoneHref && (
        <a className="btn border-[1.5px] border-forest !px-4 text-forest" href={phoneHref} aria-label={`Call ${business.phone}`}>
          <Phone size={20} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
