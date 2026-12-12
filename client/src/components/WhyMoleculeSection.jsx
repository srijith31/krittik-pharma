import React, { useEffect, useRef, useState } from 'react';

const HOLD = 1800;
const REACH = 650;
const COMPLETE_HOLD = 3500;
const FADE_OUT = 500;

const ATOMS_DATA = [
  {
    symbol: 'So',
    title: 'Reliable Sourcing Network',
    description:
      'Established procurement channels across India connecting buyers with dependable manufacturers.',
    bondType: 'single',
  },
  {
    symbol: 'Qa',
    title: 'Quality-Focused Supply',
    description:
      'Collaboration with GMP-certified facilities approved by leading health authorities such as US-FDA and WHO.',
    bondType: 'double',
  },
  {
    symbol: 'Pt',
    title: 'Strong Manufacturer Relationships',
    description:
      'Long-term partnerships built on professionalism, consistency, and shared quality standards.',
    bondType: 'single',
  },
  {
    symbol: 'Gx',
    title: 'Domestic & International Capabilities',
    description:
      'Integrated trading, indenting, import, export, and Point-to-Point supply coordination across markets.',
    bondType: 'double',
  },
  {
    symbol: 'Tr',
    title: 'Commitment to Transparency',
    description:
      'Ethical business operations, clear communication, and reliable execution at every stage.',
    bondType: 'single',
  },
];

const CENTER_X = 550;
const CENTER_Y = 375;
const RING_R = 210;
const ATOM_R = 38;
const BOND_GAP = 6;

const COORDS = ATOMS_DATA.map((_, idx) => {
  const angle = ((-90 + idx * 72) * Math.PI) / 180;
  return {
    x: CENTER_X + RING_R * Math.cos(angle),
    y: CENTER_Y + RING_R * Math.sin(angle),
  };
});

const GHOST_POINTS = COORDS.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');

const BONDS = ATOMS_DATA.map((atom, i) => {
  const p1 = COORDS[i];
  const p2 = COORDS[(i + 1) % ATOMS_DATA.length];
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const dist = Math.hypot(dx, dy);
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const trim = ATOM_R + BOND_GAP;
  const x1 = p1.x + ux * trim;
  const y1 = p1.y + uy * trim;
  const x2 = p2.x - ux * trim;
  const y2 = p2.y - uy * trim;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const offsets = atom.bondType === 'double' ? [-5, 5] : [0];

  return {
    len,
    lines: offsets.map((off) => ({
      x1: (x1 + nx * off).toFixed(2),
      y1: (y1 + ny * off).toFixed(2),
      x2: (x2 + nx * off).toFixed(2),
      y2: (y2 + ny * off).toFixed(2),
    })),
  };
});

