import React, { useState } from 'react';
import { Sparkles, Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Info Column */}
        <div className="footer-col brand-col">
          <a href="#home" className="footer-logo">
            <Sparkles className="logo-icon" />
            <span>AURA</span>
            <span className="logo-sub">NAILS</span>
          </a>
          <p className="footer-desc">
            A premium sanctuary designed to pamper your hands and feet. We deliver high-end nail care, custom art, and rejuvenation treatments.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
          </div>
        </div>

        {/* Hours Column */}
        <div className="footer-col">
          <h3>Salon Hours</h3>
          <ul className="footer-hours">
            <li>
              <span className="day">Monday - Friday</span>
              <span className="time">9:00 AM - 8:00 PM</span>
            </li>
            <li>
              <span className="day">Saturday</span>
              <span className="time">10:00 AM - 6:00 PM</span>
            </li>
            <li>
              <span className="day">Sunday</span>
              <span className="time">Closed</span>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <ul className="footer-contact">
            <li>
              <Phone size={18} className="contact-icon" />
              <a href="tel:+15551234567">+1 (555) 123-4567</a>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <a href="mailto:hello@auranailsalon.com">hello@auranailsalon.com</a>
            </li>
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>123 Beauty Boulevard, Suite 400, New York, NY 10001</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-col">
          <h3>Join the Aura List</h3>
          <p className="newsletter-text">Subscribe to receive seasonal styling ideas, trends, and exclusive member discounts.</p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn" aria-label="Subscribe">
              <ArrowRight size={18} />
            </button>
          </form>
          {subscribed && <span className="newsletter-success">Subscribed successfully! See you in your inbox soon.</span>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {new Date().getFullYear()} Aura Beauty Salon. All rights reserved.</p>
          <div className="bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
