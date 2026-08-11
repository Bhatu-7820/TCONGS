import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Zap, Award, ArrowRight } from 'lucide-react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import MagneticButton from './MagneticButton';
import './About.css';

function CountUp({ end, suffix = '', duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const currentVal = progress * end;
      setCount(currentVal);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <span ref={countRef} className="metric-val font-mono">
      {end % 1 === 0 ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function About({ onOpenContact }) {
  return (
    <section id="about" className="section-padding about-editorial-softgray">
      {/* Section Background Video */}
      <SectionBackgroundVideo
        opacity={0.52}
        overlayBg="rgba(234, 232, 227, 0.48)"
        objectPosition="center center"
        scale={1.08}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="editorial-badge badge-light-theme">
          <span className="badge-dot" />
          <span>ABOUT TCONGS INFOTECH</span>
        </div>

        {/* Hero Editorial Statement */}
        <div className="about-hero-statement">
          <h2 className="statement-title text-light-title">
            WE TURN <span className="text-cobalt">BUSINESS IDEAS</span> INTO SCALABLE DIGITAL PRODUCTS.
          </h2>
        </div>

        {/* Layout: Statement Left + Editorial Photographic Mask Right */}
        <div className="about-editorial-grid">
          {/* Left Column */}
          <div className="about-text-column">
            <h3 className="story-heading text-light-title">Build. Scale. Grow Your Digital Business.</h3>
            <p className="story-paragraph text-light-sub">
              At TCONGS Infotech, we bridge the gap between creative UI/UX design and enterprise software engineering. From modern web applications and native mobile platforms to cloud-native microservices, our team delivers software that drives measurable business growth.
            </p>
            <p className="story-paragraph text-light-sub">
              Headquartered in Mumbai, India, with global delivery capabilities, we follow clear milestones, weekly sprint demos, and complete source code ownership.
            </p>

            <div className="about-metrics-list">
              <div className="metric-row">
                <Zap className="metric-icon" size={20} />
                <div>
                  <CountUp end={100} suffix="+" />
                  <span className="metric-label">Projects Shipped Globally</span>
                </div>
              </div>
              <div className="metric-row">
                <Award className="metric-icon" size={20} />
                <div>
                  <CountUp end={99.8} suffix="%" />
                  <span className="metric-label">Client Satisfaction & SLA</span>
                </div>
              </div>
            </div>

            <MagneticButton
              className="btn-studio btn-studio-primary about-cta"
              onClick={onOpenContact}
            >
              TALK TO OUR ARCHITECTS <ArrowRight size={15} />
            </MagneticButton>
          </div>

          {/* Right Column: Editorial Photographic Card */}
          <div className="about-visual-column">
            <motion.div
              className="about-photo-card"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Engineering Excellence"
                className="about-img"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80';
                }}
              />
              <div className="about-photo-overlay-gradient" />
              <div className="photo-overlay-content">
                <span className="photo-badge font-mono">MUMBAI // GLOBAL DELIVERY</span>
                <h4 className="photo-caption">ENGINEERING EXCELLENCE FOR GLOBAL BRANDS</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
