import { Link } from '../context/RouterContext.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import ProcessSection from '../components/ProcessSection.jsx';

const CASE_STUDIES = [
  {
    tag: 'AI Automation',
    title: 'Autonomous Lead Qualification & CRM Sync',
    outcome: 'Eliminated manual intake bottlenecks by connecting LLM agents with CRM pipelines.',
  },
  {
    tag: 'Cloud & Backend',
    title: 'Zero-Trust Migration for Distributed Workloads',
    outcome: 'Transitioned legacy monolithic modules to containerized AWS & Azure deployments.',
  },
  {
    tag: 'Growth Engineering',
    title: 'Technical SEO & High-Conversion Web Architecture',
    outcome: 'Improved Core Web Vitals, responsive navigation, and organic search visibility.',
  },
];

export default function ExpertisePage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Expertise &amp; Services Hub</span>
          <h1 className="page-banner-title">
            Precision software engineering, AI systems, and growth infrastructure.
          </h1>
          <p className="page-banner-subtitle">
            Explore our technical capabilities, six-stage delivery framework, and production
            execution standards.
          </p>
        </div>
      </section>

      <ServicesSection />

      <ProcessSection />

      <section className="info-section" aria-labelledby="cases-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Case Studies</span>
            <h2 id="cases-heading" className="section-title">
              Proof of execution across industries.
            </h2>
          </div>

          <div className="cards-grid">
            {CASE_STUDIES.map((item) => (
              <article key={item.title} className="info-card">
                <span className="note-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.outcome}</p>
              </article>
            ))}
          </div>

          <div className="section-cta-row">
            <Link to="/contact" className="btn-primary">
              Discuss Your Architecture
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
