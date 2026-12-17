import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  EASE_LUXURY,
  FadeUp,
  LineReveal,
  MaskReveal,
} from '../components/MotionPrimitives';
import ServicesTimelineSection from '../components/ServicesTimelineSection';
import WhyMoleculeSection from '../components/WhyMoleculeSection';
import CredTextRevealSection from '../components/CredTextRevealSection';

const CAPABILITIES = [
  {
    num: '01',
    title: 'Contract Manufacturing',
    desc: 'Comprehensive contract manufacturing coordination for specialty chemicals, pharmaceutical pellets, and intermediates.',
    image: '/images/service-manufacturing.png',
    featured: true,
  },
  {
    num: '02',
    title: 'Indenting & Supply',
    desc: 'Seamless procurement and reliable supply chain coordination tailored to your production schedules.',
    image: '/images/service-indenting.png',
    secondary: true,
  },
  {
    num: '03',
    title: 'Import',
    desc: 'Sourcing high-quality APIs, intermediates, and specialty chemicals from globally recognized manufacturers.',
    image: '/images/service-import-port.png',
  },
  {
    num: '04',
    title: 'Export',
    desc: 'Dependable international export of certified pharmaceutical raw materials to global markets.',
    image: '/images/service-export-map.png',
  },
  {
    num: '05',
    title: 'Point-to-Point Facilitation',
    desc: 'Precision end-to-end logistics connecting pharmaceutical manufacturers and buyers seamlessly.',
    image: '/images/service-p2p.png',
  },
];

const PORTFOLIO_CATEGORIES = [
  {
    tag: 'APIs',
    title: 'Active Pharmaceutical Ingredients (APIs)',
    desc: 'Certified medicinal raw materials sourced from premier manufacturers.',
    image: '/images/api-powder-tablets.png',
    to: '/apis-1',
  },
  {
    tag: 'Intermediates',
    title: 'Pharmaceutical Intermediates',
    desc: 'High-purity intermediates supporting global pharmaceutical synthesis.',
    image: '/images/portfolio-specialty-chem.png',
    to: '/intermediates',
  },
  {
    tag: 'Pellets',
    title: 'Pellets',
    desc: 'Top-tier sustained, enteric, and immediate-release pharmaceutical pellets.',
    image: '/images/pellets-capsules.png',
    to: '/pellets',
  },
  {
    tag: 'Combinations',
    title: 'Combination Products',
    desc: 'Blended and multi-ingredient pharmaceutical pellets and capsule formulations.',
    image: '/images/intermediates-capsules.png',
    to: '/pellets#combinations',
  },
];

const WHY_POINTS = [
  {
    num: '01',
    title: 'Reliable Sourcing Network',
    copy: 'Established procurement channels across India connecting buyers with dependable manufacturers.',
  },
  {
    num: '02',
    title: 'Quality-Focused Supply',
    copy: 'Collaboration with GMP-certified facilities approved by leading health authorities such as US-FDA and WHO.',
  },
  {
    num: '03',
    title: 'Strong Manufacturer Relationships',
    copy: 'Long-term partnerships built on professionalism, consistency, and shared quality standards.',
  },
  {
    num: '04',
    title: 'Domestic & International Capabilities',
    copy: 'Integrated trading, indenting, import, export, and Point-to-Point supply coordination across markets.',
  },
  {
    num: '05',
    title: 'Commitment to Transparency',
    copy: 'Ethical business operations, clear communication, and reliable execution at every stage.',
  },
];

const WEEKLY_HOURS = [
  { day: 'Monday', time: '09:00 am – 06:00 pm' },
  { day: 'Tuesday', time: '09:00 am – 06:00 pm' },
  { day: 'Wednesday', time: '09:00 am – 06:00 pm' },
  { day: 'Thursday', time: '09:00 am – 06:00 pm' },
  { day: 'Friday', time: '09:00 am – 06:00 pm' },
  { day: 'Saturday', time: '09:00 am – 06:00 pm' },
  { day: 'Sunday', time: 'Closed' },
];

