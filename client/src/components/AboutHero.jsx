import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import IndiaSupplyMap from './IndiaSupplyMap';
import styles from './AboutHero.module.css';

const DEFAULT_STATS = [
  { value: 'HYD', label: 'Founded in Hyderabad — India’s pharmaceutical hub' },
  { value: 4, label: 'Product categories: APIs, intermediates, specialty chemicals, pellets' },
  { value: 1, label: 'Trusted sourcing partner for India’s premier manufacturers' },
];

const TICKER_ITEMS = [
  'Certified APIs',
  'Intermediates',
  'Specialty chemicals',
  'Pellets',
];

const HEADLINE_WORDS = ['Connecting', 'pharmaceutical', 'excellence', 'worldwide.'];

function CountUpNumber({ target, reducedMotion }) {
  const isNumeric = typeof target === 'number';
  const [val, setVal] = useState(reducedMotion || !isNumeric ? target : 0);

  useEffect(() => {
    if (!isNumeric || reducedMotion) {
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
  }, [target, isNumeric, reducedMotion]);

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

  return (
    <section className={styles['about-hero-section']} aria-label="Global reach">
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
                <div
                  className={`${styles['about-hero-stat-num']} ${
                    typeof item.value !== 'number' ? styles['about-hero-stat-code'] : ''
                  }`}
                >
                  <CountUpNumber target={item.value} reducedMotion={reducedMotion} />
                </div>
                <div className={styles['about-hero-stat-label']}>{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Full-width previous Natural Earth World Map */}
        <div className={styles['about-hero-map-card']}>
          <IndiaSupplyMap />
          <div className={styles['about-hero-live-chip']}>
            <span className={styles['about-hero-live-dot']} aria-hidden="true" />
            <span>Live trade lanes</span>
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
