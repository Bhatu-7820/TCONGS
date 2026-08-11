import React from 'react';
import { Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import TcongsLogo from './TcongsLogo';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer-studio">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <TcongsLogo size="small" />
            <p className="footer-brand-desc">
              TCONGS Infotech is a Mumbai-based web and mobile software development agency engineering scalable digital products for modern businesses globally.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">NAVIGATION</h4>
            <ul className="footer-links-list">
              <li><a href="#home" onClick={(e) => navTo(e, 'home')}>Home</a></li>
              <li><a href="#services" onClick={(e) => navTo(e, 'services')}>Capabilities</a></li>
              <li><a href="#about" onClick={(e) => navTo(e, 'about')}>About Us</a></li>
              <li><a href="#ecosystem" onClick={(e) => navTo(e, 'ecosystem')}>Ecosystem</a></li>
              <li><a href="#process" onClick={(e) => navTo(e, 'process')}>Our Process</a></li>
              <li><a href="#faq" onClick={(e) => navTo(e, 'faq')}>FAQ</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">SOLUTIONS</h4>
            <ul className="footer-links-list">
              <li><a href="#services" onClick={(e) => navTo(e, 'services')}>Web & App Development</a></li>
              <li><a href="#services" onClick={(e) => navTo(e, 'services')}>Software Development</a></li>
              <li><a href="#services" onClick={(e) => navTo(e, 'services')}>E-Commerce Solutions</a></li>
              <li><a href="#services" onClick={(e) => navTo(e, 'services')}>Digital Marketing & SEO</a></li>
              <li><a href="#services" onClick={(e) => navTo(e, 'services')}>Branding & UI/UX Design</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">HEADQUARTERS</h4>
            <ul className="footer-contact-list">
              <li>
                <Mail size={15} className="contact-icon" />
                <span>info@tcongsinfotech.com</span>
              </li>
              <li>
                <Phone size={15} className="contact-icon" />
                <span>+91 99302 91461</span>
              </li>
              <li>
                <MapPin size={15} className="contact-icon" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} TCONGS Infotech. All rights reserved. Professional Digital Studio Redesign.
          </p>

          <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Scroll to top of page">
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
