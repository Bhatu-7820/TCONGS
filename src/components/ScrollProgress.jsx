import React, { useState, useEffect } from 'react';
import './ScrollProgress.css';

export default function ScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollPercent(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-progress-bar-container">
      <div
        className="scroll-progress-bar-fill"
        style={{ width: `${scrollPercent}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollPercent)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Page scroll progress"
      />
    </div>
  );
}
