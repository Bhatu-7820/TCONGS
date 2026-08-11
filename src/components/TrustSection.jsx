import React from 'react';
import { Cpu, Globe, Smartphone, Cloud, Layers, Terminal } from 'lucide-react';
import './TrustSection.css';

const techCapabilities = [
  { icon: Globe, label: 'React & Web Apps' },
  { icon: Smartphone, label: 'iOS & Android Native' },
  { icon: Terminal, label: 'Node.js & Backend' },
  { icon: Cloud, label: 'Cloud Architecture' },
  { icon: Layers, label: 'Figma UI/UX Systems' },
  { icon: Cpu, label: 'SaaS & Custom Software' }
];

export default function TrustSection() {
  return (
    <section className="trust-section">
      <div className="container trust-container">
        <p className="trust-heading">Built for the modern digital world.</p>
        
        <div className="trust-grid">
          {techCapabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="trust-item">
                <div className="trust-icon-wrap">
                  <Icon size={20} className="trust-icon" />
                </div>
                <span className="trust-label">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
