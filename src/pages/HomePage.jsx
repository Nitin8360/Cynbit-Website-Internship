import { Link } from '../context/RouterContext.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import ProcessSection from '../components/ProcessSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-pill">AI Automation &amp; Software Architecture</span>
            <h1 className="hero-title">
              Bridging technical precision with scalable digital growth.
            </h1>
            <p className="hero-subtitle">
              Cynbit Technologies builds autonomous AI agents, resilient full-stack platforms, and
              zero-trust cloud infrastructures engineered for modern businesses worldwide.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">
                Start a Project
              </Link>
              <Link to="/expertise" className="btn-secondary">
                Explore Expertise
              </Link>
            </div>
          </div>

          <div className="hero-metrics" aria-label="Core engineering highlights">
            <div className="metric-card">
              <strong>99.9%</strong>
              <span>Uptime-oriented backend systems</span>
            </div>
            <div className="metric-card">
              <strong>AI-First</strong>
              <span>Autonomous agents &amp; LLM workflows</span>
            </div>
            <div className="metric-card">
              <strong>Zero-Trust</strong>
              <span>AWS &amp; Azure cloud deployments</span>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />

      <ProcessSection />

      {/* BitElevate Highlight Banner */}
      <section className="info-section" aria-labelledby="home-bitelevate-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">BitElevate Program</span>
            <h2 id="home-bitelevate-heading" className="section-title">
              Transitioning aspiring developers to production execution.
            </h2>
            <p className="section-desc">
              Cynbit&rsquo;s flagship remote internship and engineering mentorship initiative for
              CS, BCA, MCA, and engineering students.
            </p>
          </div>

          <div className="cards-grid">
            <article className="info-card">
              <h3>Production Codebases</h3>
              <p>
                Work with structured GitHub repositories, CI/CD pipelines, and real databases
                rather than isolated toy exercises.
              </p>
            </article>
            <article className="info-card">
              <h3>Daily PR Reviews</h3>
              <p>
                Receive line-by-line mentor feedback focused on clean architecture, accessibility,
                and frontend/backend performance.
              </p>
            </article>
            <article className="info-card">
              <h3>Direct PPO &amp; Adaptive Paths</h3>
              <p>
                Specialize across Full Stack, Python &amp; AI Automation, or Cloud with verified
                certifications and pathways to paid engineering roles.
              </p>
            </article>
          </div>

          <div className="section-cta-row">
            <Link to="/bitelevate" className="btn-secondary">
              Explore BitElevate Curriculum &rarr;
            </Link>
          </div>
        </div>
      </section>

      <FaqSection />

      {/* Contact Section */}
      <section className="contact-section" aria-labelledby="home-contact-heading">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="section-eyebrow">Contact Cynbit</span>
            <h2 id="home-contact-heading" className="section-title">
              Let&rsquo;s build something resilient together.
            </h2>
            <p className="section-desc">
              Reach out to discuss custom software engineering, AI automation, or joining the
              BitElevate program.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <span className="detail-label">Office Address</span>
                <span>32/115 Pratap Nagar, Jaipur, Rajasthan 302033</span>
              </div>
              <div className="contact-detail-item">
                <span className="detail-label">Email</span>
                <span>opportunities@cynbit.in &middot; support@cynbit.in</span>
              </div>
              <div className="contact-detail-item">
                <span className="detail-label">Phone</span>
                <span>+91 89479 62667 &middot; +91 78912 09777</span>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
