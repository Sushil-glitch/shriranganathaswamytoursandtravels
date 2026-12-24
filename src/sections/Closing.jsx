import Img from '../components/Img.jsx';
import { closing } from '../config/site.config.js';
import { useEnquiry } from '../lib/enquiry.jsx';

export default function Closing() {
  const { enquire } = useEnquiry();
  return (
    <section id="closing" aria-labelledby="closing-heading" className="relative overflow-hidden bg-forest-deep text-ivory">
      <div data-parallax className="absolute inset-x-0 -inset-y-[9%]">
        <Img photo={closing.photo} alt="" />
      </div>
      <div className="absolute inset-0 bg-forest-deep/45" />
      <div className="shell relative flex min-h-[26rem] flex-col items-start justify-center py-20 lg:min-h-[34rem]" data-reveal="group">
        <h2 id="closing-heading" className="max-w-[14ch] text-[clamp(2.4rem,1.5rem+3.6vw,4.6rem)] tracking-[-0.015em]">{closing.heading}</h2>
        <p className="mt-4 max-w-[40ch] text-lg sm:text-xl">{closing.text}</p>
        <div className="mt-8"><button type="button" className="btn btn-gold" onClick={() => enquire()}>Plan Your Trip</button></div>
      </div>
    </section>
  );
}
