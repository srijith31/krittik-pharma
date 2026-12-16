import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_LUXURY } from './MotionPrimitives';

// Exact lat/lon projected to viewBox 800x600 (lon: -165..175, lat: 75..-58)
const HYDERABAD = { x: 563, y: 269 };

const GLOBAL_ROUTES = [
  {
    id: 'europe',
    d: 'M 563 269 Q 485 165 393 157',
    endX: 393,
    endY: 157,
    delay: 0.2,
  },
  {
    id: 'north-america',
    d: 'M 563 269 Q 395 95 225 186',
    endX: 225,
    endY: 186,
    delay: 0.34,
  },
  {
    id: 'south-america',
    d: 'M 563 269 Q 410 390 286 413',
    endX: 286,
    endY: 413,
    delay: 0.48,
  },
  {
    id: 'africa',
    d: 'M 563 269 Q 510 365 451 423',
    endX: 451,
    endY: 423,
    delay: 0.62,
  },
  {
    id: 'east-asia',
    d: 'M 563 269 Q 635 205 698 204',
    endX: 698,
    endY: 204,
    delay: 0.76,
  },
  {
    id: 'australia',
    d: 'M 563 269 Q 665 345 723 450',
    endX: 723,
    endY: 450,
    delay: 0.9,
  },
];

