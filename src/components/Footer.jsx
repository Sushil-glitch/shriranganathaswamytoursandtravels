import { business, navigation, photos, services } from '../config/site.config.js';
import { useEnquiry } from '../lib/enquiry.jsx';
import Logo from './Logo.jsx';

const credits = [...new Set(Object.values(photos).filter((p) => p.id && p.credit).map((p) => p.credit))];

export default function Footer() {
  const { enquire } = useEnquiry();
  return (
    <footer id="footer" className="bg-charcoal text-ivory">
      <div className="shell pt-16 pb-8">
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-[40ch] text-ivory/85">Holidays, pilgrimages and chauffeur-driven trips across South India, planned from {business.city}.</p>
            <button type="button" className="btn btn-gold mt-6" onClick={() => enquire()}>Plan Your Trip</button>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xl">Quick links</h2>
            <ul className="mt-3">
              {navigation.map((n) => (
                <li key={n.href}><a className="block py-1.5 hover:text-gold-light" href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="text-xl">Services</h2>
            <ul className="mt-3">
              {services.map((s) => (
                <li key={s.id}>
                  <button type="button" className="py-1.5 text-left hover:text-gold-light" onClick={() => enquire({ tripType: s.tripType, destination: s.destination })}>{s.title}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-xl">Follow us</h2>
            <ul className="mt-3">
              {business.social.map((s) => (
                <li key={s.label} className="py-1.5">
                  {s.url ? <a className="hover:text-gold-light" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : <span className="text-ivory/70">{s.label} (coming soon)</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 border-t border-ivory/20 pt-6 text-[0.92rem] text-ivory/75">
          <p>© {__BUILD_YEAR__} {business.name}</p>
          {credits.length > 0 && (
            <details className="mt-2">
              <summary className="inline-block py-1.5 hover:text-ivory">Photo credits</summary>
              <p className="mt-1 max-w-[80ch]">
                Photos from Unsplash by{' '}
                {credits.map((c, i) => (
                  <span key={c}>{i > 0 && ', '}<a className="underline hover:text-ivory" href={`https://unsplash.com/@${c}`} target="_blank" rel="noopener noreferrer">@{c}</a></span>
                ))}.
              </p>
            </details>
          )}
        </div>
      </div>
    </footer>
  );
}
