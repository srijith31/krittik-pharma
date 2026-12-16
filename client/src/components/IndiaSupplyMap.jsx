import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_LUXURY } from './MotionPrimitives';

const HYDERABAD = { x: 272, y: 317 };

// 3 animated supply lines moving outward from Hyderabad
const OUTBOUND_LINES = [
  {
    id: 'west-corridor',
    d: 'M 272 317 Q 168 272 54 236',
    endX: 54,
    endY: 236,
    delay: 0.25,
  },
  {
    id: 'east-corridor',
    d: 'M 272 317 Q 425 272 586 226',
    endX: 586,
    endY: 226,
    delay: 0.45,
  },
  {
    id: 'south-corridor',
    d: 'M 272 317 Q 372 385 504 442',
    endX: 504,
    endY: 442,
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
      <img
        src="/images/india-map.jpg"
        alt="Map of India"
        className="india-map-bg-img"
        loading="lazy"
      />

      <svg viewBox="0 0 640 480" className="india-map-svg-overlay" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="hydGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient glow at Hyderabad */}
        <circle cx={HYDERABAD.x} cy={HYDERABAD.y} r="32" fill="url(#hydGlow)" />

        {/* 3 Moving Supply Lines radiating out from Hyderabad */}
        {OUTBOUND_LINES.map((line) => (
          <g key={line.id}>
            <path d={line.d} className="india-map-route-guide" fill="none" />

            <motion.path
              d={line.d}
              className="india-map-route-line"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.95, delay: line.delay, ease: EASE_LUXURY }}
            />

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
            inView ? { scale: [1, 2.8, 2.8], opacity: [0.85, 0, 0] } : { scale: 1, opacity: 0 }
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
    </div>
  );
}
