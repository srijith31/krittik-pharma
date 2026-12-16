import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_LUXURY } from './MotionPrimitives';

const INDIA_HUB = { x: 316, y: 222 };

const ROUTES = [
  {
    id: 'middle-east',
    label: 'MIDDLE EAST',
    x: 205,
    y: 196,
    cx: 258,
    cy: 175,
    labelDx: -6,
    labelDy: -12,
    anchor: 'end',
  },
  {
    id: 'europe',
    label: 'EUROPE',
    x: 132,
    y: 88,
    cx: 215,
    cy: 112,
    labelDx: 0,
    labelDy: -12,
    anchor: 'middle',
  },
  {
    id: 'africa',
    label: 'AFRICA',
    x: 176,
    y: 298,
    cx: 235,
    cy: 278,
    labelDx: -10,
    labelDy: 16,
    anchor: 'end',
  },
  {
    id: 'south-asia',
    label: 'NEIGHBORING ASIA',
    x: 378,
    y: 194,
    cx: 348,
    cy: 178,
    labelDx: 10,
    labelDy: -10,
    anchor: 'start',
  },
  {
    id: 'sri-lanka',
    label: 'SRI LANKA',
    x: 332,
    y: 304,
    cx: 344,
    cy: 265,
    labelDx: 10,
    labelDy: 5,
    anchor: 'start',
  },
  {
    id: 'east-asia',
    label: 'EAST ASIA',
    x: 492,
    y: 136,
    cx: 412,
    cy: 140,
    labelDx: 8,
    labelDy: -10,
    anchor: 'start',
  },
  {
    id: 'se-asia',
    label: 'SE ASIA',
    x: 468,
    y: 292,
    cx: 405,
    cy: 245,
    labelDx: 10,
    labelDy: 14,
    anchor: 'start',
  },
];

export default function IndiaSupplyMap() {
  const mapRef = useRef(null);
  const inView = useInView(mapRef, { once: true, amount: 0.25 });

  return (
    <div ref={mapRef} className="india-map-card" aria-label="Animated map showing Krittik Pharma supply routes from India to nearby countries and global markets">
      <svg
        viewBox="0 0 640 400"
        className="india-map-svg"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="indiaHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle editorial latitude / longitude grid */}
        <g className="india-map-grid">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="128" y1="0" x2="128" y2="400" />
          <line x1="256" y1="0" x2="256" y2="400" />
          <line x1="384" y1="0" x2="384" y2="400" />
          <line x1="512" y1="0" x2="512" y2="400" />
        </g>

        {/* Surrounding landmasses (stylized editorial silhouettes) */}
        <g className="india-map-landmass">
          {/* Europe / Mediterranean */}
          <path d="M40 42 L155 34 L190 62 L172 104 L125 118 L78 106 L44 80 Z" />
          {/* Middle East / Arabian Peninsula */}
          <path d="M168 142 L238 146 L252 192 L222 232 L176 226 L156 178 Z" />
          {/* North & East Africa */}
          <path d="M36 164 L138 168 L164 232 L196 278 L174 358 L92 366 L38 292 Z" />
          {/* Central & East Asia */}
          <path d="M242 36 L496 32 L578 88 L548 164 L468 182 L386 158 L338 136 L262 114 Z" />
          {/* Southeast Asia & Maritime Archipelago */}
          <path d="M388 184 L446 192 L462 248 L434 268 L402 238 Z" />
          <path d="M448 286 L526 292 L542 324 L464 328 Z" />
          {/* Sri Lanka */}
          <path d="M326 292 L338 292 L340 314 L328 314 Z" />
        </g>

        {/* Highlighted India Hub Silhouette */}
        <motion.path
          className="india-map-india"
          d="M292 138 L322 132 L342 152 L366 168 L376 190 L356 208 L346 244 L326 286 L312 284 L294 242 L274 214 L272 184 L288 164 Z"
          initial={{ opacity: 0.4, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.96 }}
          transition={{ duration: 0.8, ease: EASE_LUXURY }}
          style={{ transformOrigin: '320px 210px' }}
        />

        {/* Soft ambient glow at India origin */}
        <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="44" fill="url(#indiaHubGlow)" />

        {/* Animated curved supply lines from India to nearby countries */}
        {ROUTES.map((route, index) => {
          const d = `M ${INDIA_HUB.x} ${INDIA_HUB.y} Q ${route.cx} ${route.cy} ${route.x} ${route.y}`;
          const delay = 0.2 + index * 0.14;

          return (
            <g key={route.id}>
              {/* Subtle dashed base guide */}
              <path d={d} className="india-map-route-guide" fill="none" />

              {/* Animated drawing line */}
              <motion.path
                d={d}
                className="india-map-route-line"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 0.9, delay, ease: EASE_LUXURY }}
              />

              {/* Destination node */}
              <motion.circle
                cx={route.x}
                cy={route.y}
                r="4"
                className="india-map-dest-node"
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.35, delay: delay + 0.65, ease: EASE_LUXURY }}
              />

              {/* Subtle destination pulse ring */}
              <motion.circle
                cx={route.x}
                cy={route.y}
                r="4"
                className="india-map-dest-pulse"
                fill="none"
                initial={{ scale: 1, opacity: 0 }}
                animate={
                  inView
                    ? { scale: [1, 2.4, 2.4], opacity: [0.6, 0, 0] }
                    : { scale: 1, opacity: 0 }
                }
                transition={{
                  duration: 2.6,
                  delay: delay + 0.9,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />

              {/* Region label */}
              <motion.text
                x={route.x + route.labelDx}
                y={route.y + route.labelDy}
                textAnchor={route.anchor}
                className="india-map-label"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.45, delay: delay + 0.7 }}
              >
                {route.label}
              </motion.text>
            </g>
          );
        })}

        {/* India central hub pulsing beacon */}
        <motion.circle
          cx={INDIA_HUB.x}
          cy={INDIA_HUB.y}
          r="6"
          className="india-map-hub-pulse"
          fill="none"
          animate={
            inView
              ? { scale: [1, 2.8, 2.8], opacity: [0.7, 0, 0] }
              : { scale: 1, opacity: 0 }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        />
        <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="5.5" className="india-map-hub-dot" />

        <text
          x={INDIA_HUB.x}
          y={INDIA_HUB.y - 13}
          textAnchor="middle"
          className="india-map-hub-label"
        >
          INDIA
        </text>
      </svg>

      <div className="india-map-caption">
        <span>Pan-India Sourcing Network</span>
        <span>7+ Regional &amp; Global Corridors</span>
      </div>
    </div>
  );
}
