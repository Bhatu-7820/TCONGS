import React, { useEffect, useState } from 'react';
import './TypographicScrollBanner.css';

export default function TypographicScrollBanner() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('scroll-statement-section');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll ratio relative to viewport
      const progress = Math.min(Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftShift = (scrollProgress - 0.5) * 120;
  const rightShift = (0.5 - scrollProgress) * 120;

  return (
    <section id="scroll-statement-section" className="typographic-scroll-section">
      <div className="container scroll-statement-container">
        <div 
          className="scroll-line line-left"
          style={{ transform: `translate3d(${leftShift}px, 0, 0)` }}
        >
          GOOD
        </div>

        <div 
          className="scroll-line line-right text-gradient"
          style={{ transform: `translate3d(${rightShift}px, 0, 0)` }}
        >
          TECHNOLOGY
        </div>

        <div 
          className="scroll-line line-left"
          style={{ transform: `translate3d(${leftShift}px, 0, 0)` }}
        >
          SHOULD FEEL
        </div>

        <div className="scroll-line line-center text-accent-highlight">
          SIMPLE.
        </div>
      </div>
    </section>
  );
}
