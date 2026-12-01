import { Link } from '../context/RouterContext.jsx';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="brand-mark" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="8" fill="#064E3B" />
                  <path
                    d="M19.5 10.2C18.3 8.8 16.5 8 14.4 8C10.8 8 8 10.7 8 14C8 17.3 10.8 20 14.4 20C16.6 20 18.4 19.1 19.6 17.6"
                    stroke="#2DD4BF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <circle cx="19.5" cy="14" r="2.1" fill="#FFFFFF" />
                </svg>
              </span>
              <span>
                Cynbit<span className="brand-dot">.</span>
              </span>
            </Link>
            <p className="footer-about">
              Cynbit Technologies Private Limited engineers AI automation systems, scalable cloud
              platforms, and high-performance digital architectures from Jaipur, India.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><Link to="/company">Our Story</Link></li>
              <li><Link to="/company">Leadership &amp; Team</Link></li>
              <li><Link to="/company">Social Impact</Link></li>
              <li><Link to="/contact">FAQ &amp; Support</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Expertise</h3>
            <ul className="footer-links">
              <li><Link to="/expertise">AI Automation</Link></li>
              <li><Link to="/expertise">Software Engineering</Link></li>
              <li><Link to="/expertise">Digital Growth</Link></li>
              <li><Link to="/expertise">Our Process</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Programs &amp; Contact</h3>
            <ul className="footer-links">
              <li><Link to="/bitelevate">BitElevate Program</Link></li>
              <li><Link to="/blog">Insights &amp; Blog</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href="mailto:opportunities@cynbit.in">opportunities@cynbit.in</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Cynbit Technologies Private Limited. All rights
            reserved.
          </p>
          <div className="footer-legal-links">
            <Link to="/contact">Pratap Nagar, Jaipur, RJ 302033</Link>
            <span aria-hidden="true">&middot;</span>
            <a href="mailto:support@cynbit.in">support@cynbit.in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
