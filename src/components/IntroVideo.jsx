import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TcongsLogo from './TcongsLogo';
import './IntroVideo.css';

// Set to false so intro plays once per session, skipping on subsequent page reloads!
export const DEV_FORCE_INTRO = false;

export default function IntroVideo({ onComplete }) {
  // States: 'video' | 'logo' | 'fade-out' | 'done'
  const [phase, setPhase] = useState('video');
  const [shouldSkip, setShouldSkip] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // 1. Accessibility Check
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 2. Session Storage Check
    const hasSeenIntro = sessionStorage.getItem('tcongs-intro-seen');

    if (prefersReduced || (hasSeenIntro && !DEV_FORCE_INTRO)) {
      setShouldSkip(true);
      setPhase('done');
      onComplete?.();
      return;
    }

    // Lock Body Scroll during video intro
    document.body.style.overflow = 'hidden';

    // Try explicit play call on mount
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // If browser blocks autoplay, fallback smoothly to logo phase
        handleVideoEnd();
      });
    }

    // Fallback safety timer
    const fallbackTimer = setTimeout(() => {
      if (phase === 'video') {
        handleVideoEnd();
      }
    }, 12000);

    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = '';
    };
  }, []);

  const handleVideoEnd = () => {
    if (phase !== 'video' && phase !== 'logo') return;
    setPhase('logo');

    // Logo reveal phase lasts ~1.2s before transitioning to homepage
    setTimeout(() => {
      setPhase('fade-out');
      setTimeout(() => {
        setPhase('done');
        sessionStorage.setItem('tcongs-intro-seen', 'true');
        document.body.style.overflow = '';
        onComplete?.();
      }, 500);
    }, 1200);
  };

  const handleVideoError = () => {
    handleVideoEnd();
  };

  if (shouldSkip || phase === 'done') {
    return null;
  }

  return (
    <AnimatePresence>
      <div className={`intro-video-overlay ${phase === 'fade-out' ? 'overlay-fade-out' : ''}`}>
        {/* Step 1: MP4 Metal Door Video */}
        {phase === 'video' && (
          <motion.div
            className="video-container"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              onError={handleVideoError}
              className="intro-mp4-video"
            >
              <source src="/intro.mp4" type="video/mp4" />
            </video>
          </motion.div>
        )}

        {/* Step 2: TCONGS Brand Logo Reveal */}
        {(phase === 'logo' || phase === 'fade-out') && (
          <motion.div
            className="logo-reveal-container"
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={
              phase === 'fade-out'
                ? { opacity: 0, scale: 1.03, y: 0 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="logo-glow-wrapper">
              <TcongsLogo size="large" />
              <div className="logo-blue-sweep" />
            </div>
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
}
