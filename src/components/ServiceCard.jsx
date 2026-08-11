import React from 'react';
import * as LucideIcons from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import './ServiceCard.css';

export default function ServiceCard({ number, iconName, title, shortDesc, features, onSelect }) {
  // Dynamically resolve icon from Lucide React
  const IconComponent = LucideIcons[iconName] || LucideIcons.Code2;

  return (
    <div className="service-card card-base">
      <div className="card-top-row">
        <span className="service-number">{number}</span>
        <div className="service-icon-box">
          <IconComponent size={24} className="service-icon" />
        </div>
      </div>

      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{shortDesc}</p>

      <ul className="service-feature-list">
        {features.map((feat, idx) => (
          <li key={idx} className="service-feature-item">
            <span className="bullet-dot"></span>
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="service-footer">
        <button onClick={onSelect} className="service-action-btn">
          <span>Explore Solution</span>
          <ArrowUpRight size={16} className="arrow-icon" />
        </button>
      </div>
    </div>
  );
}
