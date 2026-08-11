import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './ServiceRow.css';

export default function ServiceRow({ number, subTag, title, shortDesc, features, isHovered, onHover, onLeave, onSelect }) {
  return (
    <div
      className={`service-row ${isHovered ? 'service-row-hovered' : ''}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onSelect}
      data-cursor="EXPLORE"
    >
      <div className="row-left">
        <span className="row-number">{number}</span>
        <div className="row-title-wrap">
          {subTag && <span className="row-subtag">{subTag}</span>}
          <h3 className="row-title">{title}</h3>
          <p className="row-desc">{shortDesc}</p>
        </div>
      </div>

      <div className="row-right">
        <div className="row-tags">
          {features.map((feat, idx) => (
            <span key={idx} className="row-tag">{feat}</span>
          ))}
        </div>
        <div className="row-arrow-circle">
          <ArrowUpRight size={20} className="row-arrow-icon" />
        </div>
      </div>
    </div>
  );
}
