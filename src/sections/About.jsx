import { useRef } from 'react';
import Img from '../components/Img.jsx';
import { about } from '../config/site.config.js';
import { useEnquiry } from '../lib/enquiry.jsx';
import { ROAD_PATH } from '../lib/paths.js';
import { useGsap } from '../lib/useGsap.js';

/** The gold route is traced over the real road in the photo and drawn as the visitor scrolls. */
export default function About() {
  const root = useRef(null);
  const { enquire } = useEnquiry();

  useGsap(root, (gsap) => {
    const line = root.current.querySelector('[data-road]');
    const pin = root.current.querySelector('[data-pin]');
    const total = line.getTotalLength();
    const state = { p: 0 };
    const place = () => {
      const pt = line.getPointAtLength(total * state.p);
      pin.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      line.style.strokeDashoffset = 1 - state.p;
    };
    place();
    gsap.to(state, {
      p: 1,
      ease: 'none',
      onUpdate: place,
      scrollTrigger: { trigger: '[data-road-photo]', start: 'top 65%', end: 'bottom 75%', scrub: 0.6 },
    });
    return () => {
      line.style.strokeDashoffset = 0;
      pin.setAttribute('transform', 'translate(258.6 97.2)');
    };
  });

  return (
    <section id="about" ref={root} className="py-20 lg:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-[36rem] pb-[14%] lg:col-span-6 lg:max-w-none">
          <div data-road-photo className="relative aspect-[3/4] w-[82%] overflow-hidden">
            <Img photo={about.photo} sizes="(min-width: 1024px) 38vw, 76vw" />
            <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path
                data-road
                pathLength="1"
                d={ROAD_PATH}
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="1"
                strokeDashoffset="0"
              />
              <g data-pin transform="translate(258.6 97.2)">
                <path d="M0 0C-7-10-12-15.5-12-23.5a12 12 0 0 1 24 0C12-15.5 7-10 0 0Z" fill="var(--color-ivory)" />
                <circle cy="-23" r="4.5" fill="var(--color-forest)" />
              </g>
            </svg>
          </div>
          <figure className="absolute right-0 bottom-0 w-[56%] border-[6px] border-ivory bg-ivory lg:border-[10px]">
            <div data-reveal="image" className="aspect-[3/2] overflow-hidden">
              <Img photo={about.secondPhoto} sizes="(min-width: 1024px) 26vw, 52vw" />
            </div>
            <figcaption className="pt-2 text-[0.88rem] text-slate">{about.secondCaption}</figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6" data-reveal="group">
          <h2 className="section-title max-w-[16ch] text-forest">{about.heading}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={p} className={`max-w-[60ch] ${i === 0 ? 'mt-8 text-xl leading-relaxed' : 'mt-5'}`}>
              {p}
            </p>
          ))}
          <div className="mt-8">
            <button type="button" className="text-link text-forest" onClick={() => enquire()}>
              Tell us about your trip
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
