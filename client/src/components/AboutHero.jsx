import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { geoNaturalEarth1, geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
import countries110m from 'world-atlas/countries-110m.json';
import styles from './AboutHero.module.css';

const DEFAULT_STATS = [
  { value: 6, label: 'Regions served from our Hyderabad hub' },
  { value: 4, label: 'Product categories: APIs, intermediates, specialty chemicals, pellets' },
  { value: 1, label: 'Trusted sourcing partner for India’s premier manufacturers' },
];

const HYDERABAD_LONLAT = [78.4867, 17.385];

const ROUTE_TARGETS = [
  { name: 'New York', coords: [-74.006, 40.7128], lift: 0.22 },
  { name: 'Rotterdam', coords: [4.4777, 51.9244], lift: 0.14 },
  { name: 'Tokyo', coords: [139.6917, 35.6895], lift: 0.12 },
  { name: 'Santos', coords: [-46.3336, -23.9608], lift: 0.16 },
  { name: 'Durban', coords: [31.0218, -29.8587], lift: 0.1 },
  { name: 'Sydney', coords: [151.2093, -33.8688], lift: 0.14 },
];

const TICKER_ITEMS = [
  'Certified APIs',
  'Intermediates',
  'Specialty chemicals',
  'Pellets',
];

const HEADLINE_WORDS = ['Connecting', 'pharmaceutical', 'excellence', 'worldwide.'];

// Cache normalized [0..1] land dots & geo projection data once at module load
let CACHED_MAP = null;
function getNormalizedMapData() {
  if (CACHED_MAP) return CACHED_MAP;

  const W = 1000;
  const H = 500;
  const allFeatures = feature(countries110m, countries110m.objects.countries).features.filter(
    (f) => f.id !== '010'
  );
  const fc = { type: 'FeatureCollection', features: allFeatures };
  const indiaFeature = allFeatures.find((f) => f.id === '356');

  const projection = geoNaturalEarth1().fitExtent(
    [
      [24, 22],
      [W - 24, H - 22],
    ],
    fc
  );

  const dots = [];
  const stepX = 11.5;
  const stepY = 11.5;
  for (let y = 22; y <= H - 22; y += stepY) {
    for (let x = 24; x <= W - 24; x += stepX) {
      const lonlat = projection.invert([x, y]);
      if (!lonlat) continue;
      if (geoContains(fc, lonlat)) {
        const isIndia = indiaFeature ? geoContains(indiaFeature, lonlat) : false;
        dots.push({
          nx: x / W,
          ny: y / H,
          isIndia,
        });
      }
    }
  }

  const hydPx = projection(HYDERABAD_LONLAT) || [680, 225];
  const hyd = { nx: hydPx[0] / W, ny: hydPx[1] / H };

  const destinations = ROUTE_TARGETS.map((t, idx) => {
    const p = projection(t.coords) || [500, 250];
    const nx = p[0] / W;
    const ny = p[1] / H;
    const cx = (hyd.nx + nx) / 2;
    const cy = (hyd.ny + ny) / 2 - t.lift;
    return {
      ...t,
      nx,
      ny,
      cx,
      cy,
      drawDelay: 0.25 + idx * 0.35,
    };
  });

  CACHED_MAP = { dots, hyd, destinations };
  return CACHED_MAP;
}

function quadPoint(p0, p1, p2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function CountUpNumber({ target, reducedMotion }) {
  const [val, setVal] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reducedMotion]);

  return <span>{val}</span>;
}

