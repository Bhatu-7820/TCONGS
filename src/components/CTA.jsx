import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Phone, MapPin, CheckCircle2, Send } from 'lucide-react';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import MagneticButton from './MagneticButton';
import './CTA.css';

const LOCAL_STORAGE_KEY = 'tcongs_contact_draft_v1';

export default function CTA() {
  const [lightPos, setLightPos] = useState({ x: 0, y: 0 });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Development',
    message: ''
  });

  // 1. Restore draft from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.warn('Unable to load contact draft from localStorage');
    }
  }, []);

  // 2. Save draft to localStorage as user types
  const handleInputChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    setErrors((prev) => ({ ...prev, [field]: null }));

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Unable to save contact draft to localStorage');
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone.trim() && !/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]*$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your project';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Project description should be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      } catch (e) {
        console.warn('Unable to clear draft');
      }
    }
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(`TCONGS Inquiry: ${formData.service} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nService: ${formData.service}\n\nProject Details:\n${formData.message}`
    );
    return `mailto:info@tcongsinfotech.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding cta-deepblack-section" onMouseMove={handleMouseMove}>
      {/* Section Background Video */}
      <SectionBackgroundVideo
        opacity={0.45}
        overlayBg="rgba(3, 5, 8, 0.72)"
        objectPosition="center center"
        scale={1.15}
      />

      {/* Subtle Blue Spotlight */}
      <div 
        className="cta-blue-light-spotlight" 
        style={{
          left: `${lightPos.x}px`,
          top: `${lightPos.y}px`
        }} 
      />

      <div className="container cta-container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Left Column */}
        <div className="cta-headline-col">
          <div className="editorial-badge badge-dark-theme">
            <span className="badge-dot" />
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="cta-meaningful-headline">
            LET'S BUILD <span className="text-cobalt">SOMETHING</span> MEANINGFUL.
          </h2>

          <p className="cta-description">
            Tell us about your web, app, or software project. Our engineering team will review your scope and respond within 24 business hours.
          </p>

          <div className="cta-info-list">
            <div className="cta-info-item">
              <div className="info-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <span className="info-label font-mono">EMAIL US</span>
                <p className="info-val">info@tcongsinfotech.com</p>
              </div>
            </div>

            <div className="cta-info-item">
              <div className="info-icon-box">
                <Phone size={20} />
              </div>
              <div>
                <span className="info-label font-mono">CALL US</span>
                <p className="info-val">+91 99302 91461</p>
              </div>
            </div>

            <div className="cta-info-item">
              <div className="info-icon-box">
                <MapPin size={20} />
              </div>
              <div>
                <span className="info-label font-mono">HEADQUARTERS</span>
                <p className="info-val">Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry Form */}
        <div className="cta-form-col">
          <div className="form-card-box">
            {submitted ? (
              <div className="form-success-box">
                <div className="success-icon-ring">
                  <CheckCircle2 size={36} />
                </div>
                <h3>ENQUIRY PREPARED SUCCESSFULLY</h3>
                <p>
                  Your project enquiry has been formatted on the frontend. Connect directly with our Mumbai engineering team via email to transmit your project scope!
                </p>
                <div className="success-actions-row">
                  <a
                    href={generateMailtoUrl()}
                    className="btn-studio btn-studio-primary"
                    style={{ textDecoration: 'none' }}
                  >
                    SEND VIA EMAIL <Send size={15} />
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        service: 'Web Development',
                        message: ''
                      });
                    }}
                    className="btn-studio btn-studio-outline-dark"
                  >
                    NEW ENQUIRY
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="cta-form" noValidate>
                <h3 className="form-title">SEND US A MESSAGE</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label font-mono">YOUR NAME / COMPANY NAME *</label>
                    <input
                      type="text"
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      placeholder="Enter your name or company name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                    {errors.name && <span className="field-error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label font-mono">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      placeholder="Enter your email address (name@company.com)"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                    {errors.email && <span className="field-error-text">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label font-mono">PHONE NUMBER (OPTIONAL)</label>
                    <input
                      type="tel"
                      className={`form-input ${errors.phone ? 'input-error' : ''}`}
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                    {errors.phone && <span className="field-error-text">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label font-mono">SERVICE NEEDED *</label>
                    <select
                      className="form-select"
                      value={formData.service}
                      onChange={(e) => handleInputChange('service', e.target.value)}
                    >
                      <option value="Web Development">Web & App Development</option>
                      <option value="Software Development">Software Development</option>
                      <option value="E-Commerce Solutions">E-Commerce Solutions</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Branding & UI/UX">Branding & UI/UX</option>
                      <option value="Business Growth">Business Growth & Advisory</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label font-mono">PROJECT DETAILS *</label>
                  <textarea
                    className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                    placeholder="Tell us about your goals, scope, timeline..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                  />
                  {errors.message && <span className="field-error-text">{errors.message}</span>}
                </div>

                <MagneticButton
                  type="submit"
                  className="btn-studio btn-studio-primary"
                  style={{ width: '100%', marginTop: '0.5rem' }}
                >
                  PREPARE ENQUIRY <ArrowRight size={16} />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
