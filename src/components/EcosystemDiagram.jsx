import React, { useState } from 'react';
import { Globe, Cpu, Code2, ShoppingBag, Layout, TrendingUp, Rocket } from 'lucide-react';
import './EcosystemDiagram.css';

const ecosystemNodes = [
  { id: 'web', label: 'WEB', icon: Globe, angle: 0 },
  { id: 'mobile', label: 'MOBILE', icon: Cpu, angle: 51.4 },
  { id: 'software', label: 'SOFTWARE', icon: Code2, angle: 102.8 },
  { id: 'commerce', label: 'COMMERCE', icon: ShoppingBag, angle: 154.2 },
  { id: 'design', label: 'DESIGN', icon: Layout, angle: 205.6 },
  { id: 'marketing', label: 'MARKETING', icon: TrendingUp, angle: 257.0 },
  { id: 'growth', label: 'GROWTH', icon: Rocket, angle: 308.4 },
];

export default function EcosystemDiagram() {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <section className="section-padding ecosystem-section">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-blue">INTEGRATED ARCHITECTURE</span>
          <h2 className="section-title text-light">DIGITAL ECOSYSTEM</h2>
          <p className="section-subtitle text-muted">
            Hover over any ecosystem node to explore how TCONGS's design, technology, and growth capabilities connect seamlessly.
          </p>
        </div>

        {/* Graph Container */}
        <div className="ecosystem-graph-container">
          {/* Central TCONGS Node */}
          <div className="central-tcongs-node" data-cursor="VIEW">
            <span className="center-brand-name">TCONGS</span>
            <span className="center-sub">CORE ENGINE</span>
          </div>

          {/* Satellite Nodes */}
          {ecosystemNodes.map((node, index) => {
            const radius = 180; // distance from center
            const rad = (node.angle * Math.PI) / 180;
            const x = radius * Math.cos(rad);
            const y = radius * Math.sin(rad);

            const isActive = activeNode === node.id;

            return (
              <React.Fragment key={node.id}>
                {/* Connecting Vector Line */}
                <svg className="ecosystem-svg-line">
                  <line
                    x1="50%"
                    y1="50%"
                    x2={`calc(50% + ${x}px)`}
                    y2={`calc(50% + ${y}px)`}
                    className={`connecting-line ${isActive ? 'line-active' : ''}`}
                  />
                </svg>

                {/* Node Button */}
                <button
                  className={`satellite-node-btn ${isActive ? 'node-active' : ''}`}
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                  }}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  data-cursor="EXPLORE"
                >
                  <node.icon size={18} className="node-icon" />
                  <span className="node-label">{node.label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
