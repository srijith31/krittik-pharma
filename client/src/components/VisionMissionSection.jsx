import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import countries110m from 'world-atlas/countries-110m.json';
import { EASE_LUXURY, FadeUp } from './MotionPrimitives';

const VISION_TAGS = ['High quality', 'Affordable', 'Domestic & international'];

const MISSION_VALUES = [
  {
    id: 'trust',
    label: 'Trust',
    x: 92,
    y: 52,
    textAnchor: 'middle',
    labelDx: 0,
    labelDy: 24,
    summary: 'Consistent sourcing and reliable commitments that partners can count on.',
  },
  {
    id: 'transparency',
    label: 'Transparency',
    x: 268,
    y: 52,
    textAnchor: 'middle',
    labelDx: 0,
    labelDy: 24,
    summary: 'Clear documentation, open communication, and full visibility at every stage.',
  },
  {
    id: 'ethics',
    label: 'Ethics',
    x: 92,
    y: 204,
    textAnchor: 'middle',
    labelDx: 0,
    labelDy: -18,
    summary: 'Principled business conduct and fair, long-term stakeholder relationships.',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    x: 268,
    y: 204,
    textAnchor: 'middle',
    labelDx: 0,
    labelDy: -18,
    summary: 'Strict adherence to GMP, US-FDA, WHO, and international regulatory standards.',
  },
];

const HUB = { x: 180, y: 128 };

const EXPORT_DESTINATIONS = [
  { id: 'uae', label: 'UAE', coords: [55.27, 25.2], lift: 22 },
  { id: 'nigeria', label: 'Nigeria', coords: [3.38, 6.52], lift: 26 },
  { id: 'uk', label: 'UK', coords: [-0.13, 51.51], lift: 44 },
  { id: 'usa', label: 'USA', coords: [-74.0, 40.71], lift: 68 },
  { id: 'brazil', label: 'Brazil', coords: [-46.63, -23.55], lift: 34 },
  { id: 'vietnam', label: 'Vietnam', coords: [106.63, 10.82], lift: 22 },
];

function TiltCard({ className, children, reducedMotion }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  return (
    <motion.article
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      style={{ transformStyle: 'preserve-3d', transformPerspective: 950 }}
    >
      {children}
    </motion.article>
  );
}

