import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { Menu, Phone, X } from 'lucide-react';
import { business, navigation } from '../config/site.config.js';
import { phoneHref } from '../lib/contact.js';
import { useEnquiry } from '../lib/enquiry.jsx';
import Logo from './Logo.jsx';

export default function Navbar() {
  const { enquire } = useEnquiry();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    // Watch every section, so the highlight clears in sections that are not in the menu.
    document.querySelectorAll('main > section').forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const desktop = window.matchMedia('(min-width: 1100px)');
    const close = () => setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close();
        toggleRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  // Unlock scrolling before jumping, so the menu never blocks the scroll.
  const go = (action) => {
    document.body.style.overflow = '';
    setOpen(false);
    action?.();
  };

  const light = !solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        light ? 'text-ivory' : 'bg-ivory text-forest border-b border-forest/15'
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" aria-label={`${business.name}, home`} onClick={() => go()}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 min-[1100px]:flex">
          <ul className="flex gap-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? 'true' : undefined}
                  className={`block border-b-2 py-2 text-[0.98rem] font-semibold transition-colors hover:border-gold ${
                    active === item.href ? 'border-gold' : 'border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-gold !min-h-11 !px-5" onClick={() => enquire()}>
            Plan Your Trip
          </button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid size-12 place-items-center min-[1100px]:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-[4.5rem] h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ivory min-[1100px]:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="shell flex min-h-full flex-col justify-between gap-8 py-6">
              <ul>
                {navigation.map((item) => (
                  <li key={item.href} className="border-b border-forest/15">
                    <a href={item.href} onClick={() => go()} className="font-display block py-3.5 text-[1.7rem]">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="grid gap-3">
                <button type="button" className="btn btn-gold" onClick={() => go(enquire)}>
                  Plan Your Trip
                </button>
                {phoneHref && (
                  <a className="btn border-forest border-[1.5px]" href={phoneHref}>
                    <Phone size={18} aria-hidden="true" /> Call {business.phone}
                  </a>
                )}
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
