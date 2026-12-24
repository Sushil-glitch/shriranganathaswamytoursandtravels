import { business } from '../config/site.config.js';

export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="px-6 text-center">
        <svg viewBox="0 0 320 100" className="mx-auto w-[min(320px,80vw)] overflow-visible">
          <path d="M10 84C60 84 62 34 112 34S160 78 208 70S262 18 310 22" fill="none" stroke="var(--color-forest-soft)" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
          <path className="loader-line" pathLength="1" d="M10 84C60 84 62 34 112 34S160 78 208 70S262 18 310 22" fill="none" stroke="var(--color-gold)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="10" cy="84" r="4" fill="var(--color-gold)" />
          <g className="loader-pin">
            <path d="M0 0C-6-9-11-14-11-21a11 11 0 0 1 22 0C11-14 6-9 0 0Z" fill="var(--color-gold)" />
            <circle cy="-21" r="4" fill="var(--color-forest)" />
          </g>
        </svg>
        <p className="font-display mt-8 text-2xl sm:text-3xl">{business.nameLine1}</p>
        <p className="mt-1 font-semibold opacity-80">{business.nameLine2}</p>
      </div>
    </div>
  );
}
