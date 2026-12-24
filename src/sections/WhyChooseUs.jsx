import Img from '../components/Img.jsx';
import { whyChooseUs } from '../config/site.config.js';

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-heading" className="bg-ivory-deep">
      <div className="relative h-[clamp(16rem,46vw,34rem)] overflow-hidden">
        <div data-parallax className="absolute inset-x-0 -inset-y-[9%]">
          <Img photo={whyChooseUs.photo} sizes="100vw" />
        </div>
      </div>
      <div className="shell grid gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <h2 id="why-heading" className="section-title text-forest lg:col-span-4">{whyChooseUs.heading}</h2>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8" data-reveal="group">
          {whyChooseUs.points.map((p) => (
            <div key={p.title}>
              <dt className="font-display text-2xl text-forest">{p.title}</dt>
              <dd className="mt-2 max-w-[42ch]">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
