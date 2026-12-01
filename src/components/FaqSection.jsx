import { useState } from 'react';
import './FaqSection.css';

const FAQ_ITEMS = [
  {
    question: 'How do I start a software or AI automation project with Cynbit?',
    answer:
      'Share your goals through our contact form or email support@cynbit.in. Our team schedules a Discovery & Audit session to map your workflows, technical requirements, and delivery roadmap.',
  },
  {
    question: 'What kind of AI automation solutions does Cynbit build?',
    answer:
      'We build autonomous AI agents, LLM-powered document and workflow automation, AI voice assistants, and custom integrations that connect directly with your existing CRM, ERP, or SaaS stack.',
  },
  {
    question: 'What is the BitElevate program and who can apply?',
    answer:
      'BitElevate is Cynbit’s remote internship and engineering mentorship initiative for CS, IT, BCA, MCA, and engineering students. Participants work on production-style codebases with daily PR reviews, verified certifications, and a direct PPO track.',
  },
  {
    question: 'Where is Cynbit Technologies located?',
    answer:
      'Cynbit Technologies Private Limited is headquartered at 32/115 Pratap Nagar, Jaipur, Rajasthan 302033, India, and collaborates with clients and remote engineering talent globally.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-heading">
      <div className="container faq-layout">
        <div className="faq-intro">
          <span className="section-eyebrow">Support &amp; Answers</span>
          <h2 id="faq-heading" className="section-title">
            Frequently asked questions.
          </h2>
          <p className="section-desc">
            Clear answers about our engineering process, AI automation services, Jaipur headquarters,
            and the BitElevate internship program.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = index === openIndex;
            return (
              <div key={item.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div id={`faq-panel-${index}`} className="faq-panel">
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
