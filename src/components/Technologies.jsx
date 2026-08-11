import React, { useState } from 'react';
import { Code2, Smartphone, Server, Palette } from 'lucide-react';
import './Technologies.css';

const techCategories = [
  {
    id: 'frontend',
    title: 'FRONTEND',
    icon: Code2,
    techs: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Webflow', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 'mobile',
    title: 'MOBILE',
    icon: Smartphone,
    techs: ['Android SDK', 'iOS Native', 'Flutter', 'React Native', 'Mobile UI Design', 'REST API Sync']
  },
  {
    id: 'backend',
    title: 'BACKEND & CLOUD',
    icon: Server,
    techs: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'AWS Cloud', 'RESTful APIs']
  },
  {
    id: 'design',
    title: 'DESIGN & MARKETING',
    icon: Palette,
    techs: ['Figma', 'UI/UX Systems', 'Interactive Prototypes', 'Technical SEO', 'Google Analytics']
  }
];

export default function Technologies() {
  const [selectedCategory, setSelectedCategory] = useState('frontend');

  return (
    <section className="section-padding tech-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="badge badge-blue">TECHNOLOGY WALL</span>
          <h2 className="section-title">BUILT WITH PROVEN STACKS</h2>
          <p className="section-subtitle">
            We leverage industry-standard frameworks and tools to build secure, scalable, and maintainable software.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="tech-tabs">
          {techCategories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`tech-tab-btn ${isSelected ? 'tech-tab-active' : ''}`}
                data-cursor="VIEW"
              >
                <Icon size={18} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Content Grid */}
        <div className="tech-badge-container">
          {techCategories
            .find(cat => cat.id === selectedCategory)
            ?.techs.map((tech, idx) => (
              <div key={idx} className="tech-badge-card" data-cursor="VIEW">
                <span className="tech-badge-dot"></span>
                <span className="tech-badge-name">{tech}</span>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
