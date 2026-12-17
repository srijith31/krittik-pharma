import React from 'react';
import { Link } from 'react-router-dom';
import { FadeUp } from '../components/MotionPrimitives';
import IndiaSupplyMap from '../components/IndiaSupplyMap';

const STATS = [
  { value: '530+', label: 'Pharmaceutical Products' },
  { value: 'US-FDA & WHO', label: 'Approved GMP Plants' },
  { value: '4', label: 'Core Product Verticals' },
  { value: 'Pan-India & Global', label: 'Sourcing & Supply Network' },
];

const EXPERTISE_CARDS = [
  {
    title: 'Pan-India Distribution',
    copy: 'A robust distribution network covering all major pharmaceutical manufacturing hubs across India.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'GMP & Regulatory Approvals',
    copy: 'Collaboration with GMP-certified facilities approved by leading health authorities including US-FDA and WHO.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 4 6.5v5.5c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6.5L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Domestic & Global Reach',
    copy: 'Consistent sourcing and supply coordination delivering quality pharmaceutical materials to domestic and international markets.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
      </svg>
    ),
  },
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

      {/* 3. EXPERTISE CARD GRID */}
      <section className="about-v2-section">
        <div className="container">
          <FadeUp className="about-v2-section-head">
            <span className="about-teal-eyebrow">Distribution &amp; Quality</span>
            <h2 className="display-heading about-v2-section-title">Our Expertise</h2>
          </FadeUp>

          <div className="about-v2-expertise-grid">
            {EXPERTISE_CARDS.map((card, idx) => (
              <FadeUp key={card.title} delay={idx * 0.08} className="about-v2-card">
                <div className="about-v2-card-icon">{card.icon}</div>
                <h3 className="about-v2-card-title">{card.title}</h3>
                <p className="about-v2-card-copy">{card.copy}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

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
