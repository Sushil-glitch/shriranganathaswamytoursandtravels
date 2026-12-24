import { UserRound } from 'lucide-react';
import Img from '../components/Img.jsx';
import SampleNote from '../components/SampleNote.jsx';
import { fleet, site } from '../config/site.config.js';
import { useEnquiry } from '../lib/enquiry.jsx';

export default function Fleet() {
  const { enquire } = useEnquiry();
  return (
    <section id="fleet" className="py-20 lg:py-28">
      <div className="shell">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-16" data-reveal="group">
          <h2 className="section-title max-w-[15ch] text-forest lg:col-span-6">{site.fleetApproved ? 'Our fleet' : 'Our fleet options'}</h2>
          <div className="lg:col-span-6">
            <p className="max-w-[52ch] text-lg">Pick a size that fits your group. Not sure? Tell us how many people and bags, and we will suggest one.</p>
            <SampleNote show={!site.fleetApproved} className="mt-4 text-slate">
              Sample vehicle categories and photos. Models and seating are confirmed when you enquire.
            </SampleNote>
          </div>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16">
          {fleet.map((v) => (
            <li key={v.id} className="group">
              <div data-reveal="image" className="aspect-[3/2] overflow-hidden">
                <Img photo={v.photo} sizes="(min-width: 768px) 46vw, 92vw" className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]" />
              </div>
              <div className="mt-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                <div>
                  <h3 className="text-[1.75rem] text-forest">{v.name}</h3>
                  <p className="mt-1 text-slate">{v.text}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-forest">
                    <span className="flex" aria-hidden="true">
                      {Array.from({ length: v.passengers }, (_, i) => (
                        <UserRound key={i} size={17} strokeWidth={2} className="-mr-0.5" />
                      ))}
                    </span>
                    <span className="font-bold">Up to {v.passengers} passengers</span>
                  </div>
                </div>
                <button type="button" className="btn border-[1.5px] border-forest text-forest hover:bg-forest hover:text-ivory" onClick={() => enquire({ vehicle: v.name })}>
                  Enquire<span className="sr-only"> about {v.name}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
