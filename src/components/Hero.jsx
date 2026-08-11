import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Atom, Code2, Figma, TrendingUp, Sparkles, Calendar, Terminal, Cpu, Globe } from 'lucide-react';
import MagneticButton from './MagneticButton';
import './Hero.css';

export default function Hero({ onOpenContact }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    setMousePos({
      x: (e.clientX - cx) / 60,
      y: (e.clientY - cy) / 60
    });
  };

  const scrollToServices = (e) => {
    e.preventDefault();
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section" onMouseMove={handleMouseMove}>
      {/* Layer 1: Uploaded Background MP4 Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-bg-video"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Layer 2: Dark Translucent Overlay */}
      <div className="hero-video-overlay" />

      {/* Layer 3 & 4: Hero Content Container */}
      <div className="container hero-container">
        {/* Left Column: Headline, Trusted Bar & Actions */}
        <div className="hero-text-col">
          {/* Top Trusted Bar matching User Shared Image */}
          <motion.div
            className="hero-trusted-bar"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="trusted-shield-icon"><ShieldCheck size={15} /></div>
            <span className="trusted-text">Trusted by businesses worldwide to build scalable digital solutions</span>
            <div className="trusted-icons-group">
              <span className="trusted-icon-chip" title="React & Next.js"><Atom size={12} /></span>
              <span className="trusted-icon-chip" title="Engineering"><Code2 size={12} /></span>
              <span className="trusted-icon-chip" title="Figma UI/UX"><Figma size={12} /></span>
              <span className="trusted-icon-chip" title="Growth Analytics"><TrendingUp size={12} /></span>
              <span className="trusted-icon-chip" title="Cloud Systems"><Sparkles size={12} /></span>
            </div>
          </motion.div>

          <h1 className="hero-title">
            <motion.span
              className="title-row text-cobalt-accent"
              initial={{ clipPath: 'inset(100% 0 0 0)', y: 20 }}
              animate={{ clipPath: 'inset(0% 0 0 0)', y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              SMART DIGITAL
            </motion.span>
            <motion.span
              className="title-row"
              initial={{ clipPath: 'inset(100% 0 0 0)', y: 20 }}
              animate={{ clipPath: 'inset(0% 0 0 0)', y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              SOLUTIONS FOR MODERN
            </motion.span>
            <motion.span
              className="title-row"
              initial={{ clipPath: 'inset(100% 0 0 0)', y: 20 }}
              animate={{ clipPath: 'inset(0% 0 0 0)', y: 0 }}
              transition={{ duration: 0.7, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
            >
              BUSINESSES
            </motion.span>
          </h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            We Help Brands Grow With <span className="text-cobalt font-semibold">Web, Apps & Marketing</span> Solutions Across The Globe.
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
          >
            <MagneticButton
              className="btn-studio btn-studio-primary"
              onClick={onOpenContact}
            >
              <Calendar size={16} /> Schedule Meeting
            </MagneticButton>

            <MagneticButton
              className="btn-studio btn-studio-outline-dark"
              onClick={scrollToServices}
            >
              Services
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Restrained Abstract Environment Panel */}
        <div className="hero-visual-col">
          <div className="hero-visual-canvas">
            {/* Real Online Technology Image */}
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
              alt="Digital Product Architecture"
              className="hero-canvas-bg-img"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80';
              }}
            />
            <div className="hero-canvas-overlay" />

            {/* Parallax Layer 1: Background HUD Lines */}
            <motion.div
              className="parallax-layer layer-back"
              style={{
                transform: `translate3d(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px, 0)`
              }}
            >
              <div className="hud-coord coord-tl">LOC: MUMBAI_HQ</div>
              <div className="hud-coord coord-tr">ENGINE: V2026</div>
              <div className="hud-coord coord-bl">SECURITY: TLS_1.3</div>
              <div className="hud-coord coord-br">STATUS: ACTIVE</div>
            </motion.div>

            {/* Parallax Layer 2: Core Object */}
            <motion.div
              className="parallax-layer layer-mid"
              style={{
                transform: `translate3d(${mousePos.x * 0.6}px, ${mousePos.y * 0.6}px, 0)`
              }}
            >
              <div className="hero-core-object">
                <div className="core-inner-box">
                  <Terminal size={22} className="core-icon" />
                  <span className="core-title">TCONGS.ENGINE</span>
                  <span className="core-sub">AGILE ARCHITECTURE</span>
                </div>
              </div>
            </motion.div>

            {/* Parallax Layer 3: Tech Tags */}
            <motion.div
              className="parallax-layer layer-front"
              style={{
                transform: `translate3d(${mousePos.x * 1.1}px, ${mousePos.y * 1.1}px, 0)`
              }}
            >
              <div className="tech-tag tag-1"><Globe size={12} /> WEB PLATFORMS</div>
              <div className="tech-tag tag-2"><Cpu size={12} /> MOBILE APPS</div>
              <div className="tech-tag tag-3"><Code2 size={12} /> SAAS & CLOUD</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
