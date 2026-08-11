import React from 'react';
import './DigitalImpactFormula.css';

export default function DigitalImpactFormula() {
  return (
    <section className="section-padding formula-section">
      <div className="container">
        <div className="formula-box">
          <span className="badge badge-blue">GROWTH FORMULA</span>

          <div className="formula-equation-wrapper">
            <span className="eq-part">DESIGN</span>
            <span className="eq-operator">+</span>
            <span className="eq-part">TECHNOLOGY</span>
            <span className="eq-operator">+</span>
            <span className="eq-part">GROWTH</span>
            <span className="eq-operator">=</span>
            <span className="eq-result">DIGITAL IMPACT</span>
          </div>

          <p className="formula-caption">
            We integrate UI/UX design, full-stack software development, and growth marketing into one seamless digital strategy.
          </p>
        </div>
      </div>
    </section>
  );
}
