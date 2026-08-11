import React, { useState } from 'react';
import { ArrowUpRight, Globe, Code2, ShoppingBag, TrendingUp, Layout, Rocket, LayoutGrid, List } from 'lucide-react';
import './ServicesEditorial.css';

const servicesList = [
  {
    id: 'web-app',
    number: '01',
    category: 'FOR BUSINESSES',
    title: 'WEB & APP DEVELOPMENT',
    fullTitle: 'Web & App Development',
    desc: 'Modern responsive websites and mobile applications built for performance.',
    techs: ['WordPress', 'Shopify', 'Laravel', 'Node.js', 'React.js', 'Flutter', 'Android', 'iOS'],
    icon: Globe,
    accent: '#E51A4B'
  },
  {
    id: 'software',
    number: '02',
    category: 'CUSTOM SOLUTIONS',
    title: 'SOFTWARE DEVELOPMENT',
    fullTitle: 'Custom Software Development',
    desc: 'Bespoke enterprise software, SaaS products, and cloud API microservices.',
    techs: ['Custom SaaS', 'Enterprise Systems', 'REST APIs', 'CRM / ERP', 'Cloud Infrastructure', 'Automation'],
    icon: Code2,
    accent: '#3B82F6'
  },
  {
    id: 'ecommerce',
    number: '03',
    category: 'ONLINE SELLERS',
    title: 'E-COMMERCE SOLUTIONS',
    fullTitle: 'E-Commerce Solutions',
    desc: 'High-converting online store platforms and marketplace optimization.',
    techs: ['Shopify Plus', 'Custom Checkout', 'Payment Gateways', 'Inventory Sync', 'Omnichannel Sync'],
    icon: ShoppingBag,
    accent: '#10B981'
  },
  {
    id: 'marketing',
    number: '04',
    category: 'GROWTH FOCUSED',
    title: 'DIGITAL MARKETING',
    fullTitle: 'Digital Marketing & Growth',
    desc: 'Strategic search engine optimization (SEO) and conversion campaigns.',
    techs: ['Technical SEO', 'On-Page Optimization', 'Performance Marketing', 'Conversion Optimization'],
    icon: TrendingUp,
    accent: '#F59E0B'
  },
  {
    id: 'branding',
    number: '05',
    category: 'CREATIVE DESIGN',
    title: 'BRANDING & UI/UX',
    fullTitle: 'Branding & UI/UX Design',
    desc: 'User-centric interface design, wireframing, and Figma prototypes.',
    techs: ['Figma Systems', 'UI/UX Wireframes', 'Interactive Prototypes', 'Brand Strategy'],
    icon: Layout,
    accent: '#EC4899'
  },
  {
    id: 'growth',
    number: '06',
    category: 'SCALING BUSINESS',
    title: 'BUSINESS GROWTH',
    fullTitle: 'Business Growth & Scaling',
    desc: 'Ongoing technical maintenance, performance audits, and expansion.',
    techs: ['Technical Advisory', 'Continuous Maintenance', 'Scalability Audits', '24/7 Monitoring'],
    icon: Rocket,
    accent: '#8B5CF6'
  }
];

export default function ServicesEditorial({ onOpenContact }) {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [hoveredId, setHoveredId] = useState('web-app');

  return (
    <section id="services" className="section-padding services-editorial-section">
      <div className="container">
        {/* Section Header with View Toggle */}
        <div className="services-header-flex">
          <div>
            <span className="badge badge-blue">WHAT WE BUILD</span>
            <h2 className="editorial-main-title">OUR CORE CAPABILITIES</h2>
          </div>

          {/* Interactive Toggle Effect: List View vs Grid View */}
          <div className="view-toggle-pill">
            <button
              className={`toggle-option-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              <List size={16} />
              <span>List</span>
            </button>
            <button
              className={`toggle-option-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <LayoutGrid size={16} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* View Mode 1: Editorial List View */}
        {viewMode === 'list' && (
          <div className="editorial-list-wrapper">
            {servicesList.map((service) => {
              const isHovered = hoveredId === service.id;
              return (
                <div
                  key={service.id}
                  className={`editorial-item ${isHovered ? 'item-active' : 'item-muted'}`}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onClick={onOpenContact}
                >
                  <div className="item-main-row">
                    <span className="item-num">{service.number}</span>
                    <div className="item-text-box">
                      <span className="item-cat-tag">{service.category}</span>
                      <h3 className="item-title">{service.title}</h3>
                    </div>
                    <div className="item-arrow-btn">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  {isHovered && (
                    <div className="item-tech-disclosure">
                      <p className="disclosure-desc">{service.desc}</p>
                      <div className="disclosure-chips">
                        {service.techs.map((tech, idx) => (
                          <span key={idx} className="tech-disclosure-chip">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* View Mode 2: Interactive Grid View */}
        {viewMode === 'grid' && (
          <div className="services-cards-grid">
            {servicesList.map((service) => (
              <div
                key={service.id}
                className="service-card-box"
                onClick={onOpenContact}
              >
                <div className="card-top-icon">
                  <service.icon size={24} style={{ color: service.accent }} />
                  <span className="card-num-tag">{service.number}</span>
                </div>
                <span className="card-cat-name">{service.category}</span>
                <h3 className="card-main-title">{service.fullTitle}</h3>
                <p className="card-main-desc">{service.desc}</p>
                <div className="card-tech-chips">
                  {service.techs.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="card-tech-chip">{tech}</span>
                  ))}
                  {service.techs.length > 4 && <span className="card-tech-chip">+{service.techs.length - 4}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