export default function HomePage() {
  const [hoursOpen, setHoursOpen] = useState(false);
  const introVideoRef = useRef(null);

  useEffect(() => {
    const vid = introVideoRef.current;
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }
  }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', text: '' });

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Unable to submit enquiry');
      setSubmitStatus({
        type: 'success',
        text: 'Thank you. Our pharmaceutical trade team will respond shortly.',
      });
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        text: err.message || 'Submission failed. Please email sales@krittikpharma.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="hero-cinematic hero-light">
        <motion.div
          className="hero-media-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE_LUXURY }}
        >
          <img
            src="/images/hero-pharma-bg.jpg"
            alt="Pharmaceutical raw materials, capsules, and molecular structures"
            className="hero-bg-image"
          />
        </motion.div>

        <div className="hero-warm-overlay" />

        <div className="container">
          <div className="hero-inner">
            <motion.span
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE_LUXURY }}
            >
              YOUR TRUSTED PHARMACEUTICAL PARTNER
            </motion.span>

            <h1 className="hero-headline">
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  style={{ display: 'block' }}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.28, ease: EASE_LUXURY }}
                >
                  Connecting Pharmaceutical
                </motion.span>
              </span>
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  style={{ display: 'block' }}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.42, ease: EASE_LUXURY }}
                >
                  Excellence Worldwide.
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="hero-subcopy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: EASE_LUXURY }}
            >
              Delivering trusted pharmaceutical sourcing, trading, manufacturing coordination, and
              global supply solutions.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: EASE_LUXURY }}
            >
              <a href="#capabilities" className="btn-primary">
                Explore Our Capabilities
              </a>
              <a href="#contact" className="btn-primary">
                Get In Touch
              </a>
            </motion.div>
          </div>
        </div>

        <div className="hero-scroll-indicator" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-line-track">
            <motion.div
              className="scroll-line-pulse"
              animate={{ y: [-18, 38] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US - FIVE ATOMS, ONE COMPOUND */}
      <WhyMoleculeSection />

      {/* 3. CRED-STYLE SCROLL TEXT REVEAL */}
      <CredTextRevealSection />

      {/* 4. INTRODUCTION SECTION */}
      <section className="intro-section">
        <div className="container editorial-two-col">
          <MaskReveal>
            <div className="editorial-image-frame">
              <video
                ref={introVideoRef}
                src="/videos/krittik_pharma.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                disableRemotePlayback
                onCanPlay={(e) => {
                  e.currentTarget.muted = true;
                  e.currentTarget.play().catch(() => {});
                }}
                className="editorial-video-crisp"
              />
            </div>
          </MaskReveal>

          <div>
            <FadeUp>
              <span className="eyebrow">Who We Are</span>
              <h2 className="display-heading intro-heading">
                More Than a Supplier. A Trusted Pharmaceutical Partner.
              </h2>
            </FadeUp>
            <LineReveal style={{ marginBottom: '24px' }} className="editorial-line" />
            <FadeUp delay={0.1}>
              <p className="intro-copy">
                Krittik Pharma is a pharmaceutical trading and supply partner specializing in Active
                Pharmaceutical Ingredients (APIs), Intermediates, Specialty Chemicals, and Pellets.
              </p>
              <p className="intro-copy" style={{ marginBottom: '28px' }}>
                Sourced from reliable manufacturers across India and GMP-certified facilities
                approved by leading health authorities, we deliver consistent quality to domestic
                and international markets.
              </p>
              <Link to="/about-us" className="btn-primary">
                About Krittik Pharma
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO - SERVICES TIMELINE */}
      <ServicesTimelineSection services={CAPABILITIES} />

      {/* 4. PRODUCTS SHOWCASE */}
      <section className="portfolio-section">
        <div className="container">
          <div className="section-header-split">
            <FadeUp>
              <span className="eyebrow">Product Categories</span>
              <h2 className="display-heading section-title-lg">Our Pharmaceutical Portfolio</h2>
            </FadeUp>
            <FadeUp delay={0.12}>
              <Link to="/products" className="btn-outline-dark">
                Explore Full Portfolio
              </Link>
            </FadeUp>
          </div>
        </div>

        <div className="portfolio-marquee-viewport">
          <div className="portfolio-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                className="portfolio-marquee-set"
                aria-hidden={dupIndex === 1 ? 'true' : undefined}
              >
                {PORTFOLIO_CATEGORIES.map((item) => (
                  <Link
                    key={`${dupIndex}-${item.title}`}
                    to={item.to}
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    className="portfolio-card portfolio-marquee-card"
                  >
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <div className="portfolio-card-overlay" />
                    <div className="portfolio-card-content">
                      <span className="portfolio-bronze-tag">{item.tag}</span>
                      <h3 className="portfolio-card-title">{item.title}</h3>
                      <p className="portfolio-card-desc">{item.desc}</p>
                      <span className="portfolio-hover-arrow">
                        Explore <span className="arrow-glyph">→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="contact-editorial-section">
        <div className="container contact-editorial-grid">
          <FadeUp>
            <span className="eyebrow">Contact Us</span>
            <h2 className="display-heading intro-heading">Better Yet, Connect With Our Team.</h2>
            <p className="intro-copy">
              We welcome enquiries from pharmaceutical manufacturers, formulators, and global
              sourcing partners.
            </p>

            <a
              href="https://wa.me/919502913132"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-editorial-btn"
            >
              Message us on WhatsApp
            </a>

            <div className="contact-detail-block">
              <div>
                <div className="contact-label">Address</div>
                <div className="contact-value">
                  Krittik Pharma, 205, 2nd floor, Bhanu enclave, Near ESI Metro Station, Erragadda,
                  Hyderabad, Telangana, 500038
                </div>
              </div>

              <div>
                <div className="contact-label">Email &amp; Phone</div>
                <div className="contact-value">
                  <a href="mailto:sales@krittikpharma.com">sales@krittikpharma.com</a> &middot;{' '}
                  <a href="tel:+919502913132">+91 9502913132</a>
                </div>
              </div>

              <div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">
                  <a
                    href="https://www.linkedin.com/company/krittik-pharma"
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  >
                    linkedin.com/company/krittik-pharma
                  </a>
                </div>
              </div>

              <div>
                <div className="contact-label">Business Hours</div>
                <button
                  type="button"
                  className="hours-toggle-btn"
                  onClick={() => setHoursOpen((o) => !o)}
                  aria-expanded={hoursOpen}
                >
                  <span>Open today 09:00 am – 06:00 pm</span>
                  <span>{hoursOpen ? '▴' : '▾'}</span>
                </button>
                {hoursOpen && (
                  <div className="hours-panel">
                    {WEEKLY_HOURS.map((item) => (
                      <div key={item.day} className="hours-panel-row">
                        <span>{item.day}</span>
                        <span>{item.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="contact-right-stack">
            <div className="enquiry-card">
              <h3
                className="display-heading"
                style={{ fontSize: '28px', marginBottom: '18px' }}
              >
                Send an Enquiry
              </h3>
              <form onSubmit={handleEnquirySubmit} className="enquiry-grid">
                <div className="form-field">
                  <label htmlFor="enq-name">Name *</label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="enq-email">Email *</label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="enq-phone">Phone</label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 ..."
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="enq-company">Company</label>
                  <input
                    id="enq-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Organization name"
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="enq-message">Message *</label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Product requirements, CAS number, or service enquiry..."
                  />
                </div>
                <div className="form-field full" style={{ marginTop: '4px' }}>
                  <button type="submit" className="btn-primary" disabled={submitting}>
                    {submitting ? 'Sending...' : 'Submit Enquiry'}
                  </button>
                </div>
                <AnimatePresence mode="wait">
                  {submitStatus.text && submitStatus.type === 'success' && (
                    <motion.div
                      key="enquiry-success"
                      className="form-field full enquiry-success-banner"
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: EASE_LUXURY }}
                    >
                      <span className="enquiry-success-icon" aria-hidden="true">
                        <svg viewBox="0 0 28 28" width="26" height="26" fill="none">
                          <motion.circle
                            cx="14"
                            cy="14"
                            r="12"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.45, ease: EASE_LUXURY }}
                          />
                          <motion.path
                            d="M8.5 14.5 L12.2 18.2 L19.5 10.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.38, delay: 0.22, ease: EASE_LUXURY }}
                          />
                        </svg>
                      </span>
                      <div className="enquiry-success-copy">
                        <strong>Thank you — Enquiry Received</strong>
                        <span>{submitStatus.text}</span>
                      </div>
                    </motion.div>
                  )}

                  {submitStatus.text && submitStatus.type === 'error' && (
                    <motion.div
                      key="enquiry-error"
                      className="form-field full enquiry-error-banner"
                      role="alert"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_LUXURY }}
                    >
                      {submitStatus.text}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>

            <div className="map-frame-card">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bhanu+Enclave+Erragadda+Hyderabad+500038"
                target="_blank"
                rel="noreferrer"
                className="map-directions-pill"
              >
                Get Directions
              </a>
              <iframe
                title="Krittik Pharma Location Map"
                src="https://maps.google.com/maps?q=Bhanu%20Enclave,%20Erragadda,%20Hyderabad,%20Telangana%20500038&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
