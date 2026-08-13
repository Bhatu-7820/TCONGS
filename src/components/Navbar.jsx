import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ArrowRight, Menu, X, Globe, Code2, ShoppingBag, TrendingUp, Layout, Rocket } from 'lucide-react';
import TcongsLogo from './TcongsLogo';
import MagneticButton from './MagneticButton';
import './Navbar.css';

const solutionCategories = [
  { id: 'web-app', name: 'Web & App Development', icon: Globe },
  { id: 'software', name: 'Software Development', icon: Code2 },
  { id: 'ecommerce', name: 'E-commerce Solutions', icon: ShoppingBag },
  { id: 'marketing', name: 'Digital Marketing', icon: TrendingUp },
  { id: 'branding', name: 'Branding & UI/UX', icon: Layout },
  { id: 'growth', name: 'Business Growth', icon: Rocket }
];

const subServicesGrid = {
  'web-app': [
    { title: 'React.js & Web Apps', desc: 'Custom high-performance web platforms' },
    { title: 'Flutter Mobile Apps', desc: 'Cross-platform iOS & Android engineering' },
    { title: 'WordPress & Webflow', desc: 'Bespoke corporate websites' },
    { title: 'Shopify Storefronts', desc: 'Optimized high-converting e-commerce' }
  ],
  'software': [
    { title: 'Custom SaaS Architecture', desc: 'Multi-tenant scalable cloud systems' },
    { title: 'REST & GraphQL APIs', desc: 'Secure microservices & integrations' },
    { title: 'Enterprise CRM / ERP', desc: 'Workflow automation & data engines' }
  ],
  'ecommerce': [
    { title: 'Shopify Plus Custom', desc: 'Enterprise online store scaling' },
    { title: 'Custom Checkout Flows', desc: 'Conversion rate elevation' },
    { title: 'Inventory & Order Sync', desc: 'Omnichannel backend management' }
  ],
  'marketing': [
    { title: 'Technical SEO Audits', desc: 'Search engine rank & speed boost' },
    { title: 'Performance Marketing', desc: 'Data-driven customer acquisition' }
  ],
  'branding': [
    { title: 'Figma UI/UX Systems', desc: 'Pixel-perfect interface design' },
    { title: 'Interactive Prototypes', desc: 'Wireframes & user flow testing' }
  ],
  'growth': [
    { title: 'Technical Advisory', desc: 'Cloud & codebase architecture audit' },
    { title: '24/7 SLA Support', desc: 'Continuous uptime & maintenance' }
  ]
};