export default function VisionMissionSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [activeValueId, setActiveValueId] = useState('trust');
  const [missionTab, setMissionTab] = useState('values');
  const [replayKey, setReplayKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'center 42%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  });

  // Two halves start slightly apart and join cleanly on scroll
  const leftHalfShift = useTransform(smoothProgress, [0, 0.55], [-26, 0]);
  const rightHalfShift = useTransform(smoothProgress, [0, 0.55], [26, 0]);
  const sparkOpacity = useTransform(smoothProgress, [0.46, 0.58, 0.74], [0, 1, 0]);
  const sparkScale = useTransform(smoothProgress, [0.46, 0.62], [0.5, 1.35]);
  // Liquid rises inside the capsule as user scrolls
  const liquidY = useTransform(smoothProgress, [0.15, 0.95], [156, 26]);

  const activeValue =
    MISSION_VALUES.find((v) => v.id === activeValueId) || MISSION_VALUES[0];

  const miniMap = useMemo(() => {
    const w = 360;
    const h = 220;
    const allFeatures = feature(countries110m, countries110m.objects.countries).features.filter(
      (f) => f.id !== '010'
    );
    const projection = geoNaturalEarth1().fitExtent(
      [
        [8, 12],
        [w - 8, h - 12],
      ],
      { type: 'FeatureCollection', features: allFeatures }
    );
    const pathGen = geoPath(projection);
    const hyd = projection([78.4867, 17.385]) || [245, 105];

    const routes = EXPORT_DESTINATIONS.map((dest) => {
      const end = projection(dest.coords) || [180, 100];
      const mx = (hyd[0] + end[0]) / 2;
      const my = (hyd[1] + end[1]) / 2 - dest.lift;
      return {
        ...dest,
        endX: end[0],
        endY: end[1],
        d: `M ${hyd[0].toFixed(1)} ${hyd[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`,
      };
    });

    return {
      w,
      h,
      countries: allFeatures.map((f, idx) => ({
        id: f.id || idx,
        isIndia: f.id === '356',
        d: pathGen(f) || '',
      })),
      hyd: { x: hyd[0], y: hyd[1] },
      routes,
    };
  }, []);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="about-v2-section about-v2-section-alt vm-section"
      aria-label="Vision and Mission"
    >
      <div className="container">
        <div className="vm-header-row">
          <FadeUp>
            <span className="about-teal-eyebrow">Purpose &amp; Values</span>
            <h2 className="display-heading about-v2-section-title">Vision &amp; Mission</h2>
          </FadeUp>

          <button
            type="button"
            className="vm-replay-btn"
            onClick={handleReplay}
            aria-label="Replay Vision and Mission animations"
          >
            <span aria-hidden="true">↻</span>
            <span>Replay</span>
          </button>
        </div>

        <div key={replayKey} className="about-v2-vm-grid">
          {/* LEFT CARD: OUR VISION (GLASS LIQUID CAPSULE) */}
          <TiltCard className="about-v2-card vm-card" reducedMotion={reducedMotion}>
            <span className="about-teal-eyebrow">Our Vision</span>
            <h3 className="about-v2-card-title">Accessible Pharmaceutical Quality</h3>

            <div className="vm-capsule-stage" aria-hidden="true">
              <motion.div
                className="vm-capsule-float"
                animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 280 240" className="vm-capsule-svg">
                  <defs>
                    <clipPath id="visionCapsuleClip">
                      <rect x="92" y="22" width="96" height="196" rx="48" />
                    </clipPath>
                    <linearGradient id="capsuleLiquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e5a952" />
                      <stop offset="55%" stopColor="#d4892a" />
                      <stop offset="100%" stopColor="#b56c18" />
                    </linearGradient>
                    <linearGradient id="capsuleGlassRim" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0f766e" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#0f766e" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>

                  <g transform="rotate(36 140 120)">
                    {/* Top half (Domestic) */}
                    <motion.g style={reducedMotion ? undefined : { y: leftHalfShift }}>
                      <rect
                        x="92"
                        y="22"
                        width="96"
                        height="98"
                        rx="48"
                        className="vm-capsule-shell"
                      />
                    </motion.g>

                    {/* Bottom half (International) */}
                    <motion.g style={reducedMotion ? undefined : { y: rightHalfShift }}>
                      <rect
                        x="92"
                        y="120"
                        width="96"
                        height="98"
                        rx="48"
                        className="vm-capsule-shell"
                      />
                    </motion.g>

                    {/* Scroll-driven liquid fill inside capsule */}
                    <g clipPath="url(#visionCapsuleClip)">
                      <motion.g style={{ y: reducedMotion ? 36 : liquidY }}>
                        <path
                          d="M 70 8 Q 105 -4 140 8 T 210 8 L 210 220 L 70 220 Z"
                          fill="url(#capsuleLiquidGrad)"
                        />
                        {!reducedMotion && (
                          <motion.path
                            d="M 70 8 Q 105 18 140 8 T 210 8 L 210 220 L 70 220 Z"
                            fill="rgba(255, 232, 188, 0.28)"
                            animate={{ x: [-18, 18, -18] }}
                            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        )}
                        {/* Rising micro-bubbles */}
                        <circle cx="122" cy="52" r="3" fill="rgba(255,255,255,0.55)" />
                        <circle cx="154" cy="78" r="2.2" fill="rgba(255,255,255,0.48)" />
                        <circle cx="136" cy="108" r="3.4" fill="rgba(255,255,255,0.42)" />
                        <circle cx="160" cy="134" r="2" fill="rgba(255,255,255,0.5)" />
                      </motion.g>
                    </g>

                    {/* Glass outline & seam */}
                    <rect
                      x="92"
                      y="22"
                      width="96"
                      height="196"
                      rx="48"
                      fill="none"
                      stroke="url(#capsuleGlassRim)"
                      strokeWidth="2.4"
                    />
                    <line
                      x1="93"
                      y1="120"
                      x2="187"
                      y2="120"
                      stroke="rgba(15, 118, 110, 0.42)"
                      strokeWidth="1.4"
                    />

                    {/* Specular glass shine */}
                    <path
                      d="M 110 50 L 110 105"
                      stroke="rgba(255,255,255,0.62)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 110 135 L 110 182"
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Spark burst when halves join */}
                    {!reducedMotion && (
                      <motion.g
                        style={{
                          opacity: sparkOpacity,
                          scale: sparkScale,
                          transformOrigin: '140px 120px',
                        }}
                      >
                        <line x1="74" y1="120" x2="86" y2="120" stroke="#d4892a" strokeWidth="2" strokeLinecap="round" />
                        <line x1="194" y1="120" x2="206" y2="120" stroke="#d4892a" strokeWidth="2" strokeLinecap="round" />
                        <line x1="80" y1="104" x2="90" y2="111" stroke="#d4892a" strokeWidth="1.8" strokeLinecap="round" />
                        <line x1="200" y1="104" x2="190" y2="111" stroke="#d4892a" strokeWidth="1.8" strokeLinecap="round" />
                      </motion.g>
                    )}
                  </g>
                </svg>
              </motion.div>
              <div className="vm-capsule-shadow" />
            </div>

            <div className="vm-tags-row">
              {VISION_TAGS.map((tag) => (
                <span key={tag} className="vm-pill-tag">
                  {tag}
                </span>
              ))}
            </div>

            <p className="about-v2-card-copy">
              To provide high-quality and affordable pharmaceutical products to our clients across
              domestic and international markets.
            </p>
          </TiltCard>

          {/* RIGHT CARD: OUR MISSION (VALUES HUB + MARKETS MAP) */}
          <TiltCard className="about-v2-card vm-card" reducedMotion={reducedMotion}>
            <span className="about-teal-eyebrow">Our Mission</span>
            <h3 className="about-v2-card-title">Enduring Global Partnerships</h3>

            <div className="vm-mission-tabs" role="tablist" aria-label="Mission views">
              <button
                type="button"
                role="tab"
                aria-selected={missionTab === 'values'}
                className={`vm-tab-btn ${missionTab === 'values' ? 'is-active' : ''}`}
                onClick={() => setMissionTab('values')}
              >
                Values
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={missionTab === 'markets'}
                className={`vm-tab-btn ${missionTab === 'markets' ? 'is-active' : ''}`}
                onClick={() => setMissionTab('markets')}
              >
                Markets
              </button>
            </div>

            <AnimatePresence mode="wait">
              {missionTab === 'values' ? (
                <motion.div
                  key="values-view"
                  className="vm-mission-stage"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_LUXURY }}
                >
                  <svg viewBox="0 0 360 245" className="vm-hub-svg" role="img" aria-label="Mission values hub">
                    {MISSION_VALUES.map((val) => {
                      const isActive = val.id === activeValueId;
                      return (
                        <g key={val.id}>
                          <line
                            x1={HUB.x}
                            y1={HUB.y}
                            x2={val.x}
                            y2={val.y}
                            className={`vm-hub-line ${isActive ? 'is-active' : ''}`}
                          />
                          <g
                            role="button"
                            tabIndex={0}
                            aria-label={val.label}
                            className={`vm-val-node ${isActive ? 'is-active' : ''}`}
                            onMouseEnter={() => setActiveValueId(val.id)}
                            onFocus={() => setActiveValueId(val.id)}
                            onClick={() => setActiveValueId(val.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveValueId(val.id);
                              }
                            }}
                            style={{ cursor: 'pointer' }}
                          >
                            <circle cx={val.x} cy={val.y} r="16" className="vm-val-halo" />
                            <circle cx={val.x} cy={val.y} r="8" className="vm-val-dot" />
                            <text
                              x={val.x + val.labelDx}
                              y={val.y + val.labelDy}
                              textAnchor={val.textAnchor}
                              className="vm-val-label"
                            >
                              {val.label}
                            </text>
                          </g>
                        </g>
                      );
                    })}

                    <circle cx={HUB.x} cy={HUB.y} r="32" className="vm-hub-center" />
                    <text x={HUB.x} y={HUB.y + 4} textAnchor="middle" className="vm-hub-label">
                      Partners
                    </text>
                  </svg>

                  <div className="vm-value-caption">
                    <strong>{activeValue.label}:</strong> {activeValue.summary}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="markets-view"
                  className="vm-mission-stage"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_LUXURY }}
                >
                  <svg
                    viewBox={`0 0 ${miniMap.w} ${miniMap.h}`}
                    className="vm-mini-map-svg"
                    role="img"
                    aria-label="Global export routes from Hyderabad"
                  >
                    {miniMap.countries.map((c) => (
                      <path
                        key={c.id}
                        d={c.d}
                        className={c.isIndia ? 'vm-map-india' : 'vm-map-country'}
                      />
                    ))}

                    {miniMap.routes.map((route, idx) => (
                      <g key={route.id}>
                        <path d={route.d} className="vm-map-route" fill="none" />
                        {!reducedMotion && (
                          <motion.path
                            d={route.d}
                            className="vm-map-route-flow"
                            fill="none"
                            strokeDasharray="6 14"
                            animate={{ strokeDashoffset: [-80, 0] }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: idx * 0.2,
                            }}
                          />
                        )}
                        <circle cx={route.endX} cy={route.endY} r="3" className="vm-map-dest" />
                      </g>
                    ))}

                    <circle cx={miniMap.hyd.x} cy={miniMap.hyd.y} r="4.5" className="vm-map-hyd" />
                  </svg>

                  <div className="vm-value-caption">
                    <strong>Hyderabad Export Corridors:</strong> Serving partners across UAE,
                    Europe, Africa, the Americas, and Asia.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="about-v2-card-copy">
              To establish long-term, mutually beneficial relationships grounded in trust,
              transparency, ethics, and regulatory compliance.
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
