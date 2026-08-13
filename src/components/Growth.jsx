import React, { useEffect, useState } from 'react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import './Growth.css';

export default function Growth() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const el = document.getElementById('growth-formula-section');
          if (el) {
            const rect = el.getBoundingClientRect();
            const windowH = window.innerHeight;
            const progress = Math.min(Math.max((windowH - rect.top) / (windowH + rect.height), 0), 1);
            setScrollProgress(progress);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const maxShift = isMobile ? 30 : 160;
  const leftShift = (scrollProgress - 0.5) * maxShift;
  const rightShift = (0.5 - scrollProgress) * maxShift;

  return (
    <section id="growth-formula-section" className="section-padding growth-typographic-section">
      {/* Section Background Video: Clearly visible video on neutral light background */}
      <SectionBackgroundVideo
        opacity={0.48}
        overlayBg="rgba(244, 241, 237, 0.52)"
        objectPosition="center center"
        scale={1.05}
      />

      <div className="container growth-container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="editorial-badge badge-light-theme" style={{ marginBottom: '2rem' }}>
          <span className="badge-dot" />
          <span>OUR DIGITAL IMPACT EQUATION</span>
        </div>

        <div className="formula-words-wrapper">
          <div className="formula-line line-left" style={{ transform: `translate3d(${leftShift}px, 0, 0)` }}>
            DESIGN
          </div>
          <div className="formula-line line-operator">*</div>
          <div className="formula-line line-right text-cobalt" style={{ transform: `translate3d(${rightShift}px, 0, 0)` }}>
            TECHNOLOGY
          </div>
          <div className="formula-line line-operator">*</div>
          <div className="formula-line line-left" style={{ transform: `translate3d(${leftShift}px, 0, 0)` }}>
            GROWTH
          </div>
          <div className="formula-line line-operator">=</div>
          <div className="formula-line line-impact">
            DIGITAL IMPACT
          </div>
        </div>
      </div>
    </section>
  );
}
