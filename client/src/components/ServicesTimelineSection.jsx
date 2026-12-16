import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { EASE_LUXURY, FadeUp } from './MotionPrimitives';

const SMOOTH_SPRING = {
  type: 'spring',
  stiffness: 115,
  damping: 24,
  mass: 0.9,
};

export default function ServicesTimelineSection({ services }) {
  const trackRef = useRef(null);
  const trackInView = useInView(trackRef, { once: true, amount: 0.08 });

  return (
    <section id="capabilities" className="capabilities-section services-timeline-section">
      <div className="container">
        <div className="section-header-split">
          <FadeUp>
            <span className="eyebrow capabilities-eyebrow">WHAT WE DO</span>
            <h2 className="display-heading section-title-lg capabilities-heading">
              Connecting Pharmaceutical Excellence With Global Markets.
            </h2>
            <p className="capabilities-intro">
              From specialized manufacturing coordination to international sourcing and
              distribution, we simplify pharmaceutical supply chains.
            </p>
          </FadeUp>
          <FadeUp delay={0.12}>
            <Link to="/services" className="btn-outline-dark">
              View All Services
            </Link>
          </FadeUp>
        </div>

        <div ref={trackRef} className="services-timeline">
          {/* Central progressive vertical line */}
          <div className="services-timeline-track" aria-hidden="true">
            <motion.div
              className="services-timeline-line"
              initial={{ scaleY: 0 }}
              animate={trackInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1.2, ease: EASE_LUXURY }}
            />
          </div>

          <div className="services-timeline-items">
            {services.map((service, index) => {
              const isLeft = index % 2 === 0;
              const sideDelay = isLeft ? 0.04 : 0.14;

              return (
                <motion.div
                  key={service.title}
                  className={`timeline-row ${isLeft ? 'timeline-row-left' : 'timeline-row-right'}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: sideDelay, ease: EASE_LUXURY }}
                >
                  {/* Circular node on the central vertical line */}
                  <motion.span
                    className="timeline-node"
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...SMOOTH_SPRING, delay: sideDelay }}
                  >
                    <span className="timeline-node-core" />
                  </motion.span>

                  {/* Thin horizontal connector extending from central line toward card */}
                  <motion.span
                    className="timeline-connector"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: sideDelay + 0.04, ease: EASE_LUXURY }}
                  />

                  {/* Service card */}
                  <motion.article
                    className="timeline-card"
                    initial={{ opacity: 0, y: -26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...SMOOTH_SPRING, delay: sideDelay + 0.06 }}
                  >
                    <Link to="/services" className="timeline-card-link">
                      <div className="timeline-card-img-wrap">
                        <motion.img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          initial={{ scale: 1.08 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.85, delay: sideDelay + 0.08, ease: EASE_LUXURY }}
                        />
                        <div className="timeline-card-img-overlay" />
                      </div>
                      <div className="timeline-card-body">
                        <div>
                          <span className="timeline-card-num">{service.num}</span>
                          <h3 className="timeline-card-title">{service.title}</h3>
                          <p className="timeline-card-desc">{service.desc}</p>
                        </div>
                        <span className="learn-arrow-link">
                          <span>LEARN MORE</span>
                          <span className="arrow-glyph" aria-hidden="true">
                            →
                          </span>
                        </span>
                      </div>
                    </Link>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
