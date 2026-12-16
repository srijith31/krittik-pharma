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
  const titleColor = light ? '#34C0B8' : '#00807A';
  const subColor = light ? '#F7F4ED' : '#2E2622';
  const lineColor = '#E2A420';

  return (
    <Link
      to="/"
      className="brand-mark"
      aria-label="Krittik Pharma Private Limited Home"
      style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}
    >
      <img
        src="/images/krittik-emblem.png"
        alt="Krittik Pharma emblem"
        style={{
          height: '46px',
          width: 'auto',
          objectFit: 'contain',
          filter: light ? 'brightness(1.18) drop-shadow(0 2px 8px rgba(0, 0, 0, 0.35))' : 'none',
          transition: 'filter 0.3s ease',
          flexShrink: 0,
        }}
      />
      <div style={{ display: 'inline-flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '31px',
            fontWeight: 700,
            color: titleColor,
            letterSpacing: '0.01em',
            lineHeight: 0.9,
            transition: 'color 0.3s ease',
          }}
        >
          Krittik
        </span>
        <span
          style={{
            display: 'block',
            height: '1.5px',
            width: '100%',
            backgroundColor: lineColor,
            margin: '4px 0 4px',
          }}
        />
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '12px',
            fontWeight: 700,
            color: subColor,
            letterSpacing: '0.9px',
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
