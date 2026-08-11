import React from 'react';
import './Marquee.css';

const row1Items = [
  'WEB DEVELOPMENT',
  'APP DEVELOPMENT',
  'CUSTOM SOFTWARE',
  'E-COMMERCE SOLUTIONS',
  'BRANDING & UI/UX',
  'DIGITAL GROWTH'
];

const row2Items = [
  'TCONGS INFOTECH',
  'MUMBAI HEADQUARTERS',
  'GLOBAL DELIVERY',
  'QUALITY ENGINEERED',
  '2026 ARCHITECTURE',
  'AGILE DEVELOPMENT'
];

export default function Marquee() {
  return (
    <div className="radical-marquee-section">
      {/* Row 1 (Moves Left) */}
      <div className="marquee-track track-left">
        <div className="marquee-content">
          {row1Items.concat(row1Items).concat(row1Items).map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="marquee-text">{item}</span>
              <span className="marquee-dot">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Row 2 (Moves Right) */}
      <div className="marquee-track track-right">
        <div className="marquee-content reverse">
          {row2Items.concat(row2Items).concat(row2Items).map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="marquee-text marquee-text-muted">{item}</span>
              <span className="marquee-dot">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
