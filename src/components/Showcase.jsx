import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Smartphone, ShoppingBag, Server } from 'lucide-react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import MagneticButton from './MagneticButton';
import ShowcaseModal from './ShowcaseModal';
import './Showcase.css';

const showcaseScenes = [
  {
    id: 'web-platform',
    tag: 'SHOWCASE // 01',
    icon: Globe,
    title: 'ENTERPRISE WEB PLATFORMS',
    desc: 'High-performance React & Next.js web applications engineered for global scalability and sub-second page speeds.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    chips: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
    features: [
      'Sub-second Server Side Rendering (SSR) & Static Site Generation (SSG)',
      'Global Edge CDN distribution with automated caching policies',
      'Pixel-perfect responsive design across desktop, tablet & mobile viewports',
      'End-to-end TypeScript type safety and automated CI/CD deployment'
    ]
  },
  {
    id: 'mobile-app',
    tag: 'SHOWCASE // 02',
    icon: Smartphone,
    title: 'NATIVE & CROSS-PLATFORM MOBILE',
    desc: 'Bespoke Flutter, iOS Swift, and Android Kotlin mobile apps engineered with offline sync and push notifications.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
    chips: ['Flutter', 'iOS Swift', 'Android Kotlin', 'Firebase', 'GraphQL'],
    features: [
      '60 FPS smooth native UI animations and touch gesture responses',
      'Offline-first SQLite data synchronization with remote GraphQL backend',
      'FCM Push Notification engine & Biometric FaceID/TouchID authentication',
      'App Store & Google Play Store submission & SLA maintenance'
    ]
  },
  {
    id: 'ecommerce-engine',
    tag: 'SHOWCASE // 03',
    icon: ShoppingBag,
    title: 'E-COMMERCE & CHECKOUT ENGINE',
    desc: 'Custom Shopify Plus storefronts, bespoke checkout extensions, omnichannel inventory sync, and payment gateway integration.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=80',
    chips: ['Shopify Plus', 'Custom Checkout', 'Stripe', 'Omnichannel'],
    features: [
      'High-converting 1-click checkout extensions & Stripe / PayPal integration',
      'Real-time inventory synchronization across ERP, WMS & physical stores',
      'Automated abandoned cart recovery & loyalty rewards program engine',
      'Sub-second product catalog search & instant filtering'
    ]
  },
  {
    id: 'cloud-saas',
    tag: 'SHOWCASE // 04',
    icon: Server,
    title: 'CLOUD SAAS & MICROSERVICES',
    desc: 'Multi-tenant cloud applications, REST/GraphQL microservices, CRM/ERP engines, and automated workflow pipelines.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    chips: ['Node.js', 'Python', 'AWS Cloud', 'PostgreSQL', 'Docker'],
    features: [
      'Multi-tenant database schema isolation with role-based access control (RBAC)',
      'Automated Docker container orchestration on AWS ECS / Kubernetes',
      'Real-time WebSocket event streaming & automated background workers',
      'Zero-downtime blue/green deployment pipelines'
    ]
  }
];

export default function Showcase({ onOpenContact }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="showcase" className="section-padding showcase-dark-section">
      {/* Section Background Video */}
      <SectionBackgroundVideo
        opacity={0.35}
        overlayBg="rgba(10, 13, 18, 0.78)"
        objectPosition="center top"
        scale={1.12}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div className="editorial-header">
          <div className="editorial-badge badge-dark-theme">
            <span className="badge-dot" />
            <span>PROJECT & ENGINEERING SHOWCASE</span>
          </div>
          <h2 className="title-large">FEATURED SCENES.</h2>
          <p className="description">
            Visual representations of our core engineering disciplines and technical deliverables. Click any scene to inspect technical architecture.
          </p>
        </div>

        {/* 2x2 Showcase Scenes Grid */}
        <div className="showcase-scenes-grid">
          {showcaseScenes.map((scene, idx) => {
            const Icon = scene.icon;
            return (
              <motion.div
                key={scene.id}
                className="showcase-card"
                onClick={() => setSelectedProject(scene)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${scene.title} details`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(scene);
                  }
                }}
              >
                <div className="showcase-card-top">
                  <div className="scene-icon-box">
                    <Icon size={24} />
                    <span className="scene-tag font-mono">{scene.tag}</span>
                  </div>
                  <ArrowUpRight size={18} className="scene-arrow" />
                </div>

                {/* 16:9 Aspect Ratio Visual Image Container */}
                <div className="scene-aspect-container">
                  <img
                    src={scene.image}
                    alt={scene.title}
                    className="scene-img"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="scene-img-badge font-mono">
                    <span>{scene.title}</span>
                  </div>
                </div>

                <h3 className="scene-title">{scene.title}</h3>
                <p className="scene-desc">{scene.desc}</p>

                <div className="scene-chip-list">
                  {scene.chips.map((chip, cIdx) => (
                    <span key={cIdx} className="scene-chip">{chip}</span>
                  ))}
                </div>

                <MagneticButton
                  className="btn-studio btn-studio-outline-dark scene-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(scene);
                  }}
                >
                  INSPECT ARCHITECTURE →
                </MagneticButton>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ShowcaseModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenContact={onOpenContact}
        />
      )}
    </section>
  );
}
