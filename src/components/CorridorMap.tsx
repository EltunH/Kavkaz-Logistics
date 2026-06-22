import { corridorCities } from "../data/site";

/** Stylized China → Baku corridor: animated arc + travelling marker + pulsing pins. */
export function CorridorMap() {
  const pins = [
    { x: 70, y: 210 },
    { x: 215, y: 150 },
    { x: 380, y: 120 },
    { x: 540, y: 92 },
  ];

  return (
    <svg viewBox="0 0 600 300" className="h-auto w-full" fill="none" role="img" aria-label="Çin–Bakı koridoru">
      <defs>
        <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ef5a45" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#db3b2b" />
        </linearGradient>
        <path id="route" d="M70 210 C 180 150, 300 110, 540 92" />
      </defs>

      <use href="#route" stroke="var(--color-line)" strokeWidth="10" strokeLinecap="round" />
      <use href="#route" stroke="url(#arc)" strokeWidth="3" strokeLinecap="round" />
      <use href="#route" className="corridor-dash" stroke="#db3b2b" strokeWidth="3" strokeLinecap="round" />

      <g style={{ offsetPath: "path('M70 210 C 180 150, 300 110, 540 92')" } as React.CSSProperties}>
        <g style={{ animation: "corridor-move 6s linear infinite" } as React.CSSProperties}>
          <circle r="9" fill="#db3b2b" />
          <circle r="9" fill="none" stroke="#db3b2b" strokeWidth="2" opacity="0.4">
            <animate attributeName="r" values="9;16;9" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>

      {pins.map((p, i) => (
        <g key={i}>
          <circle className="pin-pulse" style={{ animationDelay: `${i * 0.5}s` }} cx={p.x} cy={p.y} r="6" fill="#db3b2b" />
          <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--color-ink-700)">
            {corridorCities[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
