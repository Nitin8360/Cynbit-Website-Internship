import { useState } from 'react';
import './ContactForm.css';

const INITIAL_FORM_DATA = {
  fullName: '',
  email: '',
  company: '',
  industry: '',
  message: '',
};

const MAX_MESSAGE_LENGTH = 1000;
const MIN_MESSAGE_LENGTH = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates contact form fields and returns an errors object keyed by field name.
 * Pure helper so validation rules can be tested or reused independently.
 */
export function validateContactForm(data) {
  const errors = {};
  const trimmedName = data.fullName.trim();
  const trimmedEmail = data.email.trim();
  const trimmedMessage = data.message.trim();

  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
  } else if (data.message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

/**
 * Structured demo submission handler.
 * Replace the simulated delay with a real fetch() call when connecting a backend API.
 */
async function submitInquiryDemo(payload) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { ok: true, payload };
}

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear the field-level error as soon as the user updates that field
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prevent duplicate submissions while a request is in flight
    if (isSubmitting) return;

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalidField = Object.keys(validationErrors)[0];
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const sanitizedPayload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      industry: formData.industry.trim(),
      message: formData.message.trim(),
    };

    try {
      await submitInquiryDemo(sanitizedPayload);
      setIsSubmitted(true);
      setFormData(INITIAL_FORM_DATA);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setErrors({});
    setFormData(INITIAL_FORM_DATA);
  };

  const messageLength = formData.message.length;
  const isOverLimit = messageLength > MAX_MESSAGE_LENGTH;

  if (isSubmitted) {
    return (
      <div className="contact-success-box" role="status" aria-live="polite">
        <div className="success-icon-wrap" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13L9 17L19 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="success-title">Inquiry Received</h3>
        <p className="success-message">
          Thank you for contacting Cynbit Technologies. Your inquiry has been received successfully.
        </p>
        <button type="button" className="btn-reset-form" onClick={handleReset}>
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="contact-fullName" className="contact-label">
            Full Name <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g., Aarav Sharma"
            value={formData.fullName}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={`contact-input${errors.fullName ? ' has-error' : ''}`}
          />
          {errors.fullName && (
            <p id="error-fullName" className="field-error" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email" className="contact-label">
            Email Address <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`contact-input${errors.email ? ' has-error' : ''}`}
          />
          {errors.email && (
            <p id="error-email" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="contact-field">
          <label htmlFor="contact-company" className="contact-label">
            Company <span className="optional-tag">(Optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your organization name"
            value={formData.company}
            onChange={handleChange}
            disabled={isSubmitting}
            className="contact-input"
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-industry" className="contact-label">
            Industry <span className="optional-tag">(Optional)</span>
          </label>
          <input
            id="contact-industry"
            name="industry"
            type="text"
            placeholder="e.g., FinTech, SaaS, Healthcare"
            value={formData.industry}
            onChange={handleChange}
            disabled={isSubmitting}
            className="contact-input"
          />
        </div>

        <div className="contact-field contact-field-full">
          <div className="label-row">
            <label htmlFor="contact-message" className="contact-label">
              Your Message <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <span
              className={`char-counter${isOverLimit ? ' is-over' : ''}`}
              aria-live="polite"
            >
              {messageLength} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us about your project, technical goals, or inquiry..."
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            className={`contact-textarea${errors.message ? ' has-error' : ''}`}
          />
          {errors.message && (
            <p id="error-message" className="field-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="contact-actions">
        <button
          type="submit"
          className="btn-send-inquiry"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
        </button>
      </div>
    </form>
  );
}
