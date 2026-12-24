import { business } from '../config/site.config.js';

export function PinMark({ className = '' }) {
  return (
    <svg viewBox="0 0 32 40" className={className} aria-hidden="true">
      <path d="M16 1C7.7 1 1 7.6 1 15.8 1 27 16 39 16 39s15-12 15-23.2C31 7.6 24.3 1 16 1Z" fill="var(--color-gold)" />
      <path d="M11 25c0-5 10-4.5 10-9.5S11 12 11 7.5" fill="none" stroke="var(--color-forest)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <PinMark className="h-9 w-auto shrink-0" />
      <span className="leading-tight">
        <span className="font-display block text-[1.05rem] font-semibold whitespace-nowrap sm:text-[1.2rem]">{business.nameLine1}</span>
        <span className="block text-[0.82rem] font-semibold opacity-85">{business.nameLine2}</span>
      </span>
    </span>
  );
}
