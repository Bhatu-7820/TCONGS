import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqData } from '../data/faq';
import './FAQMinimal.css';

export default function FAQMinimal() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding faq-minimal-section">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-blue">TRANSPARENCY</span>
          <h2 className="section-title text-light">COMMON QUESTIONS</h2>
          <p className="section-subtitle text-muted">
            Find quick answers to common questions about working with Tcongs Infotech.
          </p>
        </div>

        <div className="faq-accordion-container">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`faq-item-box ${isOpen ? 'faq-open' : ''}`}
                onClick={() => toggleFAQ(index)}
                data-cursor="EXPLORE"
              >
                <div className="faq-question-header">
                  <h3 className="faq-question-title">{item.question}</h3>
                  <div className={`faq-icon-pill ${isOpen ? 'pill-active' : ''}`}>
                    <Plus size={20} className={`plus-icon ${isOpen ? 'icon-rotated' : ''}`} />
                  </div>
                </div>

                {isOpen && (
                  <div className="faq-answer-body">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
