import { useRef } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Footer from './components/Footer.jsx';
import Loader from './components/Loader.jsx';
import MobileBar from './components/MobileBar.jsx';
import Navbar from './components/Navbar.jsx';
import { EnquiryProvider } from './lib/enquiry.jsx';
import { usePageReveals } from './lib/useGsap.js';
import AlongTheWay from './sections/AlongTheWay.jsx';
import About from './sections/About.jsx';
import Closing from './sections/Closing.jsx';
import Contact from './sections/Contact.jsx';
import Destinations from './sections/Destinations.jsx';
import Fleet from './sections/Fleet.jsx';
import Hero from './sections/Hero.jsx';
import PlanTrip from './sections/PlanTrip.jsx';
import Services from './sections/Services.jsx';
import Testimonials from './sections/Testimonials.jsx';
import WhyChooseUs from './sections/WhyChooseUs.jsx';

export default function App() {
  const main = useRef(null);
  usePageReveals(main);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <EnquiryProvider>
          <Loader />
          <a href="#main" className="btn btn-gold fixed top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
          <Navbar />
          <main id="main" ref={main} tabIndex={-1} className="focus:outline-none">
            <Hero />
            <About />
            <Services />
            <Destinations />
            <AlongTheWay />
            <Fleet />
            <WhyChooseUs />
            <Testimonials />
            <PlanTrip />
            <Contact />
            <Closing />
          </main>
          <Footer />
          <MobileBar />
        </EnquiryProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
