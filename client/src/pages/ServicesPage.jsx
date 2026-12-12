import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE_LUXURY, FadeUp, LineReveal, MaskReveal } from '../components/MotionPrimitives';

const SERVICES = [
  {
    eyebrow: '01 / Manufacturing',
    title: 'Contract Manufacturing',
    image: '/images/service-manufacturing.png',
    reverse: false,
    description:
      'At Krittik Pharma, we offer comprehensive contract manufacturing services for specialty chemicals, pharmaceutical pellets, and intermediates. Our state-of-the-art facilities and stringent quality controls ensure the production of high-quality, consistent, and compliant products. We work closely with our clients to deliver customized solutions that meet their specific needs and industry standards.',
  },
  {
    eyebrow: '02 / Procurement',
    title: 'Indenting & Supply',
    image: '/images/service-indenting.png',
    reverse: true,
    description:
      "At Krittik Pharma, our Indenting & Supply services ensure a seamless procurement process for specialty chemicals, pharmaceutical pellets, and intermediates. We maintain a robust supply chain network, ensuring timely delivery and adherence to quality standards. Our expertise guarantees reliable sourcing and supply for our clients' diverse needs.",
  },
  {
    eyebrow: '03 / Global Outbound',
    title: 'Export',
    image: '/images/service-export-map.png',
    reverse: false,
    description:
      'At Krittik Pharma, we specialize in the global export of high-quality Active Pharmaceutical Ingredients (APIs), intermediates, and specialty chemicals. With a robust international network and stringent quality controls, we ensure our products meet global standards and reach our clients in a timely manner. Our commitment to excellence and reliability makes us a trusted partner in the pharmaceutical industry worldwide.',
  },
  {
    eyebrow: '04 / Global Inbound',
    title: 'Import',
    image: '/images/service-import-port.png',
    reverse: true,
    description:
      'At Krittik Pharma, we specialize in the import of high-quality Active Pharmaceutical Ingredients (APIs), intermediates, and specialty chemicals from globally recognized manufacturers. Our strong international partnerships and rigorous quality assurance processes ensure that we deliver only the best products to our clients.',
  },
  {
    eyebrow: '05 / Direct Facilitation',
    title: 'Point (P-to-P) Facilitation',
    image: '/images/service-p2p.png',
    reverse: false,
    description:
      'At Krittik Pharma, we excel in Point-to-Point (P-to-P) Facilitation, ensuring seamless and efficient connections between manufacturers and clients. Our expertise in logistics and supply chain management allows us to handle the entire process, from sourcing to delivery, with precision and reliability. By leveraging our extensive network and industry knowledge, we guarantee timely and secure transportation of pharmaceutical products, meeting the highest quality standards.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="subpage-hero-dark">
        <motion.img
          src="/images/service-import-port.png"
          alt="Global pharmaceutical trade and logistics"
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
            Capabilities &amp; Operations
          </motion.span>
          <motion.h1
            className="hero-headline"
            style={{ marginBottom: '12px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE_LUXURY }}
          >
            Our Pharmaceutical Services
          </motion.h1>
          <motion.p
            className="hero-subcopy"
            style={{ marginBottom: 0 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE_LUXURY }}
          >
            End-to-end sourcing, contract manufacturing coordination, indenting, import, export,
            and Point-to-Point supply facilitation.
          </motion.p>
        </div>
      </section>

      <section className="about-editorial-section">
        <div className="container">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className={`about-editorial-row ${service.reverse ? 'reverse' : ''}`}
            >
              <MaskReveal
                direction={service.reverse ? 'right' : 'left'}
                className="about-media"
              >
                <img src={service.image} alt={service.title} loading="lazy" />
              </MaskReveal>

              <FadeUp className="about-copy">
                <span className="eyebrow">{service.eyebrow}</span>
                <h2 className="display-heading intro-heading">{service.title}</h2>
                <LineReveal className="editorial-line" style={{ marginBottom: '20px' }} />
                <p className="intro-copy" style={{ marginBottom: '24px' }}>
                  {service.description}
                </p>
                <Link to="/#contact" className="btn-outline-dark">
                  Enquire About This Service
                </Link>
              </FadeUp>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
