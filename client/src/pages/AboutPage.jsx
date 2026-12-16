import React from 'react';
import { motion } from 'framer-motion';
import { EASE_LUXURY, FadeUp, LineReveal, MaskReveal } from '../components/MotionPrimitives';
import IndiaSupplyMap from '../components/IndiaSupplyMap';

const ABOUT_SECTIONS = [
  {
    eyebrow: 'Company Introduction',
    title: 'Welcome to Krittik Pharma',
    copy: 'We are a leading trading company specializing in the pharmaceutical sector, focusing on Active Pharmaceutical Ingredients (APIs), Intermediates, Specialty Chemicals, and Pellets. Our products are sourced from reliable and reputed manufacturers and suppliers across India, ensuring the highest quality for our clients.',
    customMedia: 'india-map',
    reverse: false,
  },
  {
    eyebrow: 'Distribution & Quality',
    title: 'Our Expertise',
    copy: 'At Krittik Pharma, we have established a robust distribution network covering all major markets in India. We collaborate with GMP-certified manufacturing plants approved by leading health authorities such as the US-FDA, WHO, and others. This enables us to deliver superior quality products to both domestic and international markets.',
    image: '/images/about-expertise.jpg',
    alt: 'Pharmaceutical API powders, pellets, and formulations',
    reverse: true,
  },
  {
    eyebrow: 'Purpose & Values',
    title: 'Our Vision and Mission',
    copy: 'Our vision is to provide high-quality and affordable pharmaceutical products to our clients. Our mission is to establish long-term, mutually beneficial relationships with our stakeholders based on trust, transparency, and professionalism. We are dedicated to upholding the highest standards of ethics, compliance, and quality in all our business operations.',
    image: '/images/about-vision.jpg',
    alt: 'Pharmaceutical tablets representing quality and care',
    reverse: false,
  },
  {
    eyebrow: 'Continuous Standards',
    title: 'Commitment to Excellence',
    copy: 'We continuously monitor market trends and customer needs, striving to offer the best products and services to our clients. Our team is committed to ensuring that every product we supply meets the stringent quality standards required in the pharmaceutical industry. We look forward to serving you with excellence and reliability.',
    image: '/images/about-commitment.jpg',
    alt: 'Krittik Pharma Private Limited partnership handshake',
    reverse: true,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero-dark">
        <motion.img
          src="/images/service-manufacturing.png"
          alt="Pharmaceutical manufacturing facility"
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE_LUXURY }}
        />
        <div className="subpage-hero-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.span
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
          >
            Our Organization
          </motion.span>
          <motion.h1
            className="hero-headline"
            style={{ marginBottom: '12px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE_LUXURY }}
          >
            About Krittik Pharma
          </motion.h1>
          <motion.p
            className="hero-subcopy"
            style={{ marginBottom: 0 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE_LUXURY }}
          >
            Trusted sourcing, ethical trade, and quality-driven pharmaceutical partnerships across
            India and global markets.
          </motion.p>
        </div>
      </section>

      <section className="about-editorial-section">
        <div className="container">
          {ABOUT_SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className={`about-editorial-row ${sec.reverse ? 'reverse' : ''}`}
            >
              <MaskReveal direction={sec.reverse ? 'right' : 'left'} className="about-media">
                {sec.customMedia === 'india-map' ? (
                  <IndiaSupplyMap />
                ) : (
                  <img src={sec.image} alt={sec.alt} loading="lazy" />
                )}
              </MaskReveal>

              <FadeUp className="about-copy">
                <span className="eyebrow">{sec.eyebrow}</span>
                <h2 className="display-heading intro-heading">{sec.title}</h2>
                <LineReveal className="editorial-line" style={{ marginBottom: '20px' }} />
                <p className="intro-copy">{sec.copy}</p>
              </FadeUp>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
