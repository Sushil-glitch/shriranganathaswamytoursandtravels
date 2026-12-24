import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { hero } from '../config/site.config.js';
import { getPhoto, photoPosition, photoSet, photoUrl, tallPhotoUrl } from '../lib/image.js';
import { useEnquiry } from '../lib/enquiry.jsx';
import { useGsap } from '../lib/useGsap.js';

const SLIDE_MS = 6500;

export default function Hero() {
  const root = useRef(null);
  const { enquire } = useEnquiry();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(1); // later slides load after the first one

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const t = setTimeout(() => setLoaded(hero.slides.length), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % hero.slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [playing, index]);

  useGsap(root, (gsap, ScrollTrigger) => {
    const intro = gsap
      .timeline({ paused: true })
      .from('[data-line]', { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out' })
      .from('[data-after]', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.45);

    const loader = document.querySelector('.loader');
    const loading = loader && !['none'].includes(getComputedStyle(loader).display) && getComputedStyle(loader).visibility !== 'hidden';
    const play = (e) => (!e || e.target === loader) && intro.play();
    if (loading) loader.addEventListener('animationend', play);
    else play();

    gsap.to('[data-hero-media]', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    ScrollTrigger.refresh();
    return () => loader?.removeEventListener('animationend', play);
  });

  const show = (i) => {
    setLoaded(hero.slides.length);
    setIndex(i);
  };

  return (
    <section id="home" ref={root} className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep text-ivory">
      <div data-hero-media className="absolute inset-0">
        {hero.slides.slice(0, loaded).map((slide, i) => {
          const p = getPhoto(slide.photo);
          return (
            <picture key={slide.photo}>
              {tallPhotoUrl(p) && <source media="(max-width: 767px) and (orientation: portrait)" srcSet={tallPhotoUrl(p)} />}
              <img
                src={photoUrl(p)}
                srcSet={photoSet(p)}
                sizes="100vw"
                style={{ objectPosition: photoPosition(p) }}
                alt={i === index ? p.alt : ''}
                aria-hidden={i !== index}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className={`absolute inset-0 h-full w-full !bg-transparent object-cover transition-[opacity,scale] duration-[1600ms] ease-out ${
                  i === index ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
            </picture>
          );
        })}
      </div>
      <div className="absolute inset-0 bg-forest-deep/30 md:hidden" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(13_47_41/0.8)_0%,rgb(13_47_41/0.36)_45%,rgb(13_47_41/0.12)_75%,rgb(13_47_41/0.45)_100%)]" />

      <div className="shell relative flex flex-col gap-10 pt-28 pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
        <div className="max-w-[46rem]">
          <h1 className="text-[clamp(2.7rem,1.5rem+5.6vw,6rem)] leading-[1.02] tracking-[-0.02em]">
            {hero.headline.map((line, i) => (
              <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.18em]">
                <span data-line className="block">
                  {line}
                  {i < hero.headline.length - 1 ? ' ' : ''}
                </span>
              </span>
            ))}
          </h1>
          <p data-after className="mt-6 max-w-[34rem] text-lg sm:text-xl">
            {hero.text}
          </p>
          <div data-after className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn btn-gold" onClick={() => enquire()}>
              Plan Your Trip
            </button>
            <a href="#destinations" className="btn btn-outline-light">
              Explore Destinations
            </a>
          </div>
        </div>

        <div data-after className="lg:w-[25rem]">
          <div className="flex items-center justify-between gap-4">
            <p className="font-semibold" aria-live={playing ? 'off' : 'polite'}>
              {hero.slides[index].place}
            </p>
            <button
              type="button"
              className="-mr-2 grid size-11 place-items-center hover:text-gold-light"
              aria-label={playing ? 'Pause photos' : 'Play photos'}
              onClick={() => setPlaying((v) => !v)}
            >
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
          <div className="mt-1 grid grid-cols-3 gap-3">
            {hero.slides.map((slide, i) => {
              const p = getPhoto(slide.photo);
              return (
                <button
                  key={slide.photo}
                  type="button"
                  onClick={() => show(i)}
                  aria-label={`Show ${slide.place}`}
                  aria-current={i === index ? 'true' : undefined}
                  className="group text-left"
                >
                  <span
                    className={`block aspect-[2/1] overflow-hidden transition-opacity sm:aspect-[3/2] ${i === index ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'}`}
                  >
                    <img
                      src={photoUrl(p)}
                      srcSet={photoSet(p)}
                      sizes="9rem"
                      alt=""
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photoPosition(p) }}
                    />
                  </span>
                  <span className="relative mt-2 block h-[3px] overflow-hidden bg-ivory/40">
                    {i === index && (
                      <span
                        key={`${index}-${playing}`}
                        className="absolute inset-0 origin-left bg-gold"
                        style={playing ? { animation: `slide-progress ${SLIDE_MS}ms linear forwards` } : undefined}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
