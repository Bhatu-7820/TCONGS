import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TcongsLogo from './TcongsLogo';
import './BoyRunnerLoader.css';

// Set to true to force intro play on every reload during development
export const DEV_FORCE_LOADER = true;

export default function BoyRunnerLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('running'); // 'running' | 'opening' | 'entering' | 'done'
  const [shouldSkip, setShouldSkip] = useState(false);

  useEffect(() => {
    // Check reduced motion or session storage
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasSeenLoader = sessionStorage.getItem('tcongs-loader-seen');

    if (prefersReduced || (hasSeenLoader && !DEV_FORCE_LOADER)) {
      setShouldSkip(true);
      setPhase('done');
      onComplete?.();
      return;
    }

    // Lock scroll while loader is active
    document.body.style.overflow = 'hidden';

    // Animate progress from 0 to 100 over ~2.8 seconds
    const duration = 2800; // ms
    const intervalTime = 30;
    const increment = (100 / (duration / intervalTime));

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + increment + (Math.random() * 0.4));
      });
    }, intervalTime);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, []);

  // Handle phase changes based on progress
  useEffect(() => {
    if (progress >= 100 && phase === 'running') {
      // Reached door -> start opening door phase
      setPhase('opening');

      // After door opens (800ms), boy enters door
      const enterTimer = setTimeout(() => {
        setPhase('entering');

        // After entering (700ms), complete and fade out loader
        const finishTimer = setTimeout(() => {
          setPhase('done');
          sessionStorage.setItem('tcongs-loader-seen', 'true');
          document.body.style.overflow = '';
          onComplete?.();
        }, 700);

        return () => clearTimeout(finishTimer);
      }, 800);

      return () => clearTimeout(enterTimer);
    }
  }, [progress, phase, onComplete]);

  const handleSkip = () => {
    setPhase('done');
    sessionStorage.setItem('tcongs-loader-seen', 'true');
    document.body.style.overflow = '';
    onComplete?.();
  };

  if (shouldSkip || phase === 'done') {
    return null;
  }

  const roundedProgress = Math.floor(progress);

  return (
    <AnimatePresence>
      <motion.div
        className={`boy-runner-overlay ${phase === 'entering' ? 'phase-entering' : ''}`}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Ambient Grid & Glow background */}
        <div className="loader-bg-glow" />
        <div className="loader-grid-pattern" />

        {/* Top Header Logo */}
        <div className="loader-header">
          <TcongsLogo size="medium" />
          <span className="loader-tagline">INITIATING DIGITAL ECOSYSTEM</span>
        </div>

        {/* Center Running Line & Boy Container */}
        <div className="runner-stage">
          {/* Main Track Container */}
          <div className="runner-track-wrapper">
            {/* Background Line Track */}
            <div className="track-line-bg" />

            {/* Glowing Active Progress Line */}
            <div
              className="track-line-fill"
              style={{ width: `${Math.min(100, progress)}%` }}
            >
              <div className="track-line-spark" />
            </div>

            {/* Percentage Display above running boy */}
            <div
              className="runner-progress-badge"
              style={{ left: `${Math.min(88, Math.max(4, progress))}%` }}
            >
              <span className="badge-num">{roundedProgress}%</span>
              <span className="badge-label">LOADING</span>
            </div>

            {/* Small Boy Character */}
            <div
              className={`boy-character-wrapper ${phase !== 'running' ? 'boy-at-door' : ''}`}
              style={{ left: `${Math.min(86, progress)}%` }}
            >
              <svg
                viewBox="0 0 100 120"
                className={`boy-svg ${phase === 'running' ? 'is-running' : 'is-opening-door'}`}
                width="70"
                height="84"
              >
                <defs>
                  <linearGradient id="boyShirt" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                  <linearGradient id="boyPants" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>
                  <filter id="boyGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#3b82f6" floodOpacity="0.4" />
                  </filter>
                </defs>

                <g filter="url(#boyGlow)">
                  {/* Shadow beneath boy */}
                  <ellipse cx="50" cy="112" rx="20" ry="4" fill="rgba(0, 240, 255, 0.25)" className="boy-shadow" />

                  {/* Left Leg (Back Leg) */}
                  <g className="boy-leg boy-leg-left">
                    <rect x="42" y="70" width="8" height="24" rx="4" fill="#0F172A" />
                    {/* Shoe */}
                    <rect x="40" y="90" width="14" height="7" rx="3" fill="#00F0FF" />
                  </g>

                  {/* Right Leg (Front Leg) */}
                  <g className="boy-leg boy-leg-right">
                    <rect x="50" y="70" width="8" height="24" rx="4" fill="#1E293B" />
                    {/* Shoe */}
                    <rect x="48" y="90" width="14" height="7" rx="3" fill="#60A5FA" />
                  </g>

                  {/* Torso / Shirt */}
                  <g className="boy-torso">
                    <rect x="36" y="42" width="28" height="32" rx="8" fill="url(#boyShirt)" />
                    {/* Shirt Collar detail */}
                    <path d="M 44 42 L 50 48 L 56 42" fill="none" stroke="#60A5FA" strokeWidth="2" />
                  </g>

                  {/* Left Arm */}
                  <g className="boy-arm boy-arm-left">
                    <rect x="30" y="44" width="7" height="22" rx="3.5" fill="#FDBA74" />
                  </g>

                  {/* Head & Hair */}
                  <g className="boy-head">
                    {/* Skin Face */}
                    <circle cx="50" cy="28" r="14" fill="#FDBA74" />
                    {/* Cool Boy Hair */}
                    <path d="M 34 26 C 34 14 42 12 50 12 C 58 12 66 14 66 24 C 64 20 60 18 52 18 C 44 18 38 22 34 26 Z" fill="#331A00" />
                    <path d="M 48 10 C 53 6 60 10 63 15 C 57 14 52 12 48 10 Z" fill="#4A2500" />
                    {/* Eye & Smile */}
                    <circle cx="56" cy="27" r="2" fill="#1E293B" />
                    <path d="M 54 33 Q 57 36 60 33" fill="none" stroke="#9A3412" strokeWidth="1.5" strokeLinecap="round" />
                  </g>

                  {/* Right Arm */}
                  <g className="boy-arm boy-arm-right">
                    <rect x="62" y="44" width="7" height="22" rx="3.5" fill="#FDBA74" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Door / Gateway at the End of the Line */}
            <div className={`door-gateway-wrapper ${phase === 'opening' || phase === 'entering' ? 'is-open' : ''}`}>
              <div className="door-frame">
                {/* Light Beam bursting through door */}
                <div className="door-light-beam" />

                {/* Left Door Panel */}
                <div className="door-panel door-panel-left">
                  <div className="door-glass-line" />
                </div>

                {/* Right Door Panel */}
                <div className="door-panel door-panel-right">
                  <div className="door-handle" />
                  <div className="door-glass-line" />
                </div>

                {/* Door Header Badge */}
                <div className="door-badge">
                  <span className="door-badge-dot" />
                  ENTRANCE
                </div>
              </div>
            </div>
          </div>

          {/* Status Message Footer */}
          <div className="runner-status-text">
            {phase === 'running' && (
              <p>Preparing digital assets & interactive canvas...</p>
            )}
            {phase === 'opening' && (
              <p className="highlight-text">Unlocking TCONGS Infotech Portal...</p>
            )}
            {phase === 'entering' && (
              <p className="highlight-text">Welcome to TCONGS Infotech!</p>
            )}
          </div>
        </div>

        {/* Quick Skip button */}
        <button className="loader-skip-btn" onClick={handleSkip}>
          Skip Intro ➔
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
