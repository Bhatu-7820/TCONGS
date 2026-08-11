import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import './ContactDramatic.css';

export default function ContactDramatic() {
  const [formData, setFormData] = useState({ name: '', email: '', service: 'Web & App Development', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', service: 'Web & App Development', message: '' });
    }, 4000);
  };

  return (
    <footer id="contact" className="contact-dramatic-section">
      {/* Top Dramatic CTA */}
      <div className="container section-padding">
        <div className="dramatic-cta-box">
          <span className="badge badge-blue">START THE CONVERSATION</span>
          <h2 className="dramatic-headline">
            HAVE<br />
            SOMETHING<br />
            WORTH<br />
            <span className="text-accent">BUILDING?</span>
          </h2>
        </div>

        {/* Contact Grid */}
        <div className="contact-grid-layout">
          {/* Info Side */}
          <div className="contact-info-col">
            <h3 className="info-col-title">LET'S TALK</h3>
            <p className="info-col-desc">
              Have a project in mind, need technical advice, or want to scale your digital infrastructure? Get in touch with our engineering team today.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <Phone className="detail-icon" size={20} />
                <div>
                  <span className="detail-label">Call Us Directly</span>
                  <a href="tel:+919930291461" className="detail-val">+91 99302 91461</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <Mail className="detail-icon" size={20} />
                <div>
                  <span className="detail-label">Email Us</span>
                  <a href="mailto:info@tcongsinfotech.com" className="detail-val">info@tcongsinfotech.com</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <MapPin className="detail-icon" size={20} />
                <div>
                  <span className="detail-label">Headquarters</span>
                  <span className="detail-val">Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form-col">
            {isSubmitted ? (
              <div className="form-success-box">
                <CheckCircle2 size={48} className="success-icon" />
                <h3>MESSAGE SENT SUCCESSFULLY!</h3>
                <p>Thank you for reaching out to Tcongs Infotech. Our team will review your inquiry and get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="dramatic-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>YOUR NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>EMAIL ADDRESS</label>
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>INTERESTED SERVICE</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="Web & App Development">Web & App Development</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                    <option value="E-commerce Solutions">E-commerce Solutions</option>
                    <option value="Digital Marketing & SEO">Digital Marketing & SEO</option>
                    <option value="Branding & UI/UX Design">Branding & UI/UX Design</option>
                    <option value="Business Growth & Maintenance">Business Growth & Maintenance</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>PROJECT DETAILS</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project requirements, goals, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-form-btn" data-cursor="LET'S GO">
                  <span>SEND INQUIRY</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Minimal Footer */}
      <div className="minimal-footer-bottom">
        <div className="container footer-flex-row">
          <div className="footer-brand-box">
            <span className="footer-brand-logo">TCONGS</span>
            <span className="footer-brand-tagline">DIGITAL EXPERIENCES • TECHNOLOGY • DESIGN • GROWTH</span>
          </div>

          <div className="footer-nav-links">
            <a href="#services">SERVICES</a>
            <a href="#about">COMPANY</a>
            <a href="#process">PROCESS</a>
            <a href="#contact">CONTACT</a>
          </div>

          <div className="footer-copy">
            © 2026 TCONGS INFOTECH. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
