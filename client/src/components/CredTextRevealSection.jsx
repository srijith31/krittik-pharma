import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PARAGRAPHS = [
  'At Krittik Pharma, every connection begins with trust.',
  'We believe in delivering quality pharmaceutical ingredients, building lasting partnerships, and creating better possibilities for the global pharmaceutical industry.',
  'Quality you can trust. Partnerships that last. Excellence in every connection.',
];

export default function CredTextRevealSection() {
  const sectionRef = useRef(null);
  const blockRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const words = gsap.utils.toArray('.js-cred-word', blockRef.current);
        if (!words.length) return;

        gsap.fromTo(
          words,
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: blockRef.current,
              start: 'top 78%',
              end: 'bottom 44%',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const words = gsap.utils.toArray('.js-cred-word', blockRef.current);
        gsap.set(words, { opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="cred-reveal-section" aria-label="Our Philosophy">
      <div className="container">
        <div ref={blockRef} className="cred-reveal-inner">
          <span className="eyebrow cred-reveal-eyebrow">Our Philosophy</span>
          {PARAGRAPHS.map((paragraph, pIdx) => (
            <p
              key={pIdx}
              className={`cred-reveal-paragraph ${pIdx === 2 ? 'cred-reveal-closing' : ''}`}
            >
              {paragraph.split(' ').map((word, wIdx) => (
                <React.Fragment key={`${pIdx}-${wIdx}`}>
                  <span className="cred-word js-cred-word">{word}</span>
                  {wIdx < paragraph.split(' ').length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
