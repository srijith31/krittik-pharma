import React from 'react';
import { Link } from 'react-router-dom';
import { FadeUp } from '../components/MotionPrimitives';
import IndiaSupplyMap from '../components/IndiaSupplyMap';
import ExpertiseMoleculeSection from '../components/ExpertiseMoleculeSection';

const STATS = [
  { value: '530+', label: 'Pharmaceutical Products' },
  { value: 'US-FDA & WHO', label: 'Approved GMP Plants' },
  { value: '4', label: 'Core Product Verticals' },
  { value: 'Pan-India & Global', label: 'Sourcing & Supply Network' },
];

export default function AboutPage() {
  return (
    <div className="about-page-v2">
      {/* 1. HERO */}
      <section className="about-v2-hero">
        <div className="container">
          <FadeUp className="about-v2-hero-copy">
            <span className="about-teal-eyebrow">About Krittik Pharma</span>
            <h1 className="display-heading about-v2-hero-title">
              Connecting pharmaceutical excellence worldwide.
            </h1>
            <p className="about-v2-hero-lead">
              We are a trusted pharmaceutical trading partner sourcing certified APIs,
              intermediates, specialty chemicals, and pellets from India&apos;s premier
              manufacturers.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="about-v2-map-wrap">
            <IndiaSupplyMap />
          </FadeUp>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="about-v2-stats-section" aria-label="Key Figures">
        <div className="container">
          <FadeUp>
            <div className="about-v2-stats-grid">
              {STATS.map((stat) => (
                <div key={stat.label} className="about-v2-stat-item">
                  <div className="about-v2-stat-value">{stat.value}</div>
                  <div className="about-v2-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 3. INTERACTIVE EXPERTISE MOLECULE */}
      <ExpertiseMoleculeSection />

      {/* 4. VISION & MISSION SIDE-BY-SIDE */}
      <section className="about-v2-section about-v2-section-alt">
        <div className="container">
          <FadeUp className="about-v2-section-head">
            <span className="about-teal-eyebrow">Purpose &amp; Values</span>
            <h2 className="display-heading about-v2-section-title">Vision &amp; Mission</h2>
          </FadeUp>

          <div className="about-v2-vm-grid">
            <FadeUp className="about-v2-card about-v2-vm-card">
              <span className="about-teal-eyebrow">Our Vision</span>
              <h3 className="about-v2-card-title">Accessible Pharmaceutical Quality</h3>
              <p className="about-v2-card-copy">
                To provide high-quality and affordable pharmaceutical products to our clients
                across domestic and international markets.
              </p>
            </FadeUp>

            <FadeUp delay={0.08} className="about-v2-card about-v2-vm-card">
              <span className="about-teal-eyebrow">Our Mission</span>
              <h3 className="about-v2-card-title">Enduring Global Partnerships</h3>
              <p className="about-v2-card-copy">
                To establish long-term, mutually beneficial relationships grounded in trust,
                transparency, ethics, and regulatory compliance.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 5. COMMITMENT CLOSING BANNER */}
      <section className="about-v2-banner-section">
        <div className="container">
          <FadeUp className="about-v2-banner">
            <span className="about-v2-banner-eyebrow">Continuous Standards</span>
            <h2 className="display-heading about-v2-banner-title">Commitment to Excellence</h2>
            <p className="about-v2-banner-copy">
              Every product we supply meets stringent pharmaceutical quality standards, backed by
              reliable execution and market insight.
            </p>
            <Link to="/#contact" className="about-v2-banner-btn">
              Contact Us
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
