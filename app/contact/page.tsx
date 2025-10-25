'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Navbar />
      <main className="contact-page">
        <div className="page-header">
          <div className="container">
            <h1>Contact Us</h1>
            <p>We'd love to hear from you!</p>
          </div>
        </div>

        <div className="container">
          <div className="contact-layout">
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3>Visit Us</h3>
                <p>123 Baker Street<br />Sweetville, CA 90210</p>
              </div>

              <div className="info-card">
                <div className="info-icon">📞</div>
                <h3>Call Us</h3>
                <p>(555) 123-4567</p>
                <p className="info-hours">Mon-Sat: 9AM - 6PM</p>
              </div>

              <div className="info-card">
                <div className="info-icon">✉️</div>
                <h3>Email Us</h3>
                <p>info@sweetdelights.com</p>
                <p className="info-hours">We reply within 24 hours</p>
              </div>

              <div className="info-card">
                <div className="info-icon">🕒</div>
                <h3>Business Hours</h3>
                <p>Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: Closed</p>
              </div>
            </div>

            <div className="contact-form-section">
              <h2>Send Us a Message</h2>
              {submitted ? (
                <div className="success-message" role="alert">
                  <div className="success-icon">✓</div>
                  <h3>Thank You!</h3>
                  <p>Your message has been sent successfully. We'll get back to you soon!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">
                      Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      aria-required="true"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">
                        Email <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-required="true"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">
                      Subject <span className="required">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      aria-required="true"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="order">Order Question</option>
                      <option value="custom">Custom Cake Request</option>
                      <option value="catering">Catering Services</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">
                      Message <span className="required">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      required
                      aria-required="true"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary submit-btn">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="map-section">
            <h2>Find Us on the Map</h2>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.6891494657416!2d-118.32506568478766!3d34.09843698060152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sweet Delights Location"
                aria-label="Google Maps showing Sweet Delights location"
              ></iframe>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .contact-page {
          min-height: 100vh;
        }

        .page-header {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
          color: white;
          padding: var(--spacing-2xl) 0;
          text-align: center;
        }

        .page-header h1 {
          color: white;
          margin-bottom: var(--spacing-sm);
        }

        .page-header p {
          font-size: 1.25rem;
          color: rgba(255,255,255,0.95);
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: var(--spacing-2xl);
          padding: var(--spacing-2xl) 0;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .info-card {
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          text-align: center;
        }

        .info-icon {
          font-size: 3rem;
          margin-bottom: var(--spacing-md);
        }

        .info-card h3 {
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-dark);
        }

        .info-card p {
          color: var(--color-text-light);
          margin-bottom: 0.5rem;
        }

        .info-hours {
          font-size: 0.875rem;
          font-style: italic;
        }

        .contact-form-section {
          background: white;
          padding: var(--spacing-2xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .contact-form-section h2 {
          margin-bottom: var(--spacing-xl);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-lg);
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
          color: var(--color-text-dark);
        }

        .required {
          color: var(--color-error);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: var(--spacing-sm);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: var(--color-primary);
          outline: none;
        }

        .form-group textarea {
          resize: vertical;
          font-family: var(--font-sans);
        }

        .submit-btn {
          width: 100%;
          padding: var(--spacing-md);
          font-size: 1.125rem;
        }

        .success-message {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        .success-icon {
          width: 80px;
          height: 80px;
          background: var(--color-success);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          margin: 0 auto var(--spacing-lg);
        }

        .success-message h3 {
          color: var(--color-success);
          margin-bottom: var(--spacing-md);
        }

        .success-message p {
          color: var(--color-text-light);
          font-size: 1.125rem;
        }

        .map-section {
          padding: var(--spacing-2xl) 0;
        }

        .map-section h2 {
          text-align: center;
          margin-bottom: var(--spacing-xl);
        }

        .map-container {
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 968px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
