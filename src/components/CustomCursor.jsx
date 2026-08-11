import React, { useEffect, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [follower, setFollower] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on desktop pointer devices
    const isTouch = window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches;
    if (isTouch) return;

    let raf;
    let targetX = -100;
    let targetY = -100;

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });
    };

    const animateFollower = () => {
      setFollower((prev) => ({
        x: prev.x + (targetX - prev.x) * 0.18,
        y: prev.y + (targetY - prev.y) * 0.18
      }));
      raf = requestAnimationFrame(animateFollower);
    };

    const handleMouseEnter = () => setHovering(true);
    const handleMouseLeave = () => setHovering(false);

    window.addEventListener('mousemove', onMouseMove);
    raf = requestAnimationFrame(animateFollower);

    const bindInteractiveElements = () => {
      document.querySelectorAll('a, button, [data-cursor], input, select, textarea').forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    bindInteractiveElements();

    const observer = new MutationObserver(bindInteractiveElements);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className={`cursor-dot ${hovering ? 'dot-hover' : ''}`} style={{ left: pos.x, top: pos.y }} />
      <div className={`cursor-ring ${hovering ? 'ring-hover' : ''}`} style={{ left: follower.x, top: follower.y }} />
    </>
  );
}
