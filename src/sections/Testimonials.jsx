import Img from '../components/Img.jsx';
import { business, testimonials, testimonialsPhoto } from '../config/site.config.js';
import { whatsappUrl } from '../lib/contact.js';

const verified = testimonials.filter((t) => t.verified && t.quote && t.name);
const reviewMessage = `Hello ${business.name}, I travelled with you and would like to share a review.`;

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-20 lg:py-28">
      <div className="shell grid items-center gap-x-16 gap-y-10 md:grid-cols-12">
        <div data-reveal="image" className="aspect-[4/3] overflow-hidden md:col-span-5 md:aspect-[4/5]">
          <Img photo={testimonialsPhoto} sizes="(min-width: 768px) 38vw, 92vw" />
        </div>
        <div className="md:col-span-7">
          <h2 id="testimonials-heading" className="section-title text-forest max-w-[12ch]">
            What our travellers say
          </h2>

          <div className="mt-8">
            {verified.length > 0 ? (
              <ul className="divide-y divide-forest/25 border-y border-forest/25">
                {verified.map((t) => (
                  <li key={`${t.name}-${t.quote.slice(0, 20)}`} className="py-8">
                    <figure>
                      <blockquote className="font-display text-[1.45rem] leading-snug text-forest lg:text-[1.7rem]">
                        <p>“{t.quote}”</p>
                      </blockquote>
                      <figcaption className="mt-5">
                        <span className="font-bold">{t.name}</span>
                        {t.trip && <span className="block text-slate">{t.trip}</span>}
                        {t.source &&
                          (t.url ? (
                            <a className="text-link" href={t.url} target="_blank" rel="noopener noreferrer">
                              {t.source}
                            </a>
                          ) : (
                            <span className="block text-slate">{t.source}</span>
                          ))}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ) : (
              <div data-reveal="group">
                <p className="max-w-[44ch] text-xl leading-relaxed">
                  We only publish reviews from real customers, with their permission. The first ones will appear here soon.
                </p>
                <a className="text-link mt-4 text-forest" href={whatsappUrl(reviewMessage)} target="_blank" rel="noopener noreferrer">
                  Travelled with us? Share your review
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
