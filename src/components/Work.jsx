import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { ArrowRight } from 'lucide-react';
import './Work.css';

const categories = ['All Capabilities', 'Web Development', 'App Development', 'E-Commerce', 'Software & SaaS'];

export default function Work({ onOpenContact }) {
  const [activeCategory, setActiveCategory] = useState('All Capabilities');

  const filteredWork = activeCategory === 'All Capabilities' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeCategory);

  return (
    <section id="work" className="section-padding work-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="badge badge-blue">DIGITAL CAPABILITIES</span>
          <h2 className="section-title">WHAT WE CAN BUILD</h2>
          <p className="section-subtitle">
            Explore visual capability cards representing the digital solutions and software platforms engineered by our team.
          </p>
        </div>

        {/* Category Filters */}
        <div className="work-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn ${activeCategory === cat ? 'filter-btn-active' : ''}`}
              data-cursor="VIEW"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="work-grid">
          {filteredWork.map((project) => (
            <div key={project.id} className="work-card" data-cursor="VIEW">
              {/* Visual Preview Container */}
              <div className="work-card-visual" style={{ background: project.gradient }}>
                <div className="visual-badge">
                  <span>{project.tag}</span>
                </div>

                <div className="visual-mock-content">
                  <div className="visual-circle-glow" style={{ backgroundColor: project.accentColor }}></div>
                  <div className="visual-wireframe-box">
                    <div className="wireframe-bar"></div>
                    <div className="wireframe-lines">
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="work-card-body">
                <span className="work-category">{project.category}</span>
                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-desc">{project.description}</p>
                
                <button onClick={onOpenContact} className="work-link-btn" data-cursor="EXPLORE">
                  <span>VIEW CAPABILITY</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
