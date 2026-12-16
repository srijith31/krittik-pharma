import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STATEMENT_BLOCKS = [
  {
    id: 'lead',
    text: 'Every connection begins with trust.',
    className: 'cred-reveal-lead',
  },
  {
    id: 'body',
    text: 'We believe in delivering quality pharmaceutical ingredients, building lasting partnerships, and creating better possibilities for the global pharmaceutical industry.',
    className: 'cred-reveal-body',
  },
  {
    id: 'closing',
    text: 'Quality you can trust. Partnerships that last. Excellence in every connection.',
    className: 'cred-reveal-closing',
  },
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
          { opacity: 0.36 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: blockRef.current,
              start: 'top 80%',
              end: 'bottom 38%',
              scrub: 0.75,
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
          {STATEMENT_BLOCKS.map((block) => {
            const words = block.text.split(' ');
            return (
              <React.Fragment key={block.id}>
                {block.id === 'closing' && (
                  <div className="cred-reveal-divider" aria-hidden="true" />
                )}
                <p className={block.className}>
                  {words.map((word, wIdx) => (
                    <React.Fragment key={`${block.id}-${wIdx}`}>
                      <span className="cred-word js-cred-word">{word}</span>
                      {wIdx < words.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  ))}
                </p>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
