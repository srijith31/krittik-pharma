import React, { useMemo, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import countries110m from 'world-atlas/countries-110m.json';
import { EASE_LUXURY } from './MotionPrimitives';

const WIDTH = 800;
const HEIGHT = 560;

const HYDERABAD_COORDS = [78.4867, 17.385];

const DESTINATIONS = [
  { id: 'europe', coords: [2.35, 48.85], arcLift: 68, delay: 0.2 },
  { id: 'north-america', coords: [-77.04, 38.9], arcLift: 115, delay: 0.34 },
  { id: 'south-america', coords: [-46.63, -23.55], arcLift: 60, delay: 0.48 },
  { id: 'africa', coords: [28.04, -26.2], arcLift: 36, delay: 0.62 },
  { id: 'east-asia', coords: [139.69, 35.69], arcLift: 58, delay: 0.76 },
  { id: 'australia', coords: [151.21, -33.87], arcLift: 46, delay: 0.9 },
];

const COUNTRY_TONES = [
  'world-tone-sand',
  'world-tone-sage',
  'world-tone-taupe',
  'world-tone-ochre',
  'world-tone-teal',
];

export default function IndiaSupplyMap() {
  const mapRef = useRef(null);
  const inView = useInView(mapRef, { once: true, amount: 0.2 });

  const { countries, hydPoint, routes } = useMemo(() => {
    const allFeatures = feature(countries110m, countries110m.objects.countries).features.filter(
      (f) => f.id !== '010' // Exclude Antarctica for clean framing
    );

    const projection = geoNaturalEarth1().fitExtent(
      [
        [18, 28],
        [WIDTH - 18, HEIGHT - 28],
      ],
      { type: 'FeatureCollection', features: allFeatures }
    );

    const pathGen = geoPath(projection);

    const countryPaths = allFeatures.map((feat, i) => ({
      id: feat.id || i,
      isIndia: feat.id === '356',
      d: pathGen(feat) || '',
      toneClass: COUNTRY_TONES[Number(feat.id || i) % COUNTRY_TONES.length],
    }));

    const hyd = projection(HYDERABAD_COORDS) || [540, 250];

    const computedRoutes = DESTINATIONS.map((dest) => {
      const end = projection(dest.coords) || [400, 250];
      const midX = (hyd[0] + end[0]) / 2;
      const midY = (hyd[1] + end[1]) / 2 - dest.arcLift;
      return {
        ...dest,
        endX: end[0],
        endY: end[1],
        d: `M ${hyd[0].toFixed(1)} ${hyd[1].toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`,
      };
    });

    return {
      countries: countryPaths,
      hydPoint: { x: hyd[0], y: hyd[1] },
      routes: computedRoutes,
    };
  }, []);

  return (
    <div
      ref={mapRef}
      className="india-map-card world-map-card"
      aria-label="Accurate world map with animated pharmaceutical supply lines radiating from Hyderabad, India"
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="india-map-svg" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="hydWorldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="indiaHighlightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e08b3c" />
            <stop offset="55%" stopColor="#d8b467" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>

        {/* Subtle latitude & longitude grid */}
        <g className="india-map-grid">
          <line x1="0" y1="112" x2={WIDTH} y2="112" />
          <line x1="0" y1="224" x2={WIDTH} y2="224" />
          <line x1="0" y1="336" x2={WIDTH} y2="336" />
          <line x1="0" y1="448" x2={WIDTH} y2="448" />
          <line x1="160" y1="0" x2="160" y2={HEIGHT} />
          <line x1="320" y1="0" x2="320" y2={HEIGHT} />
          <line x1="480" y1="0" x2="480" y2={HEIGHT} />
          <line x1="640" y1="0" x2="640" y2={HEIGHT} />
        </g>

        {/* Real Natural Earth Country Paths */}
        <g>
          {countries.map((country) =>
            country.isIndia ? (
              <motion.path
                key={country.id}
                d={country.d}
                fill="url(#indiaHighlightGrad)"
                className="world-india-highlight"
                initial={{ opacity: 0.5 }}
                animate={inView ? { opacity: 1 } : { opacity: 0.5 }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
              />
            ) : (
              <path
                key={country.id}
                d={country.d}
                className={`world-country ${country.toneClass}`}
              />
            )
          )}
        </g>

        {/* Ambient glow at Hyderabad */}
        <circle cx={hydPoint.x} cy={hydPoint.y} r="32" fill="url(#hydWorldGlow)" />

        {/* Animated Global Supply Lines from Hyderabad */}
        {routes.map((route) => (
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
              strokeDasharray="10 22"
              initial={{ strokeDashoffset: 0, opacity: 0 }}
              animate={
                inView
                  ? { strokeDashoffset: -128, opacity: [0, 0.95, 0.95] }
                  : { strokeDashoffset: 0, opacity: 0 }
              }
              transition={{
                strokeDashoffset: {
                  duration: 2.4,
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
              r="4"
              className="india-map-dest-node"
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, delay: route.delay + 0.7, ease: EASE_LUXURY }}
            />
          </g>
        ))}

        {/* Hyderabad Central Hub */}
        <motion.circle
          cx={hydPoint.x}
          cy={hydPoint.y}
          r="5.5"
          className="india-map-hub-pulse"
          fill="none"
          animate={
            inView ? { scale: [1, 2.8, 2.8], opacity: [0.85, 0, 0] } : { scale: 1, opacity: 0 }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
        <circle cx={hydPoint.x} cy={hydPoint.y} r="5" className="india-map-hub-dot" />

        <text
          x={hydPoint.x}
          y={hydPoint.y - 12}
          textAnchor="middle"
          className="india-map-hub-label"
        >
          HYDERABAD
        </text>
      </svg>
    </div>
  );
}
