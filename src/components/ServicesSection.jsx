import './ServicesSection.css';

const SERVICE_PILLARS = [
  {
    id: 'ai-automation',
    tag: '01 / Cognitive Systems',
    title: 'AI Automation & Cognitive Systems',
    summary:
      'Intelligent execution systems engineered to automate complex workflows, document pipelines, and customer interactions.',
    capabilities: [
      'Autonomous AI Agents for lead & workflow coordination',
      'LLM Automation for document & data processing',
      'AI Voice Agents for natural human-machine support',
      'AI Stack Integration into existing enterprise SaaS',
    ],
  },
  {
    id: 'software-engineering',
    tag: '02 / Core Engineering',
    title: 'Custom Software Engineering & Cloud',
    summary:
      'Resilient full-stack applications and zero-trust cloud architectures built for high availability and long-term scale.',
    capabilities: [
      'Full-Stack Web & Mobile platform development',
      'High-uptime backend systems (99.9% reliability target)',
      'AWS & Azure cloud infrastructure with zero-trust security',
      'Legacy system migration to distributed architectures',
    ],
  },
  {
    id: 'growth-engineering',
    tag: '03 / Growth & ROI',
    title: 'Digital Marketing & Growth Engineering',
    summary:
      'Data-driven acquisition engines combining technical SEO, CRM automation, and conversion-focused web performance.',
    capabilities: [
      'Performance Ads (Google & Meta) built around ROI',
      'Technical SEO & Core Web Vitals optimization',
      'Automated CRM nurture & lead qualification pipelines',
      'Funnel optimization driven by user-behavior analytics',
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="services-section" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">What We Build</span>
          <h2 id="services-heading" className="section-title">
            End-to-end engineering, AI automation, and digital growth.
          </h2>
          <p className="section-desc">
            From autonomous AI workflows to enterprise cloud deployments, we deliver tailored
            software systems designed for measurable business impact.
          </p>
        </div>

        <div className="services-grid">
          {SERVICE_PILLARS.map((pillar) => (
            <article key={pillar.id} className="service-card">
              <span className="service-tag">{pillar.tag}</span>
              <h3 className="service-title">{pillar.title}</h3>
              <p className="service-summary">{pillar.summary}</p>
              <ul className="service-list">
                {pillar.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
