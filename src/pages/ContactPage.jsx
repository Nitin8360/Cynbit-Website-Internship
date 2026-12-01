import ContactForm from '../components/ContactForm.jsx';
import FaqSection from '../components/FaqSection.jsx';

export default function ContactPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Contact &amp; Inquiries</span>
          <h1 className="page-banner-title">
            Start a project or apply to join Cynbit Technologies.
          </h1>
          <p className="page-banner-subtitle">
            Connect with our Jaipur engineering team for AI automation, custom software
            development, or BitElevate internship inquiries.
          </p>
        </div>
      </section>

      <section className="contact-section" aria-labelledby="contact-page-heading">
        <div className="container contact-grid">
          <div className="contact-copy">
            <h2 id="contact-page-heading" className="section-title">
              Direct channels
            </h2>
            <p className="section-desc">
              Our team typically responds within one business day to schedule a discovery call or
              review internship applications.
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

      <FaqSection />
    </>
  );
}
