import React, { useState } from 'react';
import { Globe, Cpu, Code2, ShoppingBag, Layout, TrendingUp, Rocket } from 'lucide-react';
import './Ecosystem.css';

const ecosystemNodes = [
  { id: 'web', label: 'WEB', icon: Globe, angle: 0, desc: 'React, Next.js, and web platforms' },
  { id: 'app', label: 'MOBILE', icon: Cpu, angle: 51.4, desc: 'Flutter, iOS, and Android applications' },
  { id: 'software', label: 'SOFTWARE', icon: Code2, angle: 102.8, desc: 'Custom SaaS, microservices, and ERPs' },
  { id: 'commerce', label: 'COMMERCE', icon: ShoppingBag, angle: 154.2, desc: 'Shopify Plus & checkout engines' },
  { id: 'design', label: 'DESIGN', icon: Layout, angle: 205.6, desc: 'Figma wireframes & UI/UX systems' },
  { id: 'marketing', label: 'GROWTH', icon: TrendingUp, angle: 257.0, desc: 'SEO audits & digital acquisition' },
  { id: 'scaling', label: 'SCALING', icon: Rocket, angle: 308.4, desc: 'Cloud infrastructure & 24/7 SLA' }
];

export default function Ecosystem() {
  const [activeNode, setActiveNode] = useState('web');

  const selectedNodeObj = ecosystemNodes.find((n) => n.id === activeNode) || ecosystemNodes[0];

  return (
    <section id="ecosystem" className="section-padding ecosystem-section">
      <div className="bg-grid-overlay" />

      <div className="container">
        {/* Header */}
        <div className="editorial-header" style={{ textAlign: 'center', margin: '0 auto 3rem' }}>
          <div className="editorial-badge">
            <span className="badge-dot" />
            <span>CONNECTED TECHNOLOGY MATRIX</span>
          </div>
          <h2 className="title-large">INTERACTIVE ECOSYSTEM.</h2>
          <p className="description" style={{ margin: '0.75rem auto 0' }}>
            Hover over any node in the TCONGS core architecture to explore integrated capabilities.
          </p>
        </div>

        {/* Diagram Canvas */}
        <div className="ecosystem-canvas-wrapper">
          <div className="ecosystem-canvas">
            {/* SVG Connector Lines */}
            <svg className="connector-svg" viewBox="0 0 500 500">
              <circle cx="250" cy="250" r="180" className="svg-orbit-ring" />
              <circle cx="250" cy="250" r="100" className="svg-inner-ring" />

              {ecosystemNodes.map((n) => {
                const rad = (n.angle * Math.PI) / 180;
                const x2 = 250 + 180 * Math.cos(rad);
                const y2 = 250 + 180 * Math.sin(rad);
                const isActive = activeNode === n.id;

                return (
                  <line
                    key={n.id}
                    x1="250"
                    y1="250"
                    x2={x2}
                    y2={y2}
                    className={`svg-line ${isActive ? 'line-active' : ''}`}
                  />
                );
              })}
            </svg>

            {/* Central TCONGS Engine */}
            <div className="eco-center-core">
              <span className="core-name">TCONGS</span>
              <span className="core-sub">CORE ENGINE</span>
            </div>

            {/* Orbiting Capability Nodes */}
            {ecosystemNodes.map((n) => {
              const rad = (n.angle * Math.PI) / 180;
              const x = 50 + 36 * Math.cos(rad);
              const y = 50 + 36 * Math.sin(rad);
              const Icon = n.icon;
              const isActive = activeNode === n.id;

              return (
                <button
                  key={n.id}
                  className={`eco-node-btn ${isActive ? 'active' : ''}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onMouseEnter={() => setActiveNode(n.id)}
                  onClick={() => setActiveNode(n.id)}
                  data-cursor="VIEW"
                >
                  <Icon size={18} className="node-icon" />
                  <span className="node-label">{n.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Node Info Card */}
          <div className="eco-info-card">
            <div className="info-badge">CAPABILITY // {selectedNodeObj.label}</div>
            <h4 className="info-title">{selectedNodeObj.label} ARCHITECTURE</h4>
            <p className="info-desc">{selectedNodeObj.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
