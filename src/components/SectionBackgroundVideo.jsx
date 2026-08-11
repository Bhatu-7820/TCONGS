import React, { useEffect, useRef } from 'react';
import './SectionBackgroundVideo.css';

export default function SectionBackgroundVideo({
  opacity = 0.25,
  overlayBg = 'rgba(10, 13, 18, 0.85)',
  objectPosition = 'center center',
  scale = 1.05
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // IntersectionObserver to pause playback when section is outside viewport for maximum performance
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="section-video-wrapper">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="section-bg-video"
        style={{
          opacity,
          objectPosition,
          transform: `scale(${scale})`
        }}
      >
        <source src="/section-bg.mp4" type="video/mp4" />
      </video>

      <div
        className="section-bg-overlay"
        style={{ background: overlayBg }}
      />
    </div>
  );
}
