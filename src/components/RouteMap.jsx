import * as m from 'motion/react-m';
import { destinations } from '../config/site.config.js';
import { LAND_PATH, MAP_SIZE, project } from '../lib/paths.js';

const START = project([12.9716, 77.5946]);

function curve([x, y]) {
  const [sx, sy] = START;
  const bend = x > sx ? -0.16 : 0.16;
  const cx = (sx + x) / 2 + (y - sy) * bend;
  const cy = (sy + y) / 2 - (x - sx) * bend;
  return `M${sx} ${sy}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
}

/** Line map from Bengaluru. The gold route follows whichever destination is in focus. */
export default function RouteMap({ activeId }) {
  const active = destinations.find((d) => d.id === activeId) ?? destinations[0];
  const end = project(active.location);

  return (
    <svg viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height}`} className="block w-full overflow-hidden" role="img" aria-label={`Map of South India showing a route from Bengaluru to ${active.name}`}>
      <path d={LAND_PATH} fill="var(--color-forest-soft)" stroke="var(--color-ivory)" strokeOpacity="0.35" strokeWidth="1.5" />
      {destinations.map((d) => (
        <path key={d.id} d={curve(project(d.location))} fill="none" stroke="var(--color-ivory)" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="3 7" strokeLinecap="round" />
      ))}
      <m.path
        key={active.id}
        d={curve(end)}
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      {destinations.map((d) => {
        const [x, y] = project(d.location);
        const on = d.id === active.id;
        const left = d.labelSide === 'left';
        return (
          <g key={d.id}>
            <circle cx={x} cy={y} r={on ? 0 : 5} fill="var(--color-ivory)" />
            <text x={x + (left ? -1 : 1) * (on ? 22 : 16)} y={y + 7} textAnchor={left ? 'end' : 'start'} fontSize={on ? 25 : 21} fontWeight={on ? 700 : 500} fill={on ? 'var(--color-gold-light)' : 'var(--color-ivory)'}>
              {d.name}
            </text>
          </g>
        );
      })}
      <circle cx={START[0]} cy={START[1]} r="8" fill="var(--color-gold)" stroke="var(--color-ivory)" strokeWidth="3" />
      <text x={START[0]} y={START[1] - 20} textAnchor="middle" fontSize="25" fontWeight="700" fill="var(--color-ivory)">Bengaluru</text>
      <m.g key={`pin-${active.id}`} initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.35 }}>
        <path transform={`translate(${end[0]} ${end[1]})`} d="M0 0C-7-10-12-15.5-12-23.5a12 12 0 0 1 24 0C12-15.5 7-10 0 0Z" fill="var(--color-gold)" />
        <circle cx={end[0]} cy={end[1] - 23} r="4.5" fill="var(--color-forest)" />
      </m.g>
    </svg>
  );
}
