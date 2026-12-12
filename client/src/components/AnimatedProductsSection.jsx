import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRODUCTS = [
  {
    id: 'apis',
    title: 'Active Pharmaceutical Ingredients',
    description:
      'We specialize in providing high-quality Active Pharmaceutical Ingredients (APIs) to global pharmaceutical companies, ensuring the highest standards in medicinal raw materials. Our robust network with top-tier API manufacturers in India allows us to deliver certified and reliable pharmaceutical ingredients worldwide.',
    image: '/images/api-powder-tablets.png',
    alt: 'Active Pharmaceutical Ingredients',
    to: '/apis-1',
    reverse: false,
    direction: 'ltr',
  },
  {
    id: 'intermediates',
    title: 'Intermediates & Specialty Chemicals',
    description:
      'We are dedicated to supplying top-quality pharmaceutical intermediates to the global market. Our extensive network with premier manufacturers in India ensures that we deliver reliable and certified intermediates, meeting the highest standards for medicinal product development worldwide. trends.',
    image: '/images/intermediates-capsules.png',
    alt: 'Intermediates & Specialty Chemicals',
    to: '/intermediates',
    reverse: true,
    direction: 'rtl',
  },
  {
    id: 'pellets',
    title: 'Pellets',
    description:
      "We provide high-quality specialty chemicals essential for pharmaceutical manufacturing. Additionally, we offer top-tier pharmaceutical pellets designed for controlled-release drug delivery systems. Our commitment ensures reliable and consistent supply to meet the industry's needs. trends.",
    image: '/images/pellets-capsules.png',
    alt: 'Pellets',
    to: '/pellets',
    reverse: false,
    direction: 'ltr',
  },
];

export default function AnimatedProductsSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
          isTablet: '(min-width: 601px) and (max-width: 900px) and (prefers-reduced-motion: no-preference)',
          isMobile: '(max-width: 600px) and (prefers-reduced-motion: no-preference)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, isTablet, reduceMotion } = context.conditions;
          if (reduceMotion) return;

          const distance = isDesktop ? 160 : isTablet ? 90 : 48;
          const rows = gsap.utils.toArray('.js-product-row', sectionRef.current);

          rows.forEach((row) => {
            const media = row.querySelector('.js-product-media');
            const heading = row.querySelector('.js-product-heading');
            const desc = row.querySelector('.js-product-desc');
            const cta = row.querySelector('.js-product-cta');
            const direction = row.dataset.direction === 'rtl' ? 1 : -1;

            if (!media || !heading || !desc || !cta) return;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true,
              },
            });

            // 1. Slide image horizontally and decelerate to final position
            tl.from(media, {
              x: direction * distance,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'transform',
            });

            // 2. Reveal heading, description, and button ONLY AFTER image stops
            tl.from(
              heading,
              {
                y: 18,
                opacity: 0,
                duration: 0.45,
                ease: 'power2.out',
                force3D: true,
                clearProps: 'transform',
              },
              '>'
            )
              .from(
                desc,
                {
                  y: 16,
                  opacity: 0,
                  duration: 0.45,
                  ease: 'power2.out',
                  force3D: true,
                  clearProps: 'transform',
                },
                '-=0.25'
              )
              .from(
                cta,
                {
                  y: 10,
                  opacity: 0,
                  duration: 0.35,
                  ease: 'power2.out',
                  force3D: true,
                  clearProps: 'transform',
                },
                '-=0.2'
              );
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="home-products-section">
      <h2 className="section-heading-dark">Our Products</h2>

      <div className="alternating-rows">
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            data-direction={product.direction}
            className={`alternating-row js-product-row ${product.reverse ? 'reverse' : ''}`}
          >
            <div className="row-media js-product-media">
              <img src={product.image} alt={product.alt} />
            </div>
            <div className="row-text">
              <h3 className="js-product-heading">{product.title}</h3>
              <p className="js-product-desc">{product.description}</p>
              <Link to={product.to} className="pill-btn js-product-cta">
                LEARN MORE
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
