import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { EASE_LUXURY, FadeUp } from './MotionPrimitives';

export default function ServicesTimelineSection({ services }) {
  const timelineRef = useRef(null);
  const inView = useInView(timelineRef, { once: true, amount: 0.1 });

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

        <div ref={timelineRef} className="services-timeline">
          {/* Central progressive vertical line */}
          <div className="services-timeline-track" aria-hidden="true">
            <motion.div
              className="services-timeline-line"
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1.35, ease: EASE_LUXURY }}
            />
          </div>

          <div className="services-timeline-items">
            {services.map((service, index) => {
              const isLeft = index % 2 === 0;
              const itemDelay = 0.14 + index * 0.22;

              return (
                <div
                  key={service.title}
                  className={`timeline-row ${isLeft ? 'timeline-row-left' : 'timeline-row-right'}`}
                >
                  {/* Circular node on the central vertical line */}
                  <motion.span
                    className="timeline-node"
                    aria-hidden="true"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.max(0.05, itemDelay - 0.06),
                      ease: EASE_LUXURY,
                    }}
                  >
                    <span className="timeline-node-core" />
                  </motion.span>

                  {/* Thin horizontal connector extending from central line toward card */}
                  <motion.span
                    className="timeline-connector"
                    aria-hidden="true"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: itemDelay,
                      ease: EASE_LUXURY,
                    }}
                  />

                  {/* Falling service card */}
                  <motion.article
                    className="timeline-card"
                    initial={{
                      opacity: 0,
                      y: -44,
                      rotate: isLeft ? -1.4 : 1.4,
                    }}
                    animate={
                      inView
                        ? { opacity: 1, y: 0, rotate: 0 }
                        : { opacity: 0, y: -44, rotate: isLeft ? -1.4 : 1.4 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: itemDelay + 0.06,
                      ease: EASE_LUXURY,
                    }}
                  >
                    <Link to="/services" className="timeline-card-link">
                      <div className="timeline-card-img-wrap">
                        <img src={service.image} alt={service.title} loading="lazy" />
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
