import React from 'react';
import { ArrowUpRight, Code, Smartphone, ShoppingCart, Server } from 'lucide-react';
import './CapabilityShowcase.css';

const capabilityScenes = [
  {
    tag: 'CAPABILITY // 01',
    title: 'WEB APPLICATION ARCHITECTURE',
    desc: 'High-speed React, Next.js, and Node.js web applications engineered for sub-second rendering and global scalability.',
    icon: Code,
    accent: '#E51A4B',
    codeSnippet: 'const app = createWebEngine({ framework: "React 18", SSR: true });'
  },
  {
    tag: 'CAPABILITY // 02',
    title: 'MOBILE & CROSS-PLATFORM APPS',
    desc: 'Native iOS & Android apps built with Flutter and React Native for fluid 60FPS user experiences.',
    icon: Smartphone,
    accent: '#3B82F6',
    codeSnippet: 'Widget build(BuildContext context) => HighPerfApp();'
  },
  {
    tag: 'CAPABILITY // 03',
    title: 'HIGH-VELOCITY E-COMMERCE ENGINES',
    desc: 'Custom Shopify Plus storefronts, Laravel backends, and headless commerce integration.',
    icon: ShoppingCart,
    accent: '#10B981',
    codeSnippet: 'const cart = await shopifyEngine.checkout({ currency: "USD" });'
  },
  {
    tag: 'CAPABILITY // 04',
    title: 'CUSTOM ENTERPRISE SOFTWARE & SAAS',
    desc: 'Bespoke CRM/ERP systems, automated REST/GraphQL APIs, and cloud infrastructure management.',
    icon: Server,
    accent: '#8B5CF6',
    codeSnippet: 'class EnterpriseCloudCluster extends MicroserviceEngine {}'
  }
];

export default function CapabilityShowcase({ onOpenContact }) {
  return (
    <section id="work" className="section-padding capability-showcase-section">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-blue">ENGINEERING SHOWCASE</span>
          <h2 className="section-title text-light">CAPABILITY SCENES</h2>
          <p className="section-subtitle text-muted">
            Explore our core engineering capabilities across web, mobile, commerce, and custom software.
          </p>
        </div>

        <div className="scenes-vertical-grid">
          {capabilityScenes.map((scene, idx) => (
            <div key={idx} className="capability-scene-card" data-cursor="VIEW">
              <div className="scene-content-col">
                <div className="scene-badge" style={{ color: scene.accent }}>{scene.tag}</div>
                <h3 className="scene-title">{scene.title}</h3>
                <p className="scene-desc">{scene.desc}</p>
                <button onClick={onOpenContact} className="scene-link-btn" data-cursor="LET'S GO">
                  <span>DISCUSS CAPABILITY</span>
                  <ArrowUpRight size={18} />
                </button>
              </div>

              <div className="scene-preview-col" style={{ borderColor: `${scene.accent}40` }}>
                <div className="mock-terminal-window">
                  <div className="terminal-topbar">
                    <div className="terminal-dot dot-red" />
                    <div className="terminal-dot dot-yellow" />
                    <div className="terminal-dot dot-green" />
                    <span className="terminal-filename">capability_spec_{idx + 1}.config.js</span>
                  </div>
                  <div className="terminal-body">
                    <pre className="terminal-code">
                      <code>{scene.codeSnippet}</code>
                    </pre>
                    <div className="mock-visual-indicator" style={{ background: scene.accent }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
