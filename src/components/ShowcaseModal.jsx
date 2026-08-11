import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';
import './ShowcaseModal.css';

export default function ShowcaseModal({ project, onClose, onOpenContact }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="showcase-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
        <motion.div
          className="showcase-modal-content"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Close Button */}
          <button className="modal-close-btn" onClick={onClose} aria-label="Close project modal">
            <X size={20} />
          </button>

          {/* Hero Image */}
          <div className="modal-img-container">
            <img
              src={project.image}
              alt={project.title}
              className="modal-project-img"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';
              }}
            />
            <div className="modal-img-overlay" />
            <div className="modal-img-badge font-mono">
              <span>{project.tag}</span>
            </div>
          </div>

          {/* Project Details Body */}
          <div className="modal-body">
            <h3 className="modal-title">{project.title}</h3>
            <p className="modal-desc">{project.desc}</p>

            {/* Key Engineering Features */}
            <div className="modal-features-section">
              <h4 className="modal-subtitle font-mono">KEY ARCHITECTURAL DELIVERABLES</h4>
              <ul className="modal-features-list">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="modal-feature-item">
                    <CheckCircle2 size={16} className="feature-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Chips */}
            <div className="modal-tech-section">
              <h4 className="modal-subtitle font-mono">TECHNOLOGY STACK</h4>
              <div className="modal-chip-list">
                {project.chips.map((chip, cIdx) => (
                  <span key={cIdx} className="modal-chip">{chip}</span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="modal-actions-row">
              <MagneticButton
                className="btn-studio btn-studio-primary"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
              >
                DISCUSS SIMILAR PROJECT <ArrowRight size={15} />
              </MagneticButton>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio btn-studio-outline-dark modal-demo-btn"
                >
                  LIVE DEMO <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
