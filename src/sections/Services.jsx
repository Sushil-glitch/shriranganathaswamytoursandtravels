import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { Minus, Plus } from 'lucide-react';
import Img from '../components/Img.jsx';
import { optionalServices, services } from '../config/site.config.js';
import { useEnquiry } from '../lib/enquiry.jsx';

export default function Services() {
  const { enquire } = useEnquiry();
  const [open, setOpen] = useState(0);
  const optional = optionalServices.filter((s) => s.enabled);

  return (
    <section id="services" className="border-t border-forest/15 py-20 lg:py-28">
      <div className="shell">
        <h2 className="section-title text-forest" data-reveal="group"><span className="block">Our services</span></h2>

        <div className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-cols-12">
          <ul className="border-t border-forest/25 lg:col-span-7">
            {services.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.id} className="border-b border-forest/25">
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-[clamp(1.45rem,1.1rem+1.3vw,2.2rem)] text-forest lg:py-6"
                      aria-expanded={isOpen}
                      aria-controls={`service-${s.id}`}
                      onClick={() => setOpen(i)}
                    >
                      {s.title}
                      {isOpen ? <Minus className="shrink-0 text-gold" aria-hidden="true" /> : <Plus className="shrink-0 text-gold" aria-hidden="true" />}
                    </button>
                  </h3>
                  <m.div
                    id={`service-${s.id}`}
                    initial={false}
                    animate={isOpen ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                    transition={{ duration: 0.4, ease: [0.3, 0, 0.1, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-7">
                      <div className="mb-5 aspect-[3/2] lg:hidden">
                        <Img photo={s.photo} sizes="92vw" />
                      </div>
                      <p className="max-w-[54ch]">{s.text}</p>
                      <button
                        type="button"
                        className="text-link mt-3 text-forest"
                        onClick={() => enquire({ tripType: s.tripType, destination: s.destination })}
                      >
                        Enquire about {s.title.charAt(0).toLowerCase() === 'k' ? s.title : s.title.toLowerCase()}
                      </button>
                    </div>
                  </m.div>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden aspect-[4/5] overflow-hidden lg:col-span-5 lg:block" aria-hidden="true">
            <AnimatePresence initial={false}>
              <m.div
                key={services[open].photo}
                className="absolute inset-0"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                exit={{ opacity: 0.99 }}
                transition={{ duration: 0.75, ease: [0.65, 0, 0.2, 1] }}
              >
                <Img photo={services[open].photo} sizes="38vw" alt="" />
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        {optional.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <h3 className="text-2xl text-forest">Also ask us about</h3>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
              {optional.map((s) => (
                <li key={s.id}>
                  <button type="button" className="group block w-full text-left" onClick={() => enquire({ tripType: s.tripType })}>
                    <span data-reveal="image" className="block aspect-[8/5] overflow-hidden">
                      <Img photo={s.photo} alt="" sizes="(min-width: 1024px) 23vw, 46vw" className="transition-transform duration-[900ms] ease-out group-hover:scale-105" />
                    </span>
                    <span className="mt-3 block font-bold text-forest decoration-gold decoration-2 underline-offset-4 group-hover:underline">{s.title}</span>
                    <span className="mt-0.5 block text-[0.98rem] text-slate">{s.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
