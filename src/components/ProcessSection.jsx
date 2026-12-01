import { useState } from 'react';
import './ProcessSection.css';

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discovery & audit',
    description:
      'Deep-dive into existing workflows, technical debt, and user friction points to establish a clear engineering baseline.',
    metricLabel: 'Audit Scope',
    metricValue: 'Workflows & Systems',
  },
  {
    number: '02',
    title: 'Strategy & blueprinting',
    description:
      'Construct a custom architectural roadmap mapping system logic, scalability modules, and AI integration points.',
    metricLabel: 'Deliverable',
    metricValue: 'System Blueprint',
  },
  {
    number: '03',
    title: 'High-fidelity design',
    description:
      'Translate technical architecture into clean, accessible, user-centric interfaces with responsive layout precision.',
    metricLabel: 'Focus',
    metricValue: 'UI/UX & Accessibility',
  },
  {
    number: '04',
    title: 'Technical implementation',
    description:
      'Build resilient, modular codebases and scalable cloud-ready engines engineered for production stability.',
    metricLabel: 'Output',
    metricValue: 'Production Code',
  },
  {
    number: '05',
    title: 'Quality & integrity check',
    description:
      'Verify cross-viewport responsiveness, keyboard navigation, performance, and functional edge cases before release.',
    metricLabel: 'Verification',
    metricValue: 'Cross-Viewport QA',
  },
  {
    number: '06',
    title: 'Deployment & evolution',
    description:
      'Ship cleanly to production, monitor real-world telemetry, and iterate as business and technical needs grow.',
    metricLabel: 'Lifecycle',
    metricValue: 'Continuous Scale',
  },
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PROCESS_STAGES[activeIndex];

  return (
    <section id="expertise" className="process-section" aria-labelledby="process-heading">
      <div className="container">
        <div className="process-grid">
          {/* Left column: Heading + 6 stages */}
          <div className="process-content">
            <span className="section-eyebrow">Our Engineering Methodology</span>
            <h2 id="process-heading" className="process-heading">
              How we construct digital success.
            </h2>
            <p className="process-lead">
              A structured six-stage lifecycle designed to eliminate technical friction, maintain
              responsive precision, and deliver reliable software.
            </p>

            <ol className="process-list">
              {PROCESS_STAGES.map((stage, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={stage.number} className="process-item">
                    <button
                      type="button"
                      className={`process-step-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                    >
                      <span className="step-number" aria-hidden="true">
                        {stage.number}
                      </span>
                      <span className="step-body">
                        <span className="step-title">{stage.title}</span>
                        <span className="step-desc">{stage.description}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right column: Contained, overflow-proof architectural illustration */}
          <div className="process-visual-col">
            <div className="process-visual-card">
              <div className="visual-card-header">
                <div className="visual-badge">
                  <span className="visual-dot" aria-hidden="true" />
                  <span>Stage {activeStage.number} Active</span>
                </div>
                <span className="visual-meta">{activeStage.metricValue}</span>
              </div>

              <div className="visual-diagram-frame">
                <svg
                  className="visual-diagram-svg"
                  viewBox="0 0 480 380"
                  fill="none"
                  role="img"
                  aria-label={`Architectural blueprint diagram highlighting stage ${activeStage.number}: ${activeStage.title}`}
                >
                  {/* Subtle grid background */}
                  <rect width="480" height="380" rx="14" fill="#F8FAFC" />
                  <path
                    d="M40 0V380M120 0V380M200 0V380M280 0V380M360 0V380M440 0V380M0 60H480M0 140H480M0 220H480M0 300H480"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />

                  {/* Connecting pipeline lines */}
                  <path
                    d="M110 92H240M240 92H370M110 92V190M240 92V190M370 92V190M110 190H240M240 190H370M240 190V288"
                    stroke="#CBD5E1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Active highlight path */}
                  <path
                    d="M110 92H240V190H370"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />

                  {/* Stage nodes (01 - 06) */}
                  {[
                    { x: 52, y: 58, num: '01', label: 'Audit' },
                    { x: 182, y: 58, num: '02', label: 'Blueprint' },
                    { x: 312, y: 58, num: '03', label: 'Design' },
                    { x: 52, y: 156, num: '04', label: 'Build' },
                    { x: 182, y: 156, num: '05', label: 'Quality' },
                    { x: 312, y: 156, num: '06', label: 'Deploy' },
                  ].map((node, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <g
                        key={node.num}
                        onClick={() => setActiveIndex(idx)}
                        style={{ cursor: 'pointer' }}
                      >
                        <rect
                          x={node.x}
                          y={node.y}
                          width="116"
                          height="68"
                          rx="12"
                          fill={selected ? '#064E3B' : '#FFFFFF'}
                          stroke={selected ? '#0D9488' : '#CBD5E1'}
                          strokeWidth={selected ? '2.5' : '1.5'}
                        />
                        <text
                          x={node.x + 14}
                          y={node.y + 26}
                          fill={selected ? '#5EEAD4' : '#0D9488'}
                          fontSize="12"
                          fontWeight="700"
                          fontFamily="Inter, sans-serif"
                        >
                          {node.num}
                        </text>
                        <text
                          x={node.x + 14}
                          y={node.y + 48}
                          fill={selected ? '#FFFFFF' : '#0F172A'}
                          fontSize="14"
                          fontWeight="600"
                          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom system stability bar */}
                  <rect
                    x="52"
                    y="264"
                    width="376"
                    height="74"
                    rx="12"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="1.5"
                  />
                  <circle cx="84" cy="301" r="14" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
                  <path
                    d="M78 301L82.5 305.5L91 296.5"
                    stroke="#0D9488"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="110"
                    y="296"
                    fill="#0F172A"
                    fontSize="13.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                  >
                    Viewport-Safe Architecture
                  </text>
                  <text
                    x="110"
                    y="316"
                    fill="#64748B"
                    fontSize="12"
                    fontFamily="Inter, sans-serif"
                  >
                    Scales proportionally from 320px to 1440px+
                  </text>
                </svg>
              </div>

              <div className="visual-card-footer">
                <div>
                  <span className="footer-kicker">{activeStage.metricLabel}</span>
                  <strong className="footer-stage-name">
                    {activeStage.number}. {activeStage.title}
                  </strong>
                </div>
                <div className="visual-step-controls" aria-label="Cycle process stages">
                  <button
                    type="button"
                    className="step-cycle-btn"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === 0 ? PROCESS_STAGES.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous stage"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    className="step-cycle-btn"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === PROCESS_STAGES.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Next stage"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
