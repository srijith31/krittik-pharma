import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { geoEquirectangular } from 'd3-geo';
import { feature } from 'topojson-client';
import countries110m from 'world-atlas/countries-110m.json';
import worldMapDots from '../data/worldMapDots.json';
import { EASE_LUXURY, FadeUp } from './MotionPrimitives';

const VISION_CHIPS = [
  { id: 'quality', label: 'High quality', delay: 2.35 },
  { id: 'affordable', label: 'Affordable', delay: 3.15 },
  { id: 'reach', label: 'Domestic & international', delay: 3.95 },
];

const MISSION_VALUES = [
  {
    id: 'trust',
    label: 'Trust',
    x: 84,
    y: 48,
    labelDy: 24,
    summary: 'Consistent sourcing and reliable commitments that partners can count on.',
    delay: 0.15,
  },
  {
    id: 'transparency',
    label: 'Transparency',
    x: 276,
    y: 48,
    labelDy: 24,
    summary: 'Clear documentation, open communication, and full visibility at every stage.',
    delay: 0.35,
  },
  {
    id: 'ethics',
    label: 'Ethics',
    x: 84,
    y: 192,
    labelDy: -20,
    summary: 'Principled business conduct and fair, long-term stakeholder relationships.',
    delay: 0.55,
  },
  {
    id: 'compliance',
    label: 'Compliance',
    x: 276,
    y: 192,
    labelDy: -20,
    summary: 'Strict adherence to GMP, US-FDA, WHO, and international regulatory standards.',
    delay: 0.75,
  },
];

const HUB = { x: 180, y: 120 };

const MARKETS = [
  { name: 'UAE', lon: 55.27, lat: 25.2, lift: 18 },
  { name: 'Nigeria', lon: 3.38, lat: 6.52, lift: 24 },
  { name: 'UK', lon: -0.13, lat: 51.51, lift: 38 },
  { name: 'USA', lon: -74.0, lat: 40.71, lift: 56 },
  { name: 'Brazil', lon: -46.63, lat: -23.55, lift: 30 },
  { name: 'Vietnam', lon: 106.63, lat: 10.82, lift: 18 },
];

// Deterministic pharmaceutical pellets/granules packed inside the capsule
const CAPSULE_GRANULES = (() => {
  const rows = [
    { y: 198, cols: [122, 134, 146, 158] },
    { y: 186, cols: [110, 122, 134, 146, 158, 170] },
    { y: 174, cols: [104, 116, 128, 140, 152, 164, 176] },
    { y: 162, cols: [104, 116, 128, 140, 152, 164, 176] },
    { y: 150, cols: [106, 118, 130, 142, 154, 166, 175] },
    { y: 138, cols: [104, 116, 128, 140, 152, 164, 176] },
    { y: 126, cols: [106, 118, 130, 142, 154, 166, 175] },
    { y: 114, cols: [104, 116, 128, 140, 152, 164, 176] },
    { y: 102, cols: [106, 118, 130, 142, 154, 166, 175] },
    { y: 90, cols: [104, 116, 128, 140, 152, 164, 176] },
    { y: 78, cols: [106, 118, 130, 142, 154, 166, 175] },
    { y: 66, cols: [110, 122, 134, 146, 158, 170] },
    { y: 55, cols: [118, 130, 142, 154, 164] },
  ];
  const fills = ['url(#granuleGold)', 'url(#granuleIvory)', 'url(#granuleGoldLight)', 'url(#granuleTeal)'];
  const list = [];
  let idx = 0;
  rows.forEach((row, rIdx) => {
    row.cols.forEach((cx, cIdx) => {
      const jitterX = ((idx * 7) % 5) - 2;
      const jitterY = ((idx * 3) % 5) - 2;
      const r = 4.6 + ((idx * 5) % 3) * 0.45;
      const fill = fills[(idx + rIdx + cIdx) % fills.length];
      // Bottom rows settle first (1.65s), top rows cascade slightly later (up to 4.1s)
      const settleDelay = 1.65 + (rows.length - 1 - rIdx) * 0.16 + ((cIdx % 3) * 0.04);
      list.push({
        id: `g-${idx}`,
        cx: cx + jitterX,
        cy: row.y + jitterY,
        r,
        fill,
        delay: Number(settleDelay.toFixed(2)),
        drift: ((idx % 2 === 0 ? 1 : -1) * (1.2 + (idx % 3) * 0.5)),
      });
      idx += 1;
    });
  });
  return list;
})();

