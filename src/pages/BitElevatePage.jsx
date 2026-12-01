import { Link } from '../context/RouterContext.jsx';

const TRACKS = [
  {
    tag: 'Track 01',
    title: 'Full Stack Web Development',
    summary:
      'Build responsive React interfaces, RESTful APIs, and production databases with strict code quality.',
  },
  {
    tag: 'Track 02',
    title: 'Python & AI Automation',
    summary:
      'Design LLM workflows, autonomous task agents, and data processing pipelines for real business scenarios.',
  },
  {
    tag: 'Track 03',
    title: 'Cloud & DevOps Foundations',
    summary:
      'Learn CI/CD workflows, Git branching discipline, and scalable cloud deployment practices.',
  },
];

export default function BitElevatePage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">BitElevate Ecosystem</span>
          <h1 className="page-banner-title">
            Real-world remote internships for emerging software engineers.
          </h1>
          <p className="page-banner-subtitle">
            Tailored for CS, IT, BCA, MCA, and engineering students ready to bridge the gap between
            classroom theory and production engineering.
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="tracks-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Adaptive Learning Paths</span>
            <h2 id="tracks-heading" className="section-title">
              Choose a specialization aligned with modern industry stacks.
            </h2>
          </div>

          <div className="cards-grid">
            {TRACKS.map((track) => (
              <article key={track.title} className="info-card">
                <span className="note-tag">{track.tag}</span>
                <h3>{track.title}</h3>
                <p>{track.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="info-section" aria-labelledby="diaries-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Program Pillars &amp; Student Diaries</span>
            <h2 id="diaries-heading" className="section-title">
              Built around GitHub portfolios, daily PR reviews, and PPO readiness.
            </h2>
          </div>

          <div className="cards-grid">
            <article className="info-card">
              <h3>GitHub Portfolio Building</h3>
              <p>
                Every sprint produces clean, documented commits and deployable projects you can
                walk through in technical interviews.
              </p>
            </article>
            <article className="info-card">
              <h3>Daily Pull Request Reviews</h3>
              <p>
                Mentors review architecture, edge-case handling, and UI responsiveness line by line.
              </p>
            </article>
            <article className="info-card">
              <h3>Verified Certification &amp; PPO</h3>
              <p>
                Top performers earn verified completion credentials and direct pathways toward paid
                engineering roles at Cynbit.
              </p>
            </article>
          </div>

          <div className="section-cta-row">
            <Link to="/contact" className="btn-primary">
              Apply for BitElevate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
