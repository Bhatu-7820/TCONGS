import React, { useEffect, useState } from 'react';
import './ScrollText.css';

export default function ScrollText() {
  const [scrollX, setScrollX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('scroll-text-banner');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const progress = Math.min(Math.max((windowH - rect.top) / (windowH + rect.height), 0), 1);
      setScrollX((progress - 0.5) * 200);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="scroll-text-banner" className="scroll-text-section">
      <div className="scroll-text-track">
        <div
          className="scroll-text-content"
          style={{ transform: `translate3d(${scrollX}px, 0, 0)` }}
        >
          <span className="st-item">DESIGN</span>
          <span className="st-dot">•</span>
          <span className="st-item text-gradient-electric">BUILD</span>
          <span className="st-dot">•</span>
          <span className="st-item">GROW</span>
          <span className="st-dot">•</span>
          <span className="st-item">DESIGN</span>
          <span className="st-dot">•</span>
          <span className="st-item text-gradient-electric">BUILD</span>
          <span className="st-dot">•</span>
          <span className="st-item">GROW</span>
        </div>
      </div>
    </section>
  );
}