export default function IndiaSupplyMap() {
  const mapRef = useRef(null);
  const inView = useInView(mapRef, { once: true, amount: 0.2 });

  return (
    <div
      ref={mapRef}
      className="india-map-card world-map-card"
      aria-label="World map with animated pharmaceutical supply lines radiating from Hyderabad, India"
    >
      <svg viewBox="0 0 800 600" className="india-map-svg" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="hydWorldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="indiaHighlightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d98a3c" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>

          <filter id="worldSoftShadow" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#3c3028" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Subtle cartographic latitude & longitude grid */}
        <g className="india-map-grid">
          <line x1="0" y1="120" x2="800" y2="120" />
          <line x1="0" y1="240" x2="800" y2="240" />
          <line x1="0" y1="330" x2="800" y2="330" />
          <line x1="0" y1="450" x2="800" y2="450" />
          <line x1="160" y1="0" x2="160" y2="600" />
          <line x1="320" y1="0" x2="320" y2="600" />
          <line x1="480" y1="0" x2="480" y2="600" />
          <line x1="640" y1="0" x2="640" y2="600" />
        </g>

        {/* World Continents (lat/lon projected) */}
        <g filter="url(#worldSoftShadow)">
          {/* North America */}
          <path
            className="world-continent world-continent-americas"
            d="M 35 110 L 82 95 L 138 82 L 195 78 L 242 96 L 268 124 L 248 148 L 258 170 L 236 196 L 210 218 L 204 240 L 188 232 L 176 254 L 198 282 L 218 296 L 206 306 L 178 290 L 154 268 L 132 238 L 122 204 L 106 164 L 74 146 L 42 132 Z"
          />
          {/* Greenland */}
          <path
            className="world-continent world-continent-americas"
            d="M 272 54 L 328 46 L 348 68 L 326 108 L 288 112 L 268 84 Z"
          />
          {/* South America */}
          <path
            className="world-continent world-continent-south"
            d="M 218 302 L 254 298 L 296 322 L 322 356 L 310 398 L 282 436 L 260 478 L 248 518 L 236 514 L 234 468 L 222 418 L 206 364 L 204 326 Z"
          />
          {/* Europe */}
          <path
            className="world-continent world-continent-europe"
            d="M 366 176 L 368 148 L 392 128 L 414 102 L 444 92 L 474 104 L 478 134 L 468 164 L 448 182 L 422 184 L 404 176 L 386 184 Z"
          />
          {/* UK & Ireland */}
          <path
            className="world-continent world-continent-europe"
            d="M 374 134 L 386 126 L 390 144 L 376 148 Z"
          />
          {/* Africa */}
          <path
            className="world-continent world-continent-africa"
            d="M 366 204 L 412 196 L 456 206 L 476 232 L 504 268 L 494 316 L 474 366 L 452 426 L 426 432 L 410 384 L 402 332 L 364 304 L 350 256 Z"
          />
          {/* Madagascar */}
          <path
            className="world-continent world-continent-africa"
            d="M 488 378 L 498 374 L 494 408 L 484 406 Z"
          />
          {/* Asia (Mainland + Middle East + SE Asia) */}
          <path
            className="world-continent world-continent-asia"
            d="M 476 104 L 542 84 L 632 76 L 728 90 L 768 112 L 732 146 L 696 178 L 682 214 L 656 242 L 638 274 L 620 264 L 604 282 L 592 252 L 542 254 L 522 274 L 498 258 L 476 232 L 472 194 L 478 152 Z"
          />
          {/* Japan */}
          <path
            className="world-continent world-continent-asia"
            d="M 702 186 L 716 178 L 712 208 L 694 218 Z"
          />
          {/* Indonesia / Maritime SE Asia */}
          <path
            className="world-continent world-continent-asia"
            d="M 608 322 L 656 326 L 672 342 L 624 344 Z"
          />
          {/* Australia & New Zealand */}
          <path
            className="world-continent world-continent-oceania"
            d="M 642 408 L 692 386 L 732 404 L 742 444 L 714 472 L 664 468 L 636 444 Z"
          />
          <path
            className="world-continent world-continent-oceania"
            d="M 758 466 L 772 454 L 768 486 L 754 488 Z"
          />

          {/* Highlighted India */}
          <motion.path
            d="M 542 224 L 562 216 L 578 232 L 594 238 L 584 260 L 570 288 L 558 308 L 548 286 L 538 262 L 530 244 Z"
            fill="url(#indiaHighlightGrad)"
            className="world-india-highlight"
            initial={{ opacity: 0.4, scale: 0.94 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.94 }}
            transition={{ duration: 0.75, ease: EASE_LUXURY }}
            style={{ transformOrigin: '562px 262px' }}
          />
        </g>

        {/* Ambient glow at Hyderabad */}
        <circle cx={HYDERABAD.x} cy={HYDERABAD.y} r="38" fill="url(#hydWorldGlow)" />

        {/* Animated Global Routes from Hyderabad */}
        {GLOBAL_ROUTES.map((route) => (
          <g key={route.id}>
            <path d={route.d} className="india-map-route-guide" fill="none" />

            <motion.path
              d={route.d}
              className="india-map-route-line"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.95, delay: route.delay, ease: EASE_LUXURY }}
            />

            <motion.path
              d={route.d}
              className="india-map-route-flow"
              fill="none"
              strokeDasharray="12 24"
              initial={{ strokeDashoffset: 0, opacity: 0 }}
              animate={
                inView
                  ? { strokeDashoffset: -144, opacity: [0, 0.95, 0.95] }
                  : { strokeDashoffset: 0, opacity: 0 }
              }
              transition={{
                strokeDashoffset: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: route.delay + 0.5,
                },
                opacity: { duration: 0.45, delay: route.delay + 0.5 },
              }}
            />

            <motion.circle
              cx={route.endX}
              cy={route.endY}
              r="4.5"
              className="india-map-dest-node"
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, delay: route.delay + 0.72, ease: EASE_LUXURY }}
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
            inView ? { scale: [1, 2.9, 2.9], opacity: [0.85, 0, 0] } : { scale: 1, opacity: 0 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
        <circle cx={HYDERABAD.x} cy={HYDERABAD.y} r="5.5" className="india-map-hub-dot" />

        <text
          x={HYDERABAD.x}
          y={HYDERABAD.y - 14}
          textAnchor="middle"
          className="india-map-hub-label"
        >
          HYDERABAD
        </text>
      </svg>
    </div>
  );
}
