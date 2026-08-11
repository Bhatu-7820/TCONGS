import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Layout, Code2, ShieldCheck, Rocket } from 'lucide-react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import './Process.css';

const processSteps = [
  {
    step: '01',
    phase: 'DISCOVER',
    icon: Search,
    title: 'Discovery & Requirements Gathering',
    subtitle: 'Business & Market Analysis',
    desc: 'We map out your business objectives, target audience requirements, competitor benchmarks, and technical scope to build a bulletproof project roadmap.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80'
  },
  {
    step: '02',
    phase: 'DEFINE',
    icon: Compass,
    title: 'Architecture & System Specification',
    subtitle: 'Strategy & Architecture',
    desc: 'Our engineering architects specify system data models, API endpoints, microservice boundaries, and cloud hosting infrastructure prior to writing code.',
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=1000&q=80'
  },
  {
    step: '03',
    phase: 'DESIGN',
    icon: Layout,
    title: 'Figma UI/UX & Wireframe Design',
    subtitle: 'UI/UX & Branding Systems',
    desc: 'We construct user journeys, high-fidelity wireframes, pixel-perfect design systems, and interactive prototypes for desktop and mobile viewports.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    step: '04',
    phase: 'BUILD',
    icon: Code2,
    title: 'Agile Full-Stack Engineering',
    subtitle: 'Web & App Development',
    desc: 'Our developers build clean modular code with React, Flutter, Node.js, and API integrations supported by weekly sprint demos and Git commits.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    step: '05',
    phase: 'REFINE',
    icon: ShieldCheck,
    title: 'Quality Engineering & Security Audit',
    subtitle: 'Quality Assurance & Testing',
    desc: 'Rigorous automated unit testing, semantic accessibility checks, cross-browser responsiveness, security vulnerability scans, and performance optimization.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80'
  },
  {
    step: '06',
    phase: 'LAUNCH',
    icon: Rocket,
    title: 'Deployment & Continuous Growth',
    subtitle: 'Deployment & Growth Marketing',
    desc: 'Zero-downtime production deployment, SSL setup, performance monitoring, technical handoff with 100% source code ownership, and ongoing SLA maintenance.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80'
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);

  // 1. Preload image URLs on mount for instant switching
  useEffect(() => {
    processSteps.forEach((step) => {
      const img = new Image();
      img.src = step.image;
    });
  }, []);

  // 2. Deterministic viewport center-distance scroll calculation
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const targetCenter = windowHeight * 0.42;

      let closestIdx = 0;
      let minDistance = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(elementCenter - targetCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveStep((prev) => (prev !== closestIdx ? closestIdx : prev));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStep = (idx) => {
    setActiveStep(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeProcess = processSteps[activeStep] || processSteps[0];

  return (
    <section id="process" className="section-padding process-editorial-white">
      {/* Section Background Video */}
      <SectionBackgroundVideo
        opacity={0.45}
        overlayBg="rgba(255, 255, 255, 0.55)"
        objectPosition="center bottom"
        scale={1.04}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div className="editorial-header">
          <div className="editorial-badge badge-light-theme">
            <span className="badge-dot" />
            <span>OUR METHODOLOGY</span>
          </div>
          <h2 className="title-large text-light-title">HOW WE WORK.</h2>
          <p className="description text-light-sub">
            A scroll-driven 6-phase engineering workflow delivering predictable, high-quality digital products on schedule.
          </p>
        </div>

        {/* Scroll-Driven Storytelling Layout Grid */}
        <div className="process-story-grid">
          {/* Left Column: Vertical Timeline & Process Steps */}
          <div className="process-timeline-col">
            <div className="vertical-timeline-wrapper">
              {/* Dynamic Accent Line */}
              <div className="timeline-line-track">
                <div
                  className="timeline-line-active"
                  style={{ height: `${((activeStep + 1) / processSteps.length) * 100}%` }}
                />
              </div>

              <div className="timeline-steps-list">
                {processSteps.map((s, idx) => {
                  const Icon = s.icon;
                  const isActive = activeStep === idx;

                  return (
                    <div
                      key={s.step}
                      ref={(el) => (stepRefs.current[idx] = el)}
                      className={`timeline-step-card ${isActive ? 'active' : ''}`}
                      onClick={() => scrollToStep(idx)}
                    >
                      <div className="step-marker">
                        <div className="step-marker-inner">
                          <Icon size={20} />
                        </div>
                      </div>

                      <div className="step-content">
                        <div className="step-tag-row">
                          <span className="step-num font-mono">PHASE {s.step}</span>
                          <span className="step-phase-name">{s.phase}</span>
                        </div>
                        <h3 className="step-title">{s.title}</h3>
                        <p className="step-subtitle-tag">{s.subtitle}</p>
                        <p className="step-desc">{s.desc}</p>

                        {/* Mobile-Only Inlined Image */}
                        <div className="mobile-step-visual">
                          <div className="process-image-card mobile-img-card">
                            <img
                              src={s.image}
                              alt={s.title}
                              className="process-step-img"
                              loading="lazy"
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80';
                              }}
                            />
                            <div className="process-img-overlay-info">
                              <span className="font-mono img-step-tag">PHASE {s.step} // {s.phase}</span>
                              <h4 className="img-step-title">{s.title}</h4>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Desktop Sticky Image Track */}
          <div className="process-sticky-visual-col">
            <div className="sticky-visual-wrapper">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="process-image-card desktop-img-card"
                >
                  <img
                    src={activeProcess.image}
                    alt={activeProcess.title}
                    className="process-step-img"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80';
                    }}
                  />
                  <div className="process-img-overlay-info">
                    <span className="font-mono img-step-tag">PHASE {activeProcess.step} // {activeProcess.phase}</span>
                    <h4 className="img-step-title">{activeProcess.title}</h4>
                    <p className="img-step-subtitle">{activeProcess.subtitle}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