export default function Navbar({ onOpenContact, onSectionNavigate, onSelectService }) {
  const [scrolled, setScrolled] = useState(false);
  const [showMega, setShowMega] = useState(false);
  const [activeCategory, setActiveCategory] = useState('web-app');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const dropdownRef = useRef(null);

  // 1. Navbar glassmorphism on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Active Section Tracking via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['home', 'capabilities', 'services', 'about', 'process', 'faq', 'contact'];
    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 3. Close Mega & Mobile Menu on Escape key or Click Outside
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowMega(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowMega(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // 4. Lock Body Scroll when Mobile Menu is Open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navTo = (e, id, label) => {
    if (e) e.preventDefault();
    setShowMega(false);
    setMobileMenuOpen(false);

    if (onSectionNavigate) {
      onSectionNavigate(id, label);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSolutionSelect = (e, categoryId) => {
    e.preventDefault();
    setShowMega(false);
    setMobileMenuOpen(false);

    if (onSelectService) {
      onSelectService(categoryId);
    }
    navTo(null, 'services', 'SERVICES');
  };

  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  return (
    <header className={`navbar-studio ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <a href="#home" onClick={(e) => navTo(e, 'home', 'HOME')} className="navbar-logo" aria-label="TCONGS Infotech Home">
          <TcongsLogo size="small" />
        </a>

        {/* Navigation Items */}
        <nav className="nav-center" aria-label="Main Navigation">
          <a
            href="#home"
            onClick={(e) => navTo(e, 'home', 'HOME')}
            className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
          >
            HOME
          </a>
          <a
            href="#capabilities"
            onClick={(e) => navTo(e, 'capabilities', 'CAPABILITIES')}
            className={`nav-link ${activeSection === 'capabilities' ? 'active' : ''}`}
          >
            CAPABILITIES
          </a>

          {/* Solutions Mega Dropdown Wrapper */}
          <div
            ref={dropdownRef}
            className="dropdown-wrap"
            onMouseEnter={() => setShowMega(true)}
            onMouseLeave={() => setShowMega(false)}
          >
            <button
              className={`nav-link dropdown-btn ${showMega || activeSection === 'services' ? 'active' : ''}`}
              onClick={() => setShowMega(!showMega)}
              aria-expanded={showMega}
              aria-haspopup="true"
            >
              SOLUTIONS <ChevronDown size={13} className={`chevron-icon ${showMega ? 'flip' : ''}`} />
            </button>

            {showMega && (
              <div className="mega-dropdown" role="menu" aria-label="Solutions Categories">
                <div className="mega-sidebar">
                  {solutionCategories.map((c) => {
                    const CatIcon = c.icon;
                    const isActive = activeCategory === c.id;
                    return (
                      <button
                        key={c.id}
                        className={`mega-cat ${isActive ? 'active' : ''}`}
                        onMouseEnter={() => setActiveCategory(c.id)}
                        onClick={(e) => handleSolutionSelect(e, c.id)}
                        role="menuitem"
                      >
                        <CatIcon size={15} className="mega-cat-icon" />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mega-grid">
                  {(subServicesGrid[activeCategory] || []).map((s, i) => (
                    <a
                      key={i}
                      href="#services"
                      onClick={(e) => handleSolutionSelect(e, activeCategory)}
                      className="mega-card"
                      role="menuitem"
                    >
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#about"
            onClick={(e) => navTo(e, 'about', 'ABOUT')}
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
          >
            ABOUT
          </a>
          <a
            href="#process"
            onClick={(e) => navTo(e, 'process', 'PROCESS')}
            className={`nav-link ${activeSection === 'process' ? 'active' : ''}`}
          >
            PROCESS
          </a>
          <a
            href="#faq"
            onClick={(e) => navTo(e, 'faq', 'FAQ')}
            className={`nav-link ${activeSection === 'faq' ? 'active' : ''}`}
          >
            FAQ
          </a>
        </nav>

        {/* Right CTA */}
        <div className="nav-right">
          <MagneticButton
            className="btn-studio btn-studio-primary nav-cta"
            onClick={onOpenContact}
          >
            <span className="nav-cta-text">LET'S TALK</span> <ArrowRight size={14} />
          </MagneticButton>

          <button
            className="hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <a href="#home" onClick={(e) => navTo(e, 'home', 'HOME')}>HOME</a>
            <a href="#capabilities" onClick={(e) => navTo(e, 'capabilities', 'CAPABILITIES')}>CAPABILITIES</a>
            
            {/* Mobile Solutions Expandable Accordion */}
            <div className="mobile-solutions-accordion">
              <button
                className="mobile-accordion-btn"
                onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
              >
                <span>SOLUTIONS</span>
                <ChevronDown size={16} className={`chevron-icon ${mobileSolutionsOpen ? 'flip' : ''}`} />
              </button>
              {mobileSolutionsOpen && (
                <div className="mobile-solutions-sublist">
                  {solutionCategories.map((c) => {
                    const CatIcon = c.icon;
                    return (
                      <button
                        key={c.id}
                        className="mobile-sol-item"
                        onClick={(e) => handleSolutionSelect(e, c.id)}
                      >
                        <CatIcon size={16} className="mobile-sol-icon" />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a href="#about" onClick={(e) => navTo(e, 'about', 'ABOUT')}>ABOUT</a>
            <a href="#process" onClick={(e) => navTo(e, 'process', 'PROCESS')}>PROCESS</a>
            <a href="#faq" onClick={(e) => navTo(e, 'faq', 'FAQ')}>FAQ</a>
            <a href="#contact" onClick={(e) => navTo(e, 'contact', 'CONTACT')}>CONTACT</a>

            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="btn-studio btn-studio-primary mobile-drawer-cta"
            >
              LET'S TALK →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
