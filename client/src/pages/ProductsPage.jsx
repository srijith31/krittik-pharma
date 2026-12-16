import React from 'react';
import { Link } from 'react-router-dom';
import { FadeUp, LineReveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

const PRODUCT_CARDS = [
  {
    tag: 'APIs',
    title: "API'S",
    desc: 'High-quality Active Pharmaceutical Ingredients sourced from premier GMP-certified manufacturers.',
    to: '/apis-1',
    image: '/images/api-powder-tablets.png',
    alt: "Active Pharmaceutical Ingredients (API's)",
  },
  {
    tag: 'Intermediates & Speciality Chemicals',
    title: 'Intermediates & Speciality Chemicals',
    desc: 'Reliable pharmaceutical intermediates and specialty chemicals for global formulation and synthesis.',
    to: '/intermediates',
    image: '/images/intermediates-capsules.png',
    alt: 'Intermediates & Speciality Chemicals',
  },
  {
    tag: 'Pellets',
    title: 'Pellets',
    desc: 'Sustained-release, enteric-coated, immediate-release, and combination pharmaceutical pellets.',
    to: '/pellets',
    image: '/images/pellets-capsules.png',
    alt: 'Pharmaceutical Pellets',
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="subpage-hero-beige">
        <div className="container">
          <FadeUp>
            <span className="eyebrow">Pharmaceutical Catalogue</span>
            <h1 className="display-heading" style={{ fontSize: 'clamp(42px, 5vw, 64px)' }}>
              Our Products
            </h1>
            <LineReveal className="editorial-line" style={{ margin: '20px 0' }} />
            <p className="intro-copy" style={{ maxWidth: '640px', marginBottom: 0 }}>
              Explore our comprehensive range of Active Pharmaceutical Ingredients, Intermediates,
              Specialty Chemicals, and Pharmaceutical Pellets supplied to partners worldwide.
            </p>
          </FadeUp>
        </div>
      </section>

      <section style={{ backgroundColor: 'var(--cream)', padding: '56px 0 68px' }}>
        <div className="container">
          <StaggerGroup className="products-landing-grid" stagger={0.1}>
            {PRODUCT_CARDS.map((card) => (
              <StaggerItem key={card.to}>
                <Link to={card.to} className="product-landing-card">
                  <img src={card.image} alt={card.alt} loading="lazy" />
                  <div className="portfolio-card-overlay" />
                  <div className="portfolio-card-content">
                    {card.tag && <span className="portfolio-bronze-tag">{card.tag}</span>}
                    <h2 className="portfolio-card-title">{card.title}</h2>
                    <p className="portfolio-card-desc" style={{ marginBottom: '14px' }}>
                      {card.desc}
                    </p>
                    <span className="learn-arrow-link" style={{ color: 'var(--sand)' }}>
                      View Catalogue <span className="arrow-glyph">→</span>
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
