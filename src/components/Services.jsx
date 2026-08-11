import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Globe, Code2, ShoppingBag, TrendingUp, Layout, Rocket } from 'lucide-react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import MagneticButton from './MagneticButton';
import './Services.css';

const servicesData = [
  {
    id: 'web-app',
    number: '01',
    category: 'FOR BUSINESSES',
    icon: Globe,
    title: 'WEB & APP DEVELOPMENT',
    desc: 'High-performance responsive web applications and native mobile platforms engineered for scale, speed, and conversion.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1000&q=80',
    techs: ['React.js', 'Flutter', 'WordPress', 'Shopify', 'Laravel', 'Node.js'],
    previewTitle: 'Web & Mobile Ecosystem',
    previewType: 'web-visual'
  },
  {
    id: 'software',
    number: '02',
    category: 'CUSTOM SOLUTIONS',
    icon: Code2,
    title: 'SOFTWARE DEVELOPMENT',
    desc: 'Bespoke enterprise software platforms, custom multi-tenant SaaS architectures, and cloud API microservices.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
    techs: ['Custom SaaS', 'Enterprise ERP', 'REST & GraphQL APIs', 'Cloud Microservices'],
    previewTitle: 'SaaS Cloud Architecture',
    previewType: 'software-visual'
  },
  {
    id: 'ecommerce',
    number: '03',
    category: 'ONLINE SELLERS',
    icon: ShoppingBag,
    title: 'E-COMMERCE SOLUTIONS',
    desc: 'Scalable online store platforms, Shopify Plus customizations, optimized checkout engines, and inventory sync.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1000&q=80',
    techs: ['Shopify Plus', 'Custom Checkout', 'Inventory Sync', 'Payment Gateways'],
    previewTitle: 'High-Converting Storefronts',
    previewType: 'ecommerce-visual'
  },
  {
    id: 'marketing',
    number: '04',
    category: 'GROWTH FOCUSED',
    icon: TrendingUp,
    title: 'DIGITAL MARKETING',
    desc: 'Data-driven search engine optimization (SEO), technical audits, performance marketing, and conversion sync.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    techs: ['Technical SEO', 'On-Page SEO', 'PPC Campaigns', 'Conversion Rate Sync'],
    previewTitle: 'Growth & Analytics Engine',
    previewType: 'marketing-visual'
  },
  {
    id: 'branding',
    number: '05',
    category: 'CREATIVE DESIGN',
    icon: Layout,
    title: 'BRANDING & UI/UX',
    desc: 'User-centric interface design, Figma wireframes, interactive product prototyping, and brand design systems.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=80',
    techs: ['Figma Design Systems', 'UX Wireframes', 'Interactive Prototypes', 'Design Tokens'],
    previewTitle: 'Design System & UX',
    previewType: 'branding-visual'
  },
  {
    id: 'growth',
    number: '06',
    category: 'SCALING BUSINESS',
    icon: Rocket,
    title: 'BUSINESS GROWTH',
    desc: 'Technical architecture auditing, continuous server maintenance, SLA operations, and 24/7 monitoring.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
    techs: ['Technical Advisory', 'Continuous Maintenance', 'Cloud Monitoring', '24/7 SLA Support'],
    previewTitle: 'Architecture & SLA Operations',
    previewType: 'growth-visual'
  }
];

export default function Services({ onOpenContact, selectedServiceId }) {
  const [activeId, setActiveId] = useState('web-app');

  useEffect(() => {
    if (selectedServiceId) {
      setActiveId(selectedServiceId);
    }
  }, [selectedServiceId]);

  const activeService = servicesData.find((s) => s.id === activeId) || servicesData[0];
  const ActiveIcon = activeService.icon;

  return (
    <section id="services" className="section-padding services-editorial-light">
      {/* Section Background Video: Clearly visible video with balanced light translucent overlay */}
      <SectionBackgroundVideo
        opacity={0.48}
        overlayBg="rgba(244, 241, 237, 0.52)"
        objectPosition="center top"
        scale={1.05}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header matching User Shared Image */}
        <div className="editorial-header">
          <div className="editorial-badge badge-light-theme">
            <span className="badge-dot" />
            <span>WE ARE GREAT AT</span>
          </div>
          <h2 className="title-large text-light-title">Digital Solutions & Development Services</h2>
          <p className="description text-light-sub">
            We Help Brands Grow With Web, Apps & Marketing Solutions Across The Globe.
          </p>
        </div>

        {/* Editorial Layout */}
        <div className="editorial-services-grid">
          {/* Left Column: Editorial Rows with 24px Line Icons */}
          <div className="editorial-rows-list">
            {servicesData.map((item) => {
              const isActive = activeId === item.id;
              const RowIcon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`editorial-row-card ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(item.id);
                    }
                  }}
                >
                  <span className="row-num">{item.number}</span>
                  <div className="row-category-icon">
                    <RowIcon size={24} />
                  </div>
                  <div className="row-title-box">
                    <span className="row-cat">{item.category}</span>
                    <h3 className="row-name">{item.title}</h3>
                  </div>
                  <div className="row-arrow-box">
                    <ArrowUpRight size={22} className={`row-arrow ${isActive ? 'rotated' : ''}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Distinct Visual Preview Card */}
          <div className="editorial-preview-column">
            <div className={`service-visual-box visual-theme-${activeService.previewType}`}>
              <div className="preview-header">
                <div className="preview-icon-wrapper">
                  <ActiveIcon size={26} />
                </div>
                <span className="preview-tag">{activeService.number} // {activeService.category}</span>
              </div>

              <h3 className="preview-main-title">{activeService.title}</h3>
              <p className="preview-main-desc">{activeService.desc}</p>

              {/* Distinct Visual Mockup Frame with Real Unsplash Image */}
              <div className="category-mockup-frame">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="service-mockup-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1000&q=80';
                  }}
                />
                <div className="mockup-header-bar">
                  <div className="mockup-dots"><span /><span /><span /></div>
                  <span className="mockup-url">tcongs.com/{activeService.id}</span>
                </div>
                <div className="mockup-content">
                  <span className="mockup-preview-label">{activeService.previewTitle}</span>
                  <div className="mockup-chip-list">
                    {activeService.techs.map((t, idx) => (
                      <span key={idx} className="mockup-chip">{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              <MagneticButton
                className="btn-studio btn-studio-primary"
                onClick={onOpenContact}
                style={{ width: '100%', marginTop: '1.5rem' }}
              >
                DISCUSS {activeService.title} →
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
