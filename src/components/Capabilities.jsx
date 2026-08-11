import React, { useState } from 'react';
import { Globe, Cpu, Code2, ShoppingBag, Layout, TrendingUp, Rocket } from 'lucide-react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import './Capabilities.css';

const capabilityNodes = [
  { id: 'web', label: 'WEB', icon: Globe, angle: 0, desc: 'React, Next.js, and web platforms' },
  { id: 'app', label: 'MOBILE', icon: Cpu, angle: 51.4, desc: 'Flutter, iOS, and Android applications' },
  { id: 'software', label: 'SOFTWARE', icon: Code2, angle: 102.8, desc: 'Custom SaaS, microservices, and ERPs' },
  { id: 'commerce', label: 'COMMERCE', icon: ShoppingBag, angle: 154.2, desc: 'Shopify Plus & checkout engines' },
  { id: 'design', label: 'DESIGN', icon: Layout, angle: 205.6, desc: 'Figma wireframes & UI/UX systems' },
  { id: 'marketing', label: 'GROWTH', icon: TrendingUp, angle: 257.0, desc: 'SEO audits & digital acquisition' },
  { id: 'scaling', label: 'SCALING', icon: Rocket, angle: 308.4, desc: 'Cloud infrastructure & 24/7 SLA' }
];

export default function Capabilities() {
  const [activeNode, setActiveNode] = useState('web');

  const selectedNodeObj = capabilityNodes.find((n) => n.id === activeNode) || capabilityNodes[0];

  return (
    <section id="capabilities" className="section-padding capabilities-cobalt-section">
      {/* Section Background Video: Clearly visible video with translucent cobalt blue overlay */}
      <SectionBackgroundVideo
        opacity={0.55}
        overlayBg="rgba(15, 27, 56, 0.58)"
        objectPosition="center center"
        scale={1.1}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div className="editorial-header" style={{ textAlign: 'center', margin: '0 auto 3rem' }}>
          <div className="editorial-badge badge-dark-theme">
            <span className="badge-dot" />
            <span>INTERACTIVE CORE MATRIX</span>
          </div>
          <h2 className="title-large" style={{ color: '#FFFFFF' }}>CAPABILITY MATRIX.</h2>
          <p className="description" style={{ margin: '0.75rem auto 0', color: '#8B929E' }}>
            Hover over any node in the TCONGS core matrix to explore integrated capabilities.
          </p>
        </div>

        {/* Matrix Visualization Canvas */}
        <div className="matrix-canvas-wrapper">
          <div className="matrix-canvas">
            {/* SVG Connector Lines */}
            <svg className="matrix-svg" viewBox="0 0 500 500">
              <circle cx="250" cy="250" r="180" className="svg-orbit" />
              <circle cx="250" cy="250" r="100" className="svg-inner-orbit" />

              {capabilityNodes.map((n) => {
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
                    className={`svg-line ${isActive ? 'active' : ''}`}
                  />
                );
              })}
            </svg>

            {/* Central TCONGS Engine Core */}
            <div className="matrix-center-core">
              <span className="core-name">TCONGS</span>
              <span className="core-sub">CORE ENGINE</span>
            </div>

            {/* Capability Nodes */}
            {capabilityNodes.map((n) => {
              const rad = (n.angle * Math.PI) / 180;
              const x = 50 + 36 * Math.cos(rad);
              const y = 50 + 36 * Math.sin(rad);
              const Icon = n.icon;
              const isActive = activeNode === n.id;

              return (
                <button
                  key={n.id}
                  className={`matrix-node-btn ${isActive ? 'active' : ''}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onMouseEnter={() => setActiveNode(n.id)}
                  onClick={() => setActiveNode(n.id)}
                >
                  <Icon size={20} className="node-icon" />
                  <span className="node-label">{n.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Node Info Card */}
          <div className="matrix-info-card">
            <div className="info-tag font-mono">CAPABILITY // {selectedNodeObj.label}</div>
            <h4 className="info-title">{selectedNodeObj.label} ARCHITECTURE</h4>
            <p className="info-desc">{selectedNodeObj.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
