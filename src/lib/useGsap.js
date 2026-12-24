import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

/** Runs a GSAP setup scoped to `ref`, only when the visitor allows motion. Cleans up on unmount. */
export function useGsap(ref, setup) {
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia(ref);
    mm.add('(prefers-reduced-motion: no-preference)', () => setup(gsap, ScrollTrigger));
    return () => mm.revert();
    // Setup runs once: every animation here is tied to static markup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Shared scroll reveals, driven by data attributes in the markup. */
export function usePageReveals(ref) {
  useGsap(ref, (g) => {
    g.utils.toArray('[data-reveal="image"]').forEach((el) => {
      const img = el.querySelector('img');
      g.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        .from(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' })
        .from(img, { scale: 1.15, duration: 1.4, ease: 'power3.out', clearProps: 'scale,transform' }, 0.15);
    });

    g.utils.toArray('[data-reveal="group"]').forEach((el) => {
      g.from(el.children, {
        y: 22,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      });
    });

    g.utils.toArray('[data-parallax]').forEach((el) => {
      g.fromTo(el, { yPercent: -7 }, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });
}