function MagneticLink({ to, className, children, reducedMotion }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x: dx, y: dy });
  };

  return (
    <Link
      to={to}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={
        reducedMotion
          ? undefined
          : { transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)` }
      }
    >
      {children}
    </Link>
  );
}

export default function AboutHero({ stats = DEFAULT_STATS }) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const mapCardRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = mapCardRef.current;
    if (!canvas || !card) return;

    const mapData = getNormalizedMapData();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = card.clientWidth || 800;
    let height = card.clientHeight || 400;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = card.clientWidth || 800;
      height = card.clientHeight || 400;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();

    const readThemeColors = () => {
      const targetEl = sectionRef.current || document.documentElement;
      const cs = getComputedStyle(targetEl);
      return {
        dot: cs.getPropertyValue('--ah-dot').trim() || '#8ba39f',
        india: cs.getPropertyValue('--ah-dot-india').trim() || '#c9862b',
        teal: cs.getPropertyValue('--ah-teal').trim() || '#0f766e',
        gold: cs.getPropertyValue('--ah-gold').trim() || '#c9862b',
        route: cs.getPropertyValue('--ah-route').trim() || 'rgba(15, 118, 110, 0.65)',
        pillBg: cs.getPropertyValue('--ah-pill-bg').trim() || 'rgba(251, 249, 245, 0.94)',
        pillBorder: cs.getPropertyValue('--ah-pill-border').trim() || 'rgba(210, 191, 165, 0.85)',
        pillText: cs.getPropertyValue('--ah-pill-text').trim() || '#3c3028',
      };
    };

    let colors = readThemeColors();
    const themeObserver = new MutationObserver(() => {
      colors = readThemeColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    const animStart = performance.now();

    const drawFrame = (now) => {
      const elapsed = reducedMotion ? 10 : (now - animStart) / 1000;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const hydX = mapData.hyd.nx * width;
      const hydY = mapData.hyd.ny * height;
      const maxRadius = Math.hypot(width, height) * 0.72;
      const rippleR = ((elapsed * 145) % maxRadius);
      const baseDotR = Math.max(1.4, Math.min(2.7, width * 0.0025));

      // 1. Draw dotted land map
      for (let i = 0; i < mapData.dots.length; i++) {
        const d = mapData.dots[i];
        const x = d.nx * width;
        const y = d.ny * height;

        let r = baseDotR;
        let alpha = d.isIndia ? 0.95 : 0.48;

        if (!reducedMotion) {
          const distFromHyd = Math.hypot(x - hydX, y - hydY);
          const rippleDiff = Math.abs(distFromHyd - rippleR);
          if (rippleDiff < 46) {
            const boost = 1 - rippleDiff / 46;
            alpha = Math.min(1, alpha + boost * 0.48);
            r += boost * 0.9;
          }

          if (pointerRef.current.active) {
            const distCursor = Math.hypot(x - pointerRef.current.x, y - pointerRef.current.y);
            if (distCursor < 65) {
              const cursorBoost = 1 - distCursor / 65;
              r += cursorBoost * 2.1;
              alpha = Math.min(1, alpha + cursorBoost * 0.52);
            }
          }
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = d.isIndia ? colors.india : colors.dot;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Draw curved dashed routes from Hyderabad + travelling gold comets + pills
      for (let i = 0; i < mapData.destinations.length; i++) {
        const dest = mapData.destinations[i];
        const endX = dest.nx * width;
        const endY = dest.ny * height;
        const ctrlX = dest.cx * width;
        const ctrlY = dest.cy * height;

        const drawProgress = reducedMotion
          ? 1
          : Math.max(0, Math.min(1, (elapsed - dest.drawDelay) / 0.85));

        if (drawProgress <= 0) continue;

        ctx.save();
        ctx.strokeStyle = colors.route;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 5]);
        if (!reducedMotion && drawProgress >= 1) {
          ctx.lineDashOffset = -(elapsed * 22);
        }

        ctx.beginPath();
        const steps = 36;
        const maxStep = Math.floor(steps * drawProgress);
        for (let s = 0; s <= maxStep; s++) {
          const t = s / steps;
          const pt = quadPoint(
            { x: hydX, y: hydY },
            { x: ctrlX, y: ctrlY },
            { x: endX, y: endY },
            t
          );
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.restore();

        // Travelling gold dot once route is drawn
        if (!reducedMotion && drawProgress >= 1) {
          const cometT = ((elapsed * 0.34 + i * 0.17) % 1);
          const comet = quadPoint(
            { x: hydX, y: hydY },
            { x: ctrlX, y: ctrlY },
            { x: endX, y: endY },
            cometT
          );
          ctx.save();
          ctx.shadowColor = colors.gold;
          ctx.shadowBlur = 8;
          ctx.fillStyle = colors.gold;
          ctx.beginPath();
          ctx.arc(comet.x, comet.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Destination pulsing ring & pill label
        if (drawProgress > 0.85) {
          const labelAlpha = reducedMotion ? 1 : Math.min(1, (drawProgress - 0.85) / 0.15);

          if (!reducedMotion) {
            const pulseT = (elapsed * 0.7 + i * 0.25) % 1;
            ctx.save();
            ctx.globalAlpha = (1 - pulseT) * 0.6 * labelAlpha;
            ctx.strokeStyle = colors.gold;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(endX, endY, 4 + pulseT * 13, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          ctx.save();
          ctx.globalAlpha = labelAlpha;
          ctx.fillStyle = colors.gold;
          ctx.beginPath();
          ctx.arc(endX, endY, 3.6, 0, Math.PI * 2);
          ctx.fill();

          // Pill label
          ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
          const textW = ctx.measureText(dest.name).width;
          const pillW = textW + 16;
          const pillH = 22;
          const px = Math.min(width - pillW - 6, Math.max(6, endX - pillW / 2));
          const py = Math.max(8, endY - 28);

          ctx.fillStyle = colors.pillBg;
          ctx.strokeStyle = colors.pillBorder;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(px, py, pillW, pillH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = colors.pillText;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(dest.name, px + pillW / 2, py + pillH / 2 + 0.5);
          ctx.restore();
        }
      }

      // 3. Hyderabad emphasised hub + pulsing rings
      if (!reducedMotion) {
        for (let rIdx = 0; rIdx < 2; rIdx++) {
          const p = (elapsed * 0.55 + rIdx * 0.5) % 1;
          ctx.save();
          ctx.globalAlpha = (1 - p) * 0.55;
          ctx.strokeStyle = colors.teal;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(hydX, hydY, 6 + p * 22, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      ctx.save();
      ctx.fillStyle = colors.teal;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hydX, hydY, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
      const hydText = 'HYDERABAD';
      const hw = ctx.measureText(hydText).width + 18;
      const hh = 22;
      const hx = hydX - hw / 2;
      const hy = hydY - 32;
      ctx.fillStyle = colors.pillBg;
      ctx.strokeStyle = colors.teal;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(hx, hy, hw, hh, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = colors.pillText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hydText, hydX, hy + hh / 2 + 0.5);
      ctx.restore();

      ctx.restore();
    };

    const loop = (now) => {
      if (isVisible && isTabVisible) {
        drawFrame(now);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(performance.now());
    });
    ro.observe(card);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(card);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (reducedMotion) {
      drawFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  const handleCanvasPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  return (
    <section ref={sectionRef} className={styles['about-hero-section']} aria-label="Global reach">
      <div className={styles['about-hero-blobs']} aria-hidden="true">
        <div className={styles['about-hero-blob-teal']} />
        <div className={styles['about-hero-blob-gold']} />
      </div>

      <div className={`container ${styles['about-hero-container']}`}>
        <div className={styles['about-hero-grid']}>
          {/* Left column: eyebrow, headline, paragraph, buttons */}
          <div>
            <div className={styles['about-hero-eyebrow-wrap']}>
              <motion.span
                className={styles['about-hero-eyebrow-line']}
                initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className={styles['about-hero-eyebrow']}>Global reach</span>
            </div>

            <h1 className={styles['about-hero-headline']}>
              {HEADLINE_WORDS.map((word, idx) => {
                const isPharma = word === 'pharmaceutical';
                return (
                  <React.Fragment key={word}>
                    <span className={styles['about-hero-word-mask']}>
                      <motion.span
                        className={`${styles['about-hero-word']} ${isPharma ? styles['about-hero-shimmer'] : ''}`}
                        initial={reducedMotion ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.7,
                          delay: reducedMotion ? 0 : idx * 0.13,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {idx < HEADLINE_WORDS.length - 1 ? ' ' : ''}
                  </React.Fragment>
                );
              })}
            </h1>

            <motion.p
              className={styles['about-hero-lead']}
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              We are a trusted pharmaceutical trading partner sourcing certified APIs,
              intermediates, specialty chemicals, and pellets from India’s premier manufacturers.
            </motion.p>

            <motion.div
              className={styles['about-hero-actions']}
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticLink
                to="/products"
                className={`${styles['about-hero-btn']} ${styles['about-hero-btn-primary']}`}
                reducedMotion={reducedMotion}
              >
                View products
              </MagneticLink>
              <MagneticLink
                to="/#contact"
                className={`${styles['about-hero-btn']} ${styles['about-hero-btn-secondary']}`}
                reducedMotion={reducedMotion}
              >
                Contact sales
              </MagneticLink>
            </motion.div>
          </div>

          {/* Right column: 3 stacked stat cards */}
          <div className={styles['about-hero-stats']}>
            {stats.map((item, idx) => (
              <motion.div
                key={item.label}
                className={styles['about-hero-stat-card']}
                initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : 0.25 + idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={styles['about-hero-stat-num']}>
                  <CountUpNumber target={item.value} reducedMotion={reducedMotion} />
                </div>
                <div className={styles['about-hero-stat-label']}>{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Full-width dotted world map card */}
        <div ref={mapCardRef} className={styles['about-hero-map-card']}>
          <canvas
            ref={canvasRef}
            className={styles['about-hero-map-canvas']}
            aria-label="Dotted world map showing pharmaceutical trade routes from Hyderabad to New York, Rotterdam, Tokyo, Santos, Durban, and Sydney"
            onMouseMove={handleCanvasPointerMove}
            onMouseLeave={() => {
              pointerRef.current.active = false;
            }}
          />
          <div className={styles['about-hero-live-chip']}>
            <span className={styles['about-hero-live-dot']} aria-hidden="true" />
            <span>Live trade lanes</span>
          </div>
          <div className={styles['about-hero-hint-chip']} aria-hidden="true">
            Move your cursor over the map
          </div>
        </div>

        {/* Scrolling ticker under the map */}
        <div className={styles['about-hero-ticker']} aria-label="Product categories">
          <div className={styles['about-hero-ticker-track']}>
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className={styles['about-hero-ticker-set']}
                aria-hidden={dup === 1 ? 'true' : undefined}
              >
                {TICKER_ITEMS.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className={styles['about-hero-ticker-star']} aria-hidden="true">
                      ✦
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