export default function VisionMissionSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const [activeValueId, setActiveValueId] = useState('trust');
  const [activeMarket, setActiveMarket] = useState(null);
  const [missionTab, setMissionTab] = useState('values');
  const [replayKey, setReplayKey] = useState(0);
  const [sloshDeg, setSloshDeg] = useState(0);
  const [litChips, setLitChips] = useState(0);

  // Trigger Vision & Mission sequence once when scrolled into view
  useEffect(() => {
    if (reducedMotion) {
      setHasEntered(true);
      setLitChips(3);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Light up 3 chips sequentially during the 5s fill sequence
  useEffect(() => {
    if (!hasEntered || reducedMotion) return;
    setLitChips(0);
    const timers = VISION_CHIPS.map((chip, idx) =>
      setTimeout(() => setLitChips(idx + 1), chip.delay * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, [hasEntered, replayKey, reducedMotion]);

  // Scroll-speed liquid slosh (tilts briefly with scroll velocity, settles to 0)
  useEffect(() => {
    if (reducedMotion) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let settleTimer = null;

    const onScroll = () => {
      const now = performance.now();
      const dy = window.scrollY - lastY;
      const dt = Math.max(16, now - lastT);
      const velocity = dy / dt;
      const clamped = Math.max(-10, Math.min(10, velocity * 7));
      setSloshDeg(clamped);
      lastY = window.scrollY;
      lastT = now;

      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => setSloshDeg(0), 140);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(settleTimer);
    };
  }, [reducedMotion]);

  const activeValue =
    MISSION_VALUES.find((v) => v.id === activeValueId) || MISSION_VALUES[0];

  const mapData = useMemo(() => {
    const features = feature(countries110m, countries110m.objects.countries).features.filter(
      (f) => f.id !== '010'
    );
    const projection = geoEquirectangular().fitExtent(
      [
        [6, 8],
        [worldMapDots.width - 6, worldMapDots.height - 8],
      ],
      { type: 'FeatureCollection', features }
    );

    const hyd = projection([78.4867, 17.385]) || [280, 92];
    const routes = MARKETS.map((m, idx) => {
      const end = projection([m.lon, m.lat]) || [200, 100];
      const mx = (hyd[0] + end[0]) / 2;
      const my = (hyd[1] + end[1]) / 2 - m.lift;
      return {
        ...m,
        endX: end[0],
        endY: end[1],
        d: `M ${hyd[0].toFixed(1)} ${hyd[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`,
        delay: 0.15 + idx * 0.18,
      };
    });

    return { hyd: { x: hyd[0], y: hyd[1] }, routes };
  }, []);

  const handleReplay = () => {
    setHasEntered(false);
    setLitChips(0);
    setReplayKey((k) => k + 1);
    requestAnimationFrame(() => {
      setTimeout(() => setHasEntered(true), 40);
    });
  };

  const animateActive = hasEntered && !reducedMotion;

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

        <div key={replayKey} className="about-v2-vm-grid vm-equal-grid">
          {/* VISION CARD */}
          <article className="about-v2-card vm-card">
            <div className="vm-card-label-row">
              <span className="about-teal-eyebrow vm-label-inline">Our Vision</span>
            </div>
            <h3 className="about-v2-card-title vm-card-heading">
              Accessible Pharmaceutical Quality
            </h3>

            <div className="vm-capsule-stage">
              <div className="vm-capsule-visual-row">
                <div className="vm-capsule-col">
                  <motion.div
                    className="vm-capsule-float"
                    animate={
                      animateActive
                        ? { y: [0, -7, 0], rotate: [-1.2, 1.2, -1.2] }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  >
                <svg
                  viewBox="0 0 280 232"
                  className="vm-capsule-svg"
                  role="img"
                  aria-label="Realistic two-piece pharmaceutical capsule joining Domestic and International halves filled with pharmaceutical pellets"
                >
                  <defs>
                    <clipPath id="vmCapsuleClip">
                      <rect x="95" y="21" width="90" height="190" rx="45" />
                    </clipPath>
                    <filter id="vmCapsuleShadow" x="-20%" y="-15%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#2c221b" floodOpacity="0.18" />
                    </filter>
                    <filter id="vmSoftBlur" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2.8" />
                    </filter>
                    <linearGradient id="vmTealHalfGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#073431" stopOpacity="0.95" />
                      <stop offset="22%" stopColor="#168b80" stopOpacity="0.86" />
                      <stop offset="48%" stopColor="#0e6860" stopOpacity="0.82" />
                      <stop offset="82%" stopColor="#08403c" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#0e5a54" stopOpacity="0.88" />
                    </linearGradient>
                    <linearGradient id="vmGoldHalfGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a6681e" stopOpacity="0.34" />
                      <stop offset="24%" stopColor="#fffaf0" stopOpacity="0.22" />
                      <stop offset="52%" stopColor="#f3d59c" stopOpacity="0.14" />
                      <stop offset="85%" stopColor="#b07022" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#e8c27d" stopOpacity="0.26" />
                    </linearGradient>
                    <linearGradient id="vmCylinderShade" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1e1814" stopOpacity="0.24" />
                      <stop offset="18%" stopColor="#ffffff" stopOpacity="0.28" />
                      <stop offset="36%" stopColor="#ffffff" stopOpacity="0.06" />
                      <stop offset="76%" stopColor="#1e1814" stopOpacity="0.12" />
                      <stop offset="92%" stopColor="#1e1814" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
                    </linearGradient>
                    <linearGradient id="vmSeamShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#000000" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="vmGlareGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                      <stop offset="50%" stopColor="#ffffff" stopOpacity="0.48" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="granuleGold" cx="32%" cy="28%" r="68%">
                      <stop offset="0%" stopColor="#ffeab8" />
                      <stop offset="45%" stopColor="#d98f32" />
                      <stop offset="88%" stopColor="#945510" />
                      <stop offset="100%" stopColor="#6b3c09" />
                    </radialGradient>
                    <radialGradient id="granuleGoldLight" cx="32%" cy="28%" r="68%">
                      <stop offset="0%" stopColor="#fff8e3" />
                      <stop offset="50%" stopColor="#eab360" />
                      <stop offset="90%" stopColor="#ad6d1b" />
                      <stop offset="100%" stopColor="#7c4c0e" />
                    </radialGradient>
                    <radialGradient id="granuleIvory" cx="32%" cy="28%" r="68%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#f0e6d4" />
                      <stop offset="90%" stopColor="#bfb097" />
                      <stop offset="100%" stopColor="#94846b" />
                    </radialGradient>
                    <radialGradient id="granuleTeal" cx="32%" cy="28%" r="68%">
                      <stop offset="0%" stopColor="#b0f2ea" />
                      <stop offset="48%" stopColor="#168c82" />
                      <stop offset="88%" stopColor="#084742" />
                      <stop offset="100%" stopColor="#042b28" />
                    </radialGradient>
                  </defs>

                  <g transform="rotate(34 140 116)" filter="url(#vmCapsuleShadow)">
                    {/* 1. Bottom Clear/Amber Body (International) - slightly narrower for realistic capsule fit */}
                    <motion.g
                      initial={reducedMotion ? { y: 0 } : { y: 32 }}
                      animate={hasEntered ? { y: 0 } : { y: 32 }}
                      transition={{ duration: 1.35, ease: EASE_LUXURY }}
                    >
                      <path
                        d="M 95 108 L 185 108 L 185 166 A 45 45 0 0 1 95 166 Z"
                        fill="url(#vmGoldHalfGrad)"
                      />
                      <motion.text
                        x="140"
                        y="162"
                        textAnchor="middle"
                        className="vm-half-label vm-half-label-dark"
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 1 }}
                        animate={hasEntered ? { opacity: [1, 1, 0] } : { opacity: 1 }}
                        transition={{ duration: 1.9, times: [0, 0.72, 1] }}
                      >
                        International
                      </motion.text>
                    </motion.g>

                    {/* 2. Pharmaceutical Granules / Pellets cascading & settling inside capsule */}
                    <g clipPath="url(#vmCapsuleClip)">
                      <motion.g
                        animate={{ rotate: sloshDeg * 0.45 }}
                        transition={{ type: 'spring', stiffness: 130, damping: 14 }}
                        style={{ transformOrigin: '140px 128px' }}
                      >
                        {CAPSULE_GRANULES.map((g) => (
                          <motion.circle
                            key={g.id}
                            cx={g.cx}
                            cy={g.cy}
                            r={g.r}
                            fill={g.fill}
                            stroke="rgba(44, 34, 27, 0.14)"
                            strokeWidth="0.4"
                            initial={
                              reducedMotion
                                ? { y: 0, opacity: 1, scale: 1 }
                                : { y: -115, opacity: 0, scale: 0.7 }
                            }
                            animate={
                              hasEntered
                                ? {
                                    y: animateActive ? [0, g.drift, 0] : 0,
                                    opacity: 1,
                                    scale: 1,
                                  }
                                : { y: -115, opacity: 0, scale: 0.7 }
                            }
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : {
                                    y: {
                                      duration: 0.72,
                                      delay: g.delay,
                                      ease: EASE_LUXURY,
                                    },
                                    opacity: { duration: 0.35, delay: g.delay },
                                    scale: { duration: 0.4, delay: g.delay },
                                  }
                            }
                          />
                        ))}
                      </motion.g>
                    </g>

                    {/* 3. Top Translucent Teal Cap (Domestic) - slightly wider so it overlaps the body */}
                    <motion.g
                      initial={reducedMotion ? { y: 0 } : { y: -32 }}
                      animate={hasEntered ? { y: 0 } : { y: -32 }}
                      transition={{ duration: 1.35, ease: EASE_LUXURY }}
                    >
                      {/* Subtle shadow cast by cap rim onto body */}
                      <rect x="95" y="114" width="90" height="7" fill="url(#vmSeamShadow)" />
                      <path
                        d="M 91 114 L 91 66 A 49 49 0 0 1 189 66 L 189 114 Q 140 118 91 114 Z"
                        fill="url(#vmTealHalfGrad)"
                      />
                      {/* Cap rim edge highlight */}
                      <path
                        d="M 91 114 Q 140 118 189 114"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.38)"
                        strokeWidth="1.3"
                      />
                      <motion.text
                        x="140"
                        y="76"
                        textAnchor="middle"
                        className="vm-half-label"
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 1 }}
                        animate={hasEntered ? { opacity: [1, 1, 0] } : { opacity: 1 }}
                        transition={{ duration: 1.9, times: [0, 0.72, 1] }}
                      >
                        Domestic
                      </motion.text>
                    </motion.g>

                    {/* 4. 3D Cylindrical Shading, Specular Reflections & Sweeping Glare */}
                    <g clipPath="url(#vmCapsuleClip)">
                      <rect
                        x="91"
                        y="17"
                        width="98"
                        height="198"
                        rx="49"
                        fill="url(#vmCylinderShade)"
                        pointerEvents="none"
                      />
                      {animateActive && (
                        <motion.rect
                          x="40"
                          y="0"
                          width="48"
                          height="240"
                          fill="url(#vmGlareGrad)"
                          animate={{ x: [40, 220] }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            repeatDelay: 2.6,
                            ease: 'easeInOut',
                          }}
                        />
                      )}
                    </g>

                    {/* Soft blurred glossy gelatin highlight band */}
                    <path
                      d="M 106 40 C 103 65 103 160 106 184"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.58)"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      filter="url(#vmSoftBlur)"
                    />
                    {/* Crisp secondary specular highlight */}
                    <path
                      d="M 111 46 L 111 102"
                      stroke="rgba(255, 255, 255, 0.75)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 112 126 L 112 178"
                      stroke="rgba(255, 255, 255, 0.45)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    {/* Outer gelatin edge */}
                    <rect
                      x="95"
                      y="21"
                      width="90"
                      height="190"
                      rx="45"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.45)"
                      strokeWidth="1.2"
                    />

                    {/* Join ring + spark burst */}
                    {animateActive && (
                      <>
                        <motion.circle
                          cx="140"
                          cy="116"
                          r="22"
                          fill="none"
                          stroke="#f3c06b"
                          strokeWidth="2"
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: [0.4, 2.1], opacity: [0, 0.9, 0] }}
                          transition={{ duration: 0.65, delay: 1.32, ease: 'easeOut' }}
                          style={{ transformOrigin: '140px 116px' }}
                        />
                        <motion.g
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: [0.5, 1.35], opacity: [0, 1, 0] }}
                          transition={{ duration: 0.55, delay: 1.35, ease: 'easeOut' }}
                          style={{ transformOrigin: '140px 116px' }}
                        >
                          <line x1="72" y1="116" x2="86" y2="116" stroke="#f3c06b" strokeWidth="2.2" strokeLinecap="round" />
                          <line x1="194" y1="116" x2="208" y2="116" stroke="#f3c06b" strokeWidth="2.2" strokeLinecap="round" />
                          <line x1="78" y1="98" x2="90" y2="106" stroke="#f3c06b" strokeWidth="2" strokeLinecap="round" />
                          <line x1="202" y1="98" x2="190" y2="106" stroke="#f3c06b" strokeWidth="2" strokeLinecap="round" />
                          <line x1="78" y1="134" x2="90" y2="126" stroke="#f3c06b" strokeWidth="2" strokeLinecap="round" />
                          <line x1="202" y1="134" x2="190" y2="126" stroke="#f3c06b" strokeWidth="2" strokeLinecap="round" />
                        </motion.g>
                      </>
                    )}
                  </g>
                </svg>
              </motion.div>

              {/* Soft shadow that shrinks as the capsule rises */}
              <motion.div
                className="vm-capsule-shadow"
                animate={animateActive ? { scale: [1, 0.78, 1], opacity: [0.7, 0.42, 0.7] } : undefined}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              />
                </div>

                {/* Crystalline White API Powder Mound beside Capsule */}
                <motion.div
                  className="vm-api-powder-wrap"
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.75, delay: reducedMotion ? 0 : 1.4, ease: EASE_LUXURY }}
                >
                  <svg
                    viewBox="0 0 200 136"
                    className="vm-api-powder-svg"
                    role="img"
                    aria-label="Beige to light pink crystalline API powder sprinkled around a glass dish"
                  >
                    <defs>
                      <linearGradient id="apiPowderLit" x1="15%" y1="10%" x2="85%" y2="95%">
                        <stop offset="0%" stopColor="#fff8f4" />
                        <stop offset="45%" stopColor="#f4dfd7" />
                        <stop offset="100%" stopColor="#e4bfb6" />
                      </linearGradient>
                      <linearGradient id="apiPowderShade" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ebd0c7" />
                        <stop offset="100%" stopColor="#d4a79d" />
                      </linearGradient>
                      <radialGradient id="apiDustHalo" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#f2d6ce" stopOpacity="0.48" />
                        <stop offset="65%" stopColor="#e8c3b9" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#e8c3b9" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="apiDishRim" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0f766e" stopOpacity="0.35" />
                        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#0f766e" stopOpacity="0.35" />
                      </linearGradient>
                      <radialGradient id="apiDishShadow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#2c221b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#2c221b" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Soft spreaded powder dust halo on surface */}
                    <ellipse cx="98" cy="108" rx="88" ry="18" fill="url(#apiDustHalo)" />

                    {/* Soft surface shadow under glass dish */}
                    <ellipse cx="100" cy="106" rx="70" ry="11" fill="url(#apiDishShadow)" />

                    {/* Glass Petri Dish Back Rim */}
                    <ellipse
                      cx="100"
                      cy="90"
                      rx="64"
                      ry="15"
                      fill="rgba(255, 255, 255, 0.35)"
                      stroke="url(#apiDishRim)"
                      strokeWidth="1.4"
                    />

                    {/* Main API Powder Mound (Beige to Light Pink) */}
                    <path
                      d="M 40 91 Q 62 72 78 50 Q 92 28 100 26 Q 108 28 122 50 Q 138 72 160 91 Q 100 103 40 91 Z"
                      fill="url(#apiPowderLit)"
                    />
                    <path
                      d="M 100 26 Q 108 28 122 50 Q 138 72 160 91 Q 126 99 98 97 Q 105 66 100 26 Z"
                      fill="url(#apiPowderShade)"
                      opacity="0.76"
                    />

                    {/* Fine ridge & crystalline texture highlights on powder */}
                    <path
                      d="M 56 84 Q 78 62 98 32"
                      fill="none"
                      stroke="#fffaf7"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                    <path
                      d="M 76 86 Q 90 68 102 46"
                      fill="none"
                      stroke="#fffaf7"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      opacity="0.7"
                    />

                    {/* Glass Petri Dish Front Wall & Rim */}
                    <path
                      d="M 36 90 L 36 97 A 64 15 0 0 0 164 97 L 164 90 A 64 15 0 0 1 36 90 Z"
                      fill="rgba(255, 255, 255, 0.28)"
                      stroke="url(#apiDishRim)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M 38 92 A 62 14 0 0 0 162 92"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.72)"
                      strokeWidth="1.3"
                    />

                    {/* Sprinkled & spreaded beige-to-light-pink powder grains around dish */}
                    <circle cx="86" cy="54" r="1.2" fill="#fffaf7" />
                    <circle cx="94" cy="40" r="1.1" fill="#fffaf7" />
                    <circle cx="74" cy="70" r="1.1" fill="#f7e7e2" />
                    <circle cx="114" cy="64" r="1" fill="#fff5f1" opacity="0.9" />
                    <circle cx="128" cy="78" r="1.2" fill="#f3dad3" opacity="0.85" />

                    {/* Left spreaded sprinkle trail */}
                    <circle cx="28" cy="99" r="1.8" fill="#f2dad3" />
                    <circle cx="21" cy="103" r="1.4" fill="#e6bfb6" />
                    <circle cx="15" cy="97" r="1.1" fill="#f6e5df" />
                    <circle cx="10" cy="107" r="1.5" fill="#e8c4bc" />
                    <circle cx="26" cy="109" r="1.2" fill="#fff6f2" />
                    <circle cx="33" cy="105" r="1.7" fill="#ebd0c8" />
                    <circle cx="18" cy="112" r="1" fill="#dfB6ad" />
                    <circle cx="6" cy="102" r="0.9" fill="#f5e2dc" />
                    <circle cx="38" cy="113" r="1.3" fill="#e9c5bd" />

                    {/* Front spreaded sprinkle grains */}
                    <circle cx="52" cy="116" r="1.5" fill="#f2dad3" />
                    <circle cx="64" cy="119" r="1.1" fill="#e5beb5" />
                    <circle cx="78" cy="118" r="1.4" fill="#f7e8e2" />
                    <circle cx="92" cy="121" r="1.2" fill="#e8c4bc" />
                    <circle cx="106" cy="119" r="1.6" fill="#f4dfd8" />
                    <circle cx="122" cy="118" r="1.1" fill="#e3bab1" />
                    <circle cx="136" cy="116" r="1.4" fill="#f6e6e0" />
                    <circle cx="148" cy="113" r="1.2" fill="#e8c4bc" />

                    {/* Right spreaded sprinkle trail */}
                    <circle cx="168" cy="100" r="1.7" fill="#f3dcd5" />
                    <circle cx="174" cy="105" r="1.3" fill="#e5beb5" />
                    <circle cx="182" cy="99" r="1.1" fill="#f8eae5" />
                    <circle cx="178" cy="111" r="1.5" fill="#e8c5bd" />
                    <circle cx="188" cy="107" r="1.2" fill="#f2dad3" />
                    <circle cx="192" cy="102" r="0.9" fill="#e2b9b0" />
                    <circle cx="162" cy="109" r="1.6" fill="#edd3cb" />
                    <circle cx="170" cy="114" r="1" fill="#f7e8e3" />
                  </svg>
                  <span className="vm-api-powder-label">API Powder</span>
                </motion.div>
              </div>
            </div>

            <div className="vm-tags-row">
              {VISION_CHIPS.map((chip, idx) => {
                const isLit = reducedMotion || litChips > idx;
                return (
                  <span
                    key={chip.id}
                    className={`vm-pill-tag ${isLit ? 'is-lit' : ''}`}
                  >
                    {chip.label}
                  </span>
                );
              })}
            </div>

            <p className="about-v2-card-copy">
              To provide high-quality and affordable pharmaceutical products to our clients across
              domestic and international markets.
            </p>
          </article>

          {/* MISSION CARD */}
          <article className="about-v2-card vm-card">
            <div className="vm-card-label-row">
              <span className="about-teal-eyebrow vm-label-inline">Our Mission</span>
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
            </div>

            <h3 className="about-v2-card-title vm-card-heading">Enduring Global Partnerships</h3>

            <AnimatePresence mode="wait">
              {missionTab === 'values' ? (
                <motion.div
                  key="values-view"
                  className="vm-mission-stage"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_LUXURY }}
                >
                  <svg
                    viewBox="0 0 360 232"
                    className="vm-hub-svg"
                    role="img"
                    aria-label="Mission values hub connecting Partners with Trust, Transparency, Ethics, and Compliance"
                  >
                    <defs>
                      <radialGradient id="vmHubGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#d4892a" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#d4892a" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <circle cx={HUB.x} cy={HUB.y} r="54" fill="url(#vmHubGlow)" />

                    {MISSION_VALUES.map((val) => {
                      const isActive = val.id === activeValueId;
                      return (
                        <g key={val.id}>
                          {/* Spoke drawing in */}
                          <motion.line
                            x1={HUB.x}
                            y1={HUB.y}
                            x2={val.x}
                            y2={val.y}
                            className={`vm-hub-line ${isActive ? 'is-active' : ''}`}
                            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={hasEntered ? { pathLength: 1 } : { pathLength: 0 }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.65,
                              delay: reducedMotion ? 0 : val.delay,
                              ease: EASE_LUXURY,
                            }}
                          />

                          {/* Travelling gold pulse dot from node to hub */}
                          {animateActive && (
                            <motion.circle
                              r="3"
                              fill="#d4892a"
                              initial={{ cx: val.x, cy: val.y, opacity: 0 }}
                              animate={{
                                cx: [val.x, HUB.x],
                                cy: [val.y, HUB.y],
                                opacity: [0, 0.95, 0],
                              }}
                              transition={{
                                duration: 2.1,
                                repeat: Infinity,
                                repeatDelay: 0.9,
                                delay: val.delay + 0.6,
                                ease: 'easeInOut',
                              }}
                            />
                          )}

                          {/* Interactive Value Node */}
                          <g
                            role="button"
                            tabIndex={0}
                            aria-pressed={isActive}
                            aria-label={`${val.label}: ${val.summary}`}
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
                            <circle cx={val.x} cy={val.y} r="22" className="vm-val-hit" />
                            <circle
                              cx={val.x}
                              cy={val.y}
                              r={isActive ? 20 : 16}
                              className="vm-val-halo"
                            />
                            <circle
                              cx={val.x}
                              cy={val.y}
                              r={isActive ? 11 : 9}
                              className="vm-val-dot"
                            />
                            <text
                              x={val.x}
                              y={val.y + val.labelDy}
                              textAnchor="middle"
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
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_LUXURY }}
                >
                  <svg
                    viewBox={`0 0 ${worldMapDots.width} ${worldMapDots.height}`}
                    className="vm-mini-map-svg"
                    role="img"
                    aria-label="Dotted world map with pharmaceutical trade routes radiating from Hyderabad, India"
                  >
                    <defs>
                      <linearGradient id="vmDotSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#d4892a" stopOpacity="0" />
                        <stop offset="50%" stopColor="#d4892a" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#d4892a" stopOpacity="0" />
                      </linearGradient>
                      <clipPath id="vmMapBoundsClip">
                        <rect x="0" y="0" width={worldMapDots.width} height={worldMapDots.height} />
                      </clipPath>
                    </defs>

                    {/* Light land fill underneath */}
                    <g>
                      {worldMapDots.landPaths.map((d, idx) => (
                        <path key={idx} d={d} className="vm-map-land-fill" />
                      ))}
                    </g>

                    {/* Pre-generated static land dots */}
                    <g>
                      {worldMapDots.dots.map(([cx, cy], idx) => (
                        <circle key={idx} cx={cx} cy={cy} r="1.15" className="vm-map-dot" />
                      ))}
                    </g>

                    {/* Sweeping highlight band across dots */}
                    {animateActive && (
                      <g clipPath="url(#vmMapBoundsClip)">
                        <motion.rect
                          x="-90"
                          y="0"
                          width="90"
                          height={worldMapDots.height}
                          fill="url(#vmDotSweepGrad)"
                          animate={{ x: [-90, worldMapDots.width + 20] }}
                          transition={{
                            duration: 4.5,
                            repeat: Infinity,
                            repeatDelay: 1.5,
                            ease: 'easeInOut',
                          }}
                        />
                      </g>
                    )}

                    {/* Curved route lines, comets & pulsing destination rings */}
                    {mapData.routes.map((route) => {
                      const isSel = activeMarket?.name === route.name;
                      return (
                        <g key={route.name}>
                          <motion.path
                            d={route.d}
                            fill="none"
                            className={`vm-map-route ${isSel ? 'is-active' : ''}`}
                            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.85,
                              delay: reducedMotion ? 0 : route.delay,
                              ease: EASE_LUXURY,
                            }}
                          />
                          {!reducedMotion && (
                            <motion.path
                              d={route.d}
                              fill="none"
                              className="vm-map-route-flow"
                              strokeDasharray="6 18"
                              animate={{ strokeDashoffset: [-96, 0] }}
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: 'linear',
                                delay: route.delay,
                              }}
                            />
                          )}

                          {/* Pulsing ring at destination */}
                          {!reducedMotion && (
                            <motion.circle
                              cx={route.endX}
                              cy={route.endY}
                              r="4"
                              fill="none"
                              className="vm-map-dest-pulse"
                              animate={{ scale: [1, 2.3], opacity: [0.75, 0] }}
                              transition={{
                                duration: 2.1,
                                repeat: Infinity,
                                delay: route.delay,
                                ease: 'easeOut',
                              }}
                              style={{ transformOrigin: `${route.endX}px ${route.endY}px` }}
                            />
                          )}

                          {/* Interactive market node */}
                          <g
                            role="button"
                            tabIndex={0}
                            aria-label={`Market: ${route.name}`}
                            onMouseEnter={() => setActiveMarket(route)}
                            onFocus={() => setActiveMarket(route)}
                            onClick={() => setActiveMarket(route)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveMarket(route);
                              }
                            }}
                            style={{ cursor: 'pointer' }}
                          >
                            <circle cx={route.endX} cy={route.endY} r="11" fill="transparent" />
                            <circle
                              cx={route.endX}
                              cy={route.endY}
                              r={isSel ? 4.8 : 3.4}
                              className={`vm-map-dest ${isSel ? 'is-active' : ''}`}
                            />
                          </g>
                        </g>
                      );
                    })}

                    {/* Hyderabad Origin Hub */}
                    <circle cx={mapData.hyd.x} cy={mapData.hyd.y} r="4.5" className="vm-map-hyd" />
                  </svg>

                  <div className="vm-value-caption">
                    {activeMarket ? (
                      <>
                        <strong>{activeMarket.name}:</strong> Active pharmaceutical sourcing &amp;
                        export corridor from Hyderabad.
                      </>
                    ) : (
                      <>
                        <strong>Hyderabad Export Corridors:</strong> Hover or tap any market
                        ({MARKETS.map((m) => m.name).join(', ')}).
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="about-v2-card-copy">
              To establish long-term, mutually beneficial relationships grounded in trust,
              transparency, ethics, and regulatory compliance.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
