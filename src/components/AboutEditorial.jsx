import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Zap, Users } from 'lucide-react';
import './AboutEditorial.css';

export default function AboutEditorial({ onOpenContact }) {
  return (
    <section id="about" className="section-padding about-editorial-section">
      <div className="container">
        {/* Eyebrow */}
        <div className="about-eyebrow-box">
          <span className="badge badge-dark">ABOUT TCONGS INFOTECH</span>
        </div>

        {/* Large Editorial Statement */}
        <div className="about-hero-statement">
          <h2 className="statement-title">
            WE TURN<br />
            <span className="text-accent">BUSINESS IDEAS</span><br />
            INTO SCALABLE<br />
            DIGITAL PRODUCTS.
          </h2>
        </div>

        {/* Editorial Subcontent */}
        <div className="about-grid-layout">
          <div className="about-story-col">
            <h3 className="story-heading">Build. Scale. Grow Your Digital Business.</h3>
            <p className="story-paragraph">
              At Tcongs Infotech, we follow a proven process to transform your ideas into high-performing digital products. From web applications and mobile platforms to bespoke enterprise software, our team delivers quality-engineered digital solutions.
            </p>
            
            <button 
              onClick={onOpenContact} 
              className="btn btn-primary about-cta-btn"
              data-cursor="LET'S GO"
            >
              TALK TO OUR ARCHITECTS
            </button>
          </div>

          <div className="about-facts-col">
            <div className="fact-card">
              <div className="fact-header">
                <Zap className="fact-icon" size={20} />
                <span className="fact-num">100+</span>
              </div>
              <h4 className="fact-title">Projects Delivered</h4>
              <p className="fact-desc">Web apps, mobile solutions & cloud systems shipped globally.</p>
            </div>

            <div className="fact-card">
              <div className="fact-header">
                <Award className="fact-icon" size={20} />
                <span className="fact-num">99.8%</span>
              </div>
              <h4 className="fact-title">Satisfaction Rate</h4>
              <p className="fact-desc">Quality-first engineering with dedicated client support.</p>
            </div>

            <div className="fact-card">
              <div className="fact-header">
                <Users className="fact-icon" size={20} />
                <span className="fact-num">GLOBAL</span>
              </div>
              <h4 className="fact-title">Worldwide Client Base</h4>
              <p className="fact-desc">Serving startups, SMEs, and enterprise brands across continents.</p>
            </div>

            <div className="fact-card">
              <div className="fact-header">
                <CheckCircle2 className="fact-icon" size={20} />
                <span className="fact-num">100%</span>
              </div>
              <h4 className="fact-title">Agile Transparency</h4>
              <p className="fact-desc">Clear milestones, weekly sprints, and full source code ownership.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
