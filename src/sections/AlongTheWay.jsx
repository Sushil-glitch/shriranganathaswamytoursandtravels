import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Img from '../components/Img.jsx';
import { alongTheWay } from '../config/site.config.js';
import { useGsap } from '../lib/useGsap.js';

/** Sideways photo strip. Swipe on phones, arrows or keyboard on larger screens. */
export default function AlongTheWay() {
  const root = useRef(null);
  const strip = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = strip.current;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useGsap(root, (gsap) => {
    gsap.from('[data-strip]', {
      x: () => Math.min(window.innerWidth * 0.18, 260),
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: 0.8, invalidateOnRefresh: true },
    });
  });

  const move = (dir) => strip.current.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: 'smooth' });
  const arrow = 'grid size-12 place-items-center border-[1.5px] border-forest text-forest transition-colors hover:bg-forest hover:text-ivory disabled:border-forest/30 disabled:text-forest/40 disabled:hover:bg-transparent';

  return (
    <section id="along-the-way" ref={root} aria-labelledby="along-heading" className="overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-20">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div data-reveal="group">
          <h2 id="along-heading" className="section-title text-forest">{alongTheWay.heading}</h2>
          <p className="mt-5 max-w-[56ch] text-lg">{alongTheWay.text}</p>
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" className={arrow} aria-label="Previous photos" disabled={edge.start} onClick={() => move(-1)}><ChevronLeft size={24} /></button>
          <button type="button" className={arrow} aria-label="Next photos" disabled={edge.end} onClick={() => move(1)}><ChevronRight size={24} /></button>
        </div>
      </div>

      <div ref={strip} tabIndex={0} role="region" aria-label="Photos from along the way" className="strip mt-10 overflow-x-auto pb-4 lg:mt-12">
        <ul data-strip className="flex w-max gap-4 px-[max(clamp(1.25rem,4vw,3rem),calc((100vw-82rem)/2+3rem))] lg:gap-6">
          {alongTheWay.items.map((item, i) => (
            <li key={item.photo} className={`w-[min(68vw,18.5rem)] shrink-0 snap-center lg:w-[21rem] ${i % 2 ? 'lg:mt-14' : ''}`}>
              <figure>
                <div className="aspect-[4/5] overflow-hidden">
                  <Img photo={item.photo} sizes="(min-width: 1024px) 21rem, 68vw" className="transition-transform duration-[900ms] ease-out hover:scale-105" />
                </div>
                <figcaption className="font-display mt-4 text-xl text-forest">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
