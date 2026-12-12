import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_LUXURY } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/#contact' },
];

export function KrittikLogo({ light = false }) {
  const wordColor = light ? '#F7F4ED' : '#007A74';
  const subColor = light ? 'rgba(247, 244, 237, 0.88)' : '#2E2622';
  const leftShapeColor = light ? '#F7F4ED' : '#00807A';
  const wingColor = '#E2A420';
  const dotColor = '#EA5B25';

  return (
    <Link to="/" className="brand-mark" aria-label="Krittik Pharma Private Limited Home">
      <svg
        width="44"
        height="46"
        viewBox="0 0 80 86"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Top orange circle */}
        <circle cx="31" cy="14" r="6.5" fill={dotColor} />
        {/* Tiny arcing stars */}
        <path
          d="M41 11L42.1 13.6L44.8 13.8L42.7 15.5L43.4 18.2L41 16.7L38.6 18.2L39.3 15.5L37.2 13.8L39.9 13.6Z"
          fill={wingColor}
        />
        <path
          d="M40.5 21L41.2 22.7L43 22.8L41.6 24L42 25.8L40.5 24.8L39 25.8L39.4 24L38 22.8L39.8 22.7Z"
          fill={wingColor}
        />
        <path
          d="M36 25.5L36.5 26.8L37.9 26.9L36.8 27.8L37.2 29.2L36 28.4L34.8 29.2L35.2 27.8L34.1 26.9L35.5 26.8Z"
          fill={wingColor}
        />
        <path
          d="M30.5 27.5L30.9 28.5L32 28.6L31.1 29.3L31.4 30.4L30.5 29.8L29.6 30.4L29.9 29.3L29 28.6L30.1 28.5Z"
          fill={wingColor}
        />
        {/* Left notched pillar */}
        <path
          d="M6 27H29C31.2 27 32.3 29.6 30.8 31.2L22.5 40.5C21.2 42 21.2 44.2 22.4 45.8L34 61.5C35.4 63.4 34 66 31.6 66H6V27Z"
          fill={leftShapeColor}
        />
        {/* Right curved golden wing */}
        <path
          d="M35 28.5C50.5 28.5 62 38.2 62 50C62 61.8 50.5 70 35 70C32.5 70 31.2 67 32.9 65.1L42.8 54.4C44.8 52.2 44.8 48.8 42.8 46.6L33.1 33.4C31.7 31.5 32.8 28.5 35 28.5Z"
          fill={wingColor}
        />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '30px',
            fontWeight: 700,
            color: wordColor,
            letterSpacing: '0.01em',
            lineHeight: 0.92,
            transition: 'color 0.3s ease',
          }}
        >
          Krittik
        </span>
        <span
          style={{
            display: 'block',
            height: '1px',
            width: '100%',
            backgroundColor: wingColor,
            margin: '4px 0 4px',
          }}
        />
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '8.5px',
            fontWeight: 600,
            color: subColor,
            letterSpacing: '1.8px',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            transition: 'color 0.3s ease',
          }}
        >
          PHARMA PRIVATE LIMITED
        </span>
      </div>
    </Link>
  );
}

export function FloatingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const hasDarkHero =
    location.pathname === '/' ||
    location.pathname === '/about-us' ||
    location.pathname === '/services';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const useSolidHeader = scrolled || !hasDarkHero;

  const handleNavClick = (e, item) => {
    if (item.to === '/#contact') {
      e.preventDefault();
      setDrawerOpen(false);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className={`floating-header ${useSolidHeader ? 'scrolled' : 'over-hero'}`}>
        <div className="container header-row">
          <KrittikLogo light={!useSolidHeader} />

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) =>
              item.to === '/#contact' ? (
                <a
                  key={item.label}
                  href="/#contact"
                  className="nav-item-link"
                  onClick={(e) => handleNavClick(e, item)}
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <button
            type="button"
            className="mobile-toggle-btn"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: EASE_LUXURY }}
          >
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setDrawerOpen(false)}
            >
              Close
            </button>
            <motion.nav
              className="mobile-drawer-links"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
            >
              {NAV_ITEMS.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_LUXURY } },
                  }}
                >
                  {item.to === '/#contact' ? (
                    <a
                      href="/#contact"
                      className="mobile-drawer-link"
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="mobile-drawer-link"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function LuxuryFooter() {
  return (
    <footer className="luxury-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <KrittikLogo light />
            <p
              style={{
                marginTop: '18px',
                fontSize: '14px',
                color: 'rgba(247, 244, 237, 0.72)',
                maxWidth: '320px',
                lineHeight: 1.7,
              }}
            >
              Delivering trusted pharmaceutical sourcing, trading, manufacturing coordination, and
              global supply solutions across APIs, intermediates, specialty chemicals, and pellets.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links-list">
              <Link to="/">Home</Link>
              <Link to="/about-us">About Us</Link>
              <Link to="/products">Products</Link>
              <Link to="/services">Services</Link>
              <Link to="/#contact">Contact</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Portfolio &amp; Services</div>
            <div className="footer-links-list">
              <Link to="/apis-1">Active Pharmaceutical Ingredients</Link>
              <Link to="/intermediates">Intermediates &amp; Specialty Chemicals</Link>
              <Link to="/pellets">Pellets &amp; Combinations</Link>
              <Link to="/services">Contract Manufacturing</Link>
              <Link to="/services">Export, Import &amp; P-to-P</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-links-list">
              <a href="mailto:sales@krittikpharma.com">sales@krittikpharma.com</a>
              <a href="tel:+919502913132">+91 9502913132</a>
              <span style={{ color: 'rgba(247, 244, 237, 0.68)', lineHeight: 1.6 }}>
                205, 2nd floor, Bhanu enclave, Near ESI Metro Station, Erragadda, Hyderabad,
                Telangana, 500038
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            Copyright &copy; 2026 Krittik Pharma - All Rights Reserved. &middot; Developed by Mendwave
            Technologies
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Krittik Pharma on LinkedIn"
            >
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <FloatingHeader />
      <main style={{ flex: 1 }}>{children}</main>
      <LuxuryFooter />
    </div>
  );
}
