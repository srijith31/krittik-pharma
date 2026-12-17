import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { EASE_LUXURY, FadeUp } from './MotionPrimitives';

const CENTER = { x: 240, y: 205 };

const EXPERTISE_NODES = [
  {
    id: 'pan-india',
    labelLines: ['Pan-India', 'Distribution'],
    title: 'Pan-India Distribution',
    eyebrow: '01 · Domestic Network',
    copy: 'A robust distribution network covering all major pharmaceutical manufacturing hubs across India.',
    highlights: ['Major pharma clusters', 'Reliable manufacturer ties', 'Timely domestic dispatch'],
    x: 118,
    y: 120,
    r: 56,
    satellites: [{ x: 48, y: 230 }],
    bondDelay: 0.12,
  },
  {
    id: 'gmp',
    labelLines: ['GMP &', 'Regulatory'],
    title: 'GMP & Regulatory Approvals',
    eyebrow: '02 · Quality & Compliance',
    copy: 'Collaboration with GMP-certified facilities approved by leading health authorities including US-FDA and WHO.',
    highlights: ['US-FDA approved plants', 'WHO-GMP compliance', 'Stringent quality checks'],
    x: 362,
    y: 120,
    r: 56,
    satellites: [{ x: 432, y: 230 }],
    bondDelay: 0.34,
  },
  {
    id: 'global',
    labelLines: ['Global', 'Reach'],
    title: 'Domestic & Global Reach',
    eyebrow: '03 · Cross-Border Supply',
    copy: 'Consistent sourcing and supply coordination delivering quality pharmaceutical materials to domestic and international markets.',
    highlights: ['Export & import coordination', 'Point-to-Point facilitation', 'Global market reach'],
    x: 240,
    y: 318,
    r: 56,
    satellites: [
      { x: 112, y: 342 },
      { x: 368, y: 342 },
    ],
    bondDelay: 0.56,
  },
];

const TOP_SATELLITE = { x: 240, y: 42 };

export default function ExpertiseMoleculeSection() {
  const [activeId, setActiveId] = useState('pan-india');
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { once: true, amount: 0.25 });

  const activeNode =
    EXPERTISE_NODES.find((node) => node.id === activeId) || EXPERTISE_NODES[0];

  return (
    <section className="about-v2-section expertise-molecule-section" aria-label="Our Expertise">
      <div className="container">
        <FadeUp className="about-v2-section-head">
          <span className="about-teal-eyebrow">Distribution &amp; Quality</span>
          <h2 className="display-heading about-v2-section-title">Our Expertise</h2>
        </FadeUp>

        <div ref={stageRef} className="expertise-mol-layout">
          {/* Interactive Molecule Diagram */}
          <div className="expertise-mol-canvas">
            <svg
              viewBox="0 0 480 390"
              className="expertise-mol-svg"
              role="img"
              aria-label="Interactive Krittik Pharma expertise molecule diagram"
            >
              {/* Top satellite bond from center */}
              <motion.line
                x1={CENTER.x}
                y1={CENTER.y}
                x2={TOP_SATELLITE.x}
                y2={TOP_SATELLITE.y}
                className="expertise-bond expertise-bond-satellite"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EASE_LUXURY }}
              />
              <motion.circle
                cx={TOP_SATELLITE.x}
                cy={TOP_SATELLITE.y}
                r="7.5"
                className="expertise-satellite-dot"
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.35, ease: EASE_LUXURY }}
              />

              {/* Bonds from center to 3 expertise nodes + their outer satellite bonds */}
              {EXPERTISE_NODES.map((node) => {
                const isActive = node.id === activeId;
                return (
                  <g key={`bonds-${node.id}`}>
                    <motion.line
                      x1={CENTER.x}
                      y1={CENTER.y}
                      x2={node.x}
                      y2={node.y}
                      className={`expertise-bond ${isActive ? 'is-active' : ''}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.65, delay: node.bondDelay, ease: EASE_LUXURY }}
                    />
                    {node.satellites.map((sat, sIdx) => (
                      <g key={`sat-${node.id}-${sIdx}`}>
                        <motion.line
                          x1={node.x}
                          y1={node.y}
                          x2={sat.x}
                          y2={sat.y}
                          className="expertise-bond expertise-bond-satellite"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={
                            inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.5,
                            delay: node.bondDelay + 0.25 + sIdx * 0.08,
                            ease: EASE_LUXURY,
                          }}
                        />
                        <motion.circle
                          cx={sat.x}
                          cy={sat.y}
                          r="7.5"
                          className="expertise-satellite-dot"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: node.bondDelay + 0.45 + sIdx * 0.08,
                            ease: EASE_LUXURY,
                          }}
                        />
                      </g>
                    ))}
                  </g>
                );
              })}

              {/* Center "Krittik" Hub */}
              <motion.g
                initial={{ scale: 0.7, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE_LUXURY }}
                style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
              >
                <circle cx={CENTER.x} cy={CENTER.y} r="36" className="expertise-center-node" />
                <text x={CENTER.x} y={CENTER.y + 5} textAnchor="middle" className="expertise-center-text">
                  Krittik
                </text>
              </motion.g>

              {/* 3 Interactive Expertise Nodes */}
              {EXPERTISE_NODES.map((node) => {
                const isActive = node.id === activeId;
                return (
                  <motion.g
                    key={node.id}
                    className={`expertise-node-group ${isActive ? 'is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    aria-label={node.title}
                    onMouseEnter={() => setActiveId(node.id)}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => setActiveId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(node.id);
                      }
                    }}
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={inView ? { scale: isActive ? 1.05 : 1, opacity: 1 } : { scale: 0.75, opacity: 0 }}
                    transition={{ duration: 0.45, delay: node.bondDelay + 0.15, ease: EASE_LUXURY }}
                    style={{ transformOrigin: `${node.x}px ${node.y}px`, cursor: 'pointer' }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r + 7}
                      className="expertise-node-ring"
                    />
                    <circle cx={node.x} cy={node.y} r={node.r} className="expertise-node-circle" />
                    <text x={node.x} textAnchor="middle" className="expertise-node-label">
                      {node.labelLines.map((line, lIdx) => (
                        <tspan
                          key={line}
                          x={node.x}
                          y={node.y - ((node.labelLines.length - 1) * 10) + lIdx * 20 + 5}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </motion.g>
                );
              })}
            </svg>
          </div>

          {/* Description Panel (beside molecule on desktop, below on mobile) */}
          <div className="expertise-mol-detail">
            <div className="expertise-mol-tabs" role="tablist" aria-label="Expertise areas">
              {EXPERTISE_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={node.id === activeId}
                  className={`expertise-mol-tab ${node.id === activeId ? 'is-active' : ''}`}
                  onClick={() => setActiveId(node.id)}
                >
                  {node.labelLines.join(' ')}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                className="expertise-mol-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE_LUXURY }}
              >
                <span className="about-teal-eyebrow">{activeNode.eyebrow}</span>
                <h3 className="display-heading expertise-mol-title">{activeNode.title}</h3>
                <p className="expertise-mol-copy">{activeNode.copy}</p>
                <ul className="expertise-mol-list">
                  {activeNode.highlights.map((item) => (
                    <li key={item}>
                      <span className="expertise-mol-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
