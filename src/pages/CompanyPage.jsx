import { Link } from '../context/RouterContext.jsx';

export default function CompanyPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">About Cynbit Technologies</span>
          <h1 className="page-banner-title">
            Engineering digital architecture from Jaipur to the world.
          </h1>
          <p className="page-banner-subtitle">
            Incorporated in April 2024, Cynbit Technologies Private Limited unites AI automation,
            cloud infrastructure, and disciplined software engineering.
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="story-heading">
        <div className="container about-grid">
          <div className="about-story">
            <span className="section-eyebrow">Our Story &amp; Leadership</span>
            <h2 id="story-heading" className="section-title">
              Built on technical rigor and measurable outcomes.
            </h2>
            <p className="section-desc">
              Headquartered in Pratap Nagar, Jaipur, Rajasthan, Cynbit Technologies is led by Mohak
              Saini and a team of digital architects dedicated to turning complex operational
              bottlenecks into resilient software platforms.
            </p>
            <p className="section-desc about-secondary-copy">
              Every engagement begins with an engineering audit—eliminating invisible technical
              debt before scaling AI agents, full-stack applications, and cloud infrastructure.
            </p>
          </div>

          <div className="about-pillars">
            <article className="pillar-box">
              <h3>Our Mission</h3>
              <p>
                Empower growing enterprises with autonomous AI workflows, zero-trust cloud systems,
                and clean human-centered interfaces.
              </p>
            </article>
            <article className="pillar-box">
              <h3>Our Engineering Lab</h3>
              <p>
                A collaborative environment where full-stack engineers, AI specialists, and cloud
                architects ship production software daily.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="info-section" aria-labelledby="impact-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Social Impact &amp; Careers</span>
            <h2 id="impact-heading" className="section-title">
              Bridging the digital divide through community and mentorship.
            </h2>
          </div>

          <div className="cards-grid">
            <article className="info-card">
              <h3>Manav Seva Trust Partnership</h3>
              <p>
                Collaborating with community organizations like Manav Seva Trust to expand digital
                literacy and technology access.
              </p>
            </article>
            <article className="info-card">
              <h3>BitElevate Talent Ecosystem</h3>
              <p>
                Mentoring computer science and engineering students across India through structured
                remote internships and code reviews.
              </p>
            </article>
            <article className="info-card">
              <h3>Careers at Cynbit</h3>
              <p>
                Open opportunities for builders, problem-solvers, and engineers who value clean
                architecture and continuous learning.
              </p>
            </article>
          </div>

          <div className="section-cta-row">
            <Link to="/contact" className="btn-primary">
              Connect With Our Team
            </Link>
            <Link to="/bitelevate" className="btn-secondary">
              Explore BitElevate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
