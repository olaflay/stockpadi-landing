import React, { useState } from 'react';
import { FAQ_LIST } from '../data/content';
import { getBusinessName } from '../config/env';
import { trackEvent } from '../analytics/ga4';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_LIST[0]?.id || null);
  const brand = getBusinessName();
  const brandDisplay = brand;

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      trackEvent('faq_toggle', { faq_id: id, action: next ? 'open' : 'close' });
      return next;
    });
  };

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="faq-container">
        <div className="faq-narrative-col">
          <span className="faq-eyebrow">BEFORE YOU START</span>
          <h2 id="faq-title" className="faq-headline">
            A few useful answers.
          </h2>
          <p className="faq-subtext">
            Everything you need to choose {brandDisplay} and start recording sales with zero setup stress.
          </p>
        </div>

        <div className="faq-accordion-col">
          {FAQ_LIST.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className={`faq-row ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question">{faq.question}</span>
                  <span className={`faq-plus-icon ${isOpen ? 'rotated' : ''}`} aria-hidden="true">
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer-pane">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

