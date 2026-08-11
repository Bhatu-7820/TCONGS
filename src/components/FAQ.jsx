import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqData } from '../data/faq';
import SectionBackgroundVideo from './SectionBackgroundVideo';
import './FAQ.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="section-padding faq-dark-section">
      {/* Section Background Video */}
      <SectionBackgroundVideo
        opacity={0.20}
        overlayBg="rgba(10, 13, 18, 0.88)"
        objectPosition="center bottom"
        scale={1.06}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div className="editorial-header" style={{ textAlign: 'center', margin: '0 auto 3.5rem' }}>
          <div className="editorial-badge badge-dark-theme">
            <span className="badge-dot" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="title-large">CLEAR ANSWERS.</h2>
          <p className="description" style={{ margin: '0.75rem auto 0' }}>
            Everything you need to know about partnering with TCONGS Infotech.
          </p>
        </div>

        {/* Minimal Accordion List */}
        <div className="faq-editorial-list">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            const contentId = `faq-answer-${idx}`;

            return (
              <div key={idx} className={`faq-row-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-row-btn"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                >
                  <span className="faq-q-text">{item.question}</span>
                  <Plus size={20} className={`faq-plus-icon ${isOpen ? 'rotate-minus' : ''}`} />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={contentId}
                      className="faq-row-answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
