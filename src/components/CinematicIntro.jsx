import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CinematicIntro.css';

export default function CinematicIntro({ onComplete }) {
  const [phase, setPhase] = useState('doors-enter'); // 'doors-enter' | 'collision' | 'orb-appear' | 'orb-spin' | 'orb-expand' | 'complete'
  const [shouldSkip, setShouldSkip] = useState(false);

  useEffect(() => {
    // Check reduced motion preference or session storage
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasSeenIntro = sessionStorage.getItem('tcongs_intro_seen');

    if (prefersReducedMotion || hasSeenIntro) {
      setShouldSkip(true);
      setPhase('complete');
      onComplete?.();
      return;
    }

    // Sequence Timing
    // 0.0s - Doors Enter & Move to Center
    // 0.6s - Collision & Flash Burst
    // 0.9s - Blue Orb Appears (10px -> 70px)
    // 1.4s - Orb Concentric Rings Spin
    // 1.9s - Orb Rapid Expansion Radial Mask
    // 2.4s - Complete & Remove Intro Screen
    
    const tCollision = setTimeout(() => setPhase('collision'), 650);
    const tOrb = setTimeout(() => setPhase('orb-appear'), 950);
    const tSpin = setTimeout(() => setPhase('orb-spin'), 1400);
    const tExpand = setTimeout(() => setPhase('orb-expand'), 1900);
    const tDone = setTimeout(() => {
      setPhase('complete');
      sessionStorage.setItem('tcongs_intro_seen', 'true');
      onComplete?.();
    }, 2450);

    return () => {
      clearTimeout(tCollision);
      clearTimeout(tOrb);
      clearTimeout(tSpin);
      clearTimeout(tExpand);
      clearTimeout(tDone);
    };
  }, [onComplete]);

  if (shouldSkip || phase === 'complete') {
    return null;
  }

  return (
    <AnimatePresence>
      <div className={`cinematic-intro-overlay phase-${phase}`}>
        {/* Collision Flash Effect */}
        {phase === 'collision' && (
          <motion.div
            className="collision-flash-burst"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.8, 2.5] }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        )}

        {/* Left Architectural Door */}
        <motion.div
          className={`intro-door door-left ${phase === 'collision' ? 'impact-shake' : ''}`}
          initial={{ x: '-100%' }}
          animate={
            phase === 'orb-expand'
              ? { x: '-110%', opacity: 0 }
              : { x: '0%' }
          }
          transition={{
            duration: phase === 'orb-expand' ? 0.45 : 0.65,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <div className="door-panel-texture" />
          <div className="door-edge-light edge-right" />
          <div className="door-grid-lines" />
          
          <div className="door-brand-watermark">
            <span className="wm-text">TCONGS</span>
            <span className="wm-code">SYS.01 // LEFT_PANEL</span>
          </div>
        </motion.div>

        {/* Right Architectural Door */}
        <motion.div
          className={`intro-door door-right ${phase === 'collision' ? 'impact-shake' : ''}`}
          initial={{ x: '100%' }}
          animate={
            phase === 'orb-expand'
              ? { x: '110%', opacity: 0 }
              : { x: '0%' }
          }
          transition={{
            duration: phase === 'orb-expand' ? 0.45 : 0.65,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <div className="door-panel-texture" />
          <div className="door-edge-light edge-left" />
          <div className="door-grid-lines" />
          
          <div className="door-brand-watermark">
            <span className="wm-text">INFOTECH</span>
            <span className="wm-code">SYS.02 // RIGHT_PANEL</span>
          </div>
        </motion.div>

        {/* Electric Blue Orb & Rotating Rings Center Experience */}
        {(phase === 'orb-appear' || phase === 'orb-spin' || phase === 'orb-expand') && (
          <div className="center-orb-wrapper">
            {/* Concentric Rotating Rings */}
            <motion.div
              className="orb-ring ring-outer"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="orb-ring ring-mid"
              animate={{ rotate: -360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="orb-ring ring-inner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />

            {/* Core Electric Blue Orb */}
            <motion.div
              className="core-electric-orb"
              initial={{ scale: 0.1, opacity: 0 }}
              animate={
                phase === 'orb-expand'
                  ? { scale: 45, opacity: 0 }
                  : { scale: [0.1, 0.4, 1], opacity: 1 }
              }
              transition={
                phase === 'orb-expand'
                  ? { duration: 0.55, ease: [0.7, 0, 0.84, 0] }
                  : { duration: 0.4, ease: 'easeOut' }
              }
            >
              <div className="orb-inner-glow" />
              <div className="orb-particle-aura" />
            </motion.div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
