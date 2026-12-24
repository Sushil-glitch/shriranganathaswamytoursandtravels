import { useRef, useState } from 'react';
import Img from '../components/Img.jsx';
import RouteMap from '../components/RouteMap.jsx';
import SampleNote from '../components/SampleNote.jsx';
import { destinations, site } from '../config/site.config.js';
import { useEnquiry } from '../lib/enquiry.jsx';
import { useGsap } from '../lib/useGsap.js';

export default function Destinations() {
  const root = useRef(null);
  const { enquire } = useEnquiry();
  const [active, setActive] = useState(destinations[0].id);

  useGsap(root, (gsap, ScrollTrigger) => {
    gsap.utils.toArray('[data-destination]').forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && setActive(el.dataset.destination),
      });
    });
  });

  return (
    <section id="destinations" ref={root} className="bg-forest py-20 text-ivory lg:py-28">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div data-reveal="group">
                <h2 className="section-title">Popular destinations</h2>
                <p className="mt-5 max-w-[42ch] text-lg">
                  Hill stations, temple towns and backwaters, all within reach of Bengaluru.
                </p>
                <SampleNote show={!site.destinationsApproved} className="mt-5">
                  These are sample destinations. Ask us about any place you have in mind.
                </SampleNote>
              </div>
              <div className="mt-8 hidden max-w-[30rem] lg:block">
                <RouteMap activeId={active} />
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:col-span-7">
            {destinations.map((d) => (
              <li
                key={d.id}
                data-destination={d.id}
                className={`group ${d.wide ? 'col-span-2' : ''}`}
                onMouseEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
              >
                <div data-reveal="image" className={`overflow-hidden ${d.wide ? 'aspect-[3/2] sm:aspect-[16/9]' : 'aspect-[4/5]'}`}>
                  <Img
                    photo={d.photo}
                   
                    sizes={d.wide ? '(min-width: 1024px) 55vw, 92vw' : '(min-width: 1024px) 27vw, 46vw'}
                    className="transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-[1.65rem] sm:mt-5 sm:text-3xl">{d.name}</h3>
                <p className="mt-0.5 text-[0.98rem] text-gold-light">{d.state}</p>
                <p className="mt-2 max-w-[48ch] text-[1rem] sm:text-[1.0625rem]">{d.text}</p>
                <button type="button" className="text-link mt-1 text-left" onClick={() => enquire({ destination: d.name })}>
                  Plan a trip to {d.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