export default function WhyMoleculeSection() {
  const stageRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [drawnBonds, setDrawnBonds] = useState([]);
  const [complete, setComplete] = useState(false);
  const [fading, setFading] = useState(false);
  const [isMobileView, setIsMobileView] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 860 : false
  );
  const [reduceMotion, setReduceMotion] = useState(false);

  const timerRef = useRef(null);
  const stepRemainingRef = useRef(0);
  const stepStartRef = useRef(0);
  const pendingFnRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const onResize = () => setIsMobileView(window.innerWidth < 860);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReduceMotion(true);
      setComplete(true);
      setActiveIndex(ATOMS_DATA.length - 1);
      setDrawnBonds([0, 1, 2, 3, 4]);
      return;
    }

    const schedule = (fn, delay) => {
      clearTimeout(timerRef.current);
      pendingFnRef.current = fn;
      stepRemainingRef.current = delay;
      stepStartRef.current = performance.now();
      if (!pausedRef.current) {
        timerRef.current = setTimeout(() => {
          pendingFnRef.current = null;
          fn();
        }, delay);
      }
    };

    const runStep = (idx) => {
      setFading(false);
      setComplete(false);
      setActiveIndex(idx);
      schedule(() => drawBond(idx), HOLD);
    };

    const drawBond = (idx) => {
      setDrawnBonds((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      if (idx < ATOMS_DATA.length - 1) {
        schedule(() => runStep(idx + 1), REACH);
      } else {
        schedule(finishRing, REACH);
      }
    };

    const finishRing = () => {
      setComplete(true);
      schedule(() => {
        setFading(true);
        schedule(() => {
          setDrawnBonds([]);
          setComplete(false);
          setActiveIndex(-1);
          setFading(false);
          runStep(0);
        }, FADE_OUT);
      }, COMPLETE_HOLD);
    };

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started) {
          started = true;
          observer.disconnect();
          runStep(0);
        }
      },
      { threshold: 0.35 }
    );

    if (stageRef.current) {
      observer.observe(stageRef.current);
    }

    return () => {
      observer.disconnect();
      clearTimeout(timerRef.current);
    };
  }, []);

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    pausedRef.current = next;

    if (next) {
      clearTimeout(timerRef.current);
      stepRemainingRef.current = Math.max(
        0,
        stepRemainingRef.current - (performance.now() - stepStartRef.current)
      );
    } else if (pendingFnRef.current) {
      const fn = pendingFnRef.current;
      const remaining = stepRemainingRef.current;
      stepStartRef.current = performance.now();
      timerRef.current = setTimeout(() => {
        pendingFnRef.current = null;
        fn();
      }, remaining);
    }
  };

  const mobileContent = complete
    ? {
        title: 'One compound. No weak bond.',
        desc: 'Take any one of these away and the structure does not hold. Together, they make a supply line you can depend on.',
      }
    : activeIndex >= 0
      ? {
          title: ATOMS_DATA[activeIndex].title,
          desc: ATOMS_DATA[activeIndex].description,
        }
      : {
          title: ATOMS_DATA[0].title,
          desc: ATOMS_DATA[0].description,
        };

  return (
    <section className="kp-why-section" aria-labelledby="kp-why-heading">
      <div className="kp-why-inner">
        <div className="kp-why-header">
          <div className="kp-why-header-copy">
            <span className="kp-eyebrow">Why Krittik Pharma</span>
            <h2 id="kp-why-heading" className="kp-heading">
              Built on Quality. Driven by Reliability.
            </h2>
            <p className="kp-intro">
              Every partnership is grounded in regulatory diligence, transparent communication, and
              dependable supply execution.
            </p>
          </div>
          {!reduceMotion && (
            <button
              type="button"
              className="kp-pause-btn"
              aria-pressed={paused}
              onClick={togglePause}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>

        <div
          ref={stageRef}
          className={`kp-molecule-stage ${complete ? 'is-complete' : ''} ${
            fading ? 'is-fading' : ''
          }`}
        >
          <svg
            className="kp-molecule-svg"
            viewBox={isMobileView ? '230 70 640 600' : '0 0 1100 700'}
            role="img"
            aria-label="Pentagonal molecular ring diagram illustrating Krittik Pharma's five interdependent pillars: Reliable Sourcing Network, Quality-Focused Supply, Strong Manufacturer Relationships, Domestic and International Capabilities, and Commitment to Transparency."
          >
            <polygon points={GHOST_POINTS} className="kp-ghost-ring" />

            <g>
              <circle cx={CENTER_X} cy={CENTER_Y} r="84" className="kp-center-halo" />
              <text x={CENTER_X} y={CENTER_Y - 4} className="kp-center-formula">
                Kp<tspan dy="14" className="kp-center-sub">5</tspan>
              </text>
              <text x={CENTER_X} y={CENTER_Y + 46} className="kp-center-caption">
                No weak bond
              </text>
            </g>

            {BONDS.map((bond, i) => {
              const isDrawn = drawnBonds.includes(i);
              return bond.lines.map((line, lIdx) => (
                <line
                  key={`${i}-${lIdx}`}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  className="kp-bond-line"
                  strokeDasharray={bond.len.toFixed(2)}
                  strokeDashoffset={isDrawn ? 0 : bond.len.toFixed(2)}
                />
              ));
            })}

            {ATOMS_DATA.map((atom, i) => {
              const isCurrent = !complete && activeIndex === i;
              const isDone = complete || activeIndex > i;
              const { x, y } = COORDS[i];

              return (
                <g
                  key={atom.symbol}
                  className={`kp-atom-group ${isCurrent ? 'is-current' : ''} ${
                    isDone ? 'is-done' : ''
                  }`}
                >
                  <circle cx={x.toFixed(2)} cy={y.toFixed(2)} r={ATOM_R} className="kp-atom-pulse" />
                  <circle cx={x.toFixed(2)} cy={y.toFixed(2)} r={ATOM_R} className="kp-atom-circle" />
                  <text x={x.toFixed(2)} y={y.toFixed(2)} className="kp-atom-symbol">
                    {atom.symbol}
                  </text>
                </g>
              );
            })}
          </svg>

          <div>
            {ATOMS_DATA.map((atom, i) => {
              const isCurrent = complete || activeIndex === i;
              const isDimmed = !complete && activeIndex > i;

              return (
                <div
                  key={atom.symbol}
                  data-pos={i}
                  className={`kp-reason-card ${isCurrent ? 'is-current' : ''} ${
                    isDimmed ? 'is-dimmed' : ''
                  }`}
                >
                  <h3 className="kp-reason-title">{atom.title}</h3>
                  <p className="kp-reason-desc">{atom.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="kp-mobile-panel" aria-live="polite">
          <div className="kp-mobile-title">{mobileContent.title}</div>
          <div className="kp-mobile-desc">{mobileContent.desc}</div>
        </div>
      </div>
    </section>
  );
}
