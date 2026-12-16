import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_LUXURY } from './MotionPrimitives';

const HYDERABAD = { x: 268, y: 296 };

// Real lat/lon projected outline of India (68.1°E–97.4°E, 8.1°N–37.1°N)
const INDIA_PATH =
  'M 219 32 L 262 53 L 284 74 L 272 100 L 296 124 L 287 143 L 329 162 L 383 171 L 386 153 L 396 155 L 394 166 L 429 170 L 435 157 L 464 139 L 500 151 L 473 170 L 467 194 L 451 234 L 436 210 L 425 193 L 407 186 L 396 192 L 386 238 L 372 241 L 357 264 L 327 292 L 290 317 L 290 354 L 284 391 L 255 421 L 241 397 L 222 356 L 210 323 L 198 273 L 198 245 L 190 238 L 176 252 L 151 230 L 167 222 L 145 213 L 150 202 L 177 198 L 158 169 L 197 141 L 211 124 L 220 106 L 212 82 L 209 66 Z';

// 3 animated supply lines moving outward from Hyderabad
const OUTBOUND_LINES = [
  {
    id: 'west-corridor',
    d: 'M 268 296 Q 170 250 58 215',
    endX: 58,
    endY: 215,
    delay: 0.25,
  },
  {
    id: 'east-corridor',
    d: 'M 268 296 Q 410 252 575 212',
    endX: 575,
    endY: 212,
    delay: 0.45,
  },
  {
    id: 'south-corridor',
    d: 'M 268 296 Q 360 365 492 430',
    endX: 492,
    endY: 430,
    delay: 0.65,
  },
];

export default function IndiaSupplyMap() {
  const mapRef = useRef(null);
  const inView = useInView(mapRef, { once: true, amount: 0.2 });

  return (
    <div
      ref={mapRef}
      className="india-map-card"
      aria-label="Colorful map of India with animated supply lines radiating from Hyderabad"
    >
      <svg viewBox="0 0 640 480" className="india-map-svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="indiaColorfulGrad" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#e89a4c" />
            <stop offset="48%" stopColor="#e6c88a" />
            <stop offset="100%" stopColor="#14847a" />
          </linearGradient>

          <radialGradient id="hydGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </radialGradient>

          <filter id="indiaSoftShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#3c3028" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Subtle editorial grid */}
        <g className="india-map-grid">
          <line x1="0" y1="96" x2="640" y2="96" />
          <line x1="0" y1="192" x2="640" y2="192" />
          <line x1="0" y1="288" x2="640" y2="288" />
          <line x1="0" y1="384" x2="640" y2="384" />
          <line x1="128" y1="0" x2="128" y2="480" />
          <line x1="256" y1="0" x2="256" y2="480" />
          <line x1="384" y1="0" x2="384" y2="480" />
          <line x1="512" y1="0" x2="512" y2="480" />
        </g>

        {/* Colorful India Map */}
        <motion.path
          d={INDIA_PATH}
          fill="url(#indiaColorfulGrad)"
          filter="url(#indiaSoftShadow)"
          className="india-map-india-colorful"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: EASE_LUXURY }}
          style={{ transformOrigin: '310px 235px' }}
        />

        {/* Ambient glow at Hyderabad */}
        <circle cx={HYDERABAD.x} cy={HYDERABAD.y} r="36" fill="url(#hydGlow)" />

        {/* 3 Moving Supply Lines radiating out from Hyderabad */}
        {OUTBOUND_LINES.map((line) => (
          <g key={line.id}>
            {/* Base soft guide */}
            <path d={line.d} className="india-map-route-guide" fill="none" />

            {/* Progressive draw line */}
            <motion.path
              d={line.d}
              className="india-map-route-line"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.95, delay: line.delay, ease: EASE_LUXURY }}
            />

            {/* Continuous moving flow pulse along the line */}
            <motion.path
              d={line.d}
              className="india-map-route-flow"
              fill="none"
              strokeDasharray="14 26"
              initial={{ strokeDashoffset: 0, opacity: 0 }}
              animate={
                inView
                  ? { strokeDashoffset: -160, opacity: [0, 0.95, 0.95] }
                  : { strokeDashoffset: 0, opacity: 0 }
              }
              transition={{
                strokeDashoffset: {
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: line.delay + 0.5,
                },
                opacity: { duration: 0.5, delay: line.delay + 0.5 },
              }}
            />

            {/* Outbound arrowhead / endpoint dot */}
            <motion.circle
              cx={line.endX}
              cy={line.endY}
              r="4"
              className="india-map-dest-node"
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, delay: line.delay + 0.75, ease: EASE_LUXURY }}
            />
          </g>
        ))}

        {/* Hyderabad Central Hub */}
        <motion.circle
          cx={HYDERABAD.x}
          cy={HYDERABAD.y}
          r="6"
          className="india-map-hub-pulse"
          fill="none"
          animate={
            inView ? { scale: [1, 2.8, 2.8], opacity: [0.8, 0, 0] } : { scale: 1, opacity: 0 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
        <circle cx={HYDERABAD.x} cy={HYDERABAD.y} r="5.5" className="india-map-hub-dot" />

        <text
          x={HYDERABAD.x}
          y={HYDERABAD.y - 12}
          textAnchor="middle"
          className="india-map-hub-label"
        >
          HYDERABAD
        </text>
      </svg>

      <div className="india-map-caption">
        <span>Hyderabad Hub</span>
        <span>Pan-India &amp; Global Reach</span>
      </div>
    </div>
  );
}
