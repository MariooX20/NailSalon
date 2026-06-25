import React from 'react';
import { Sparkles, Calendar, Wand2 } from 'lucide-react';

export default function Hero({ onBookClick, onCustomizeClick }) {
  return (
    <section id="home" className="hero-section">
      <div className="bg-decor bg-decor-pink"></div>
      <div className="bg-decor bg-decor-gold"></div>

      <div className="container hero-container">
        {/* Left text column */}
        <div className="hero-content animate-fade-in">
          <div className="badge">
            <Sparkles size={14} className="badge-icon" />
            <span>The Premier Nail Experience</span>
          </div>
          <h1>
            Artistry & <span className="text-highlight">Elegance</span> For Your Hands
          </h1>
          <p className="hero-description">
            Step into a luxury sanctuary designed to pamper and elevate. From minimalist, clean girl manicures to bold, custom hand-painted nail art, our expert specialists tailor every detail to your personal style.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onBookClick}>
              <Calendar size={18} />
              Book Appointment
            </button>
            <button className="btn btn-secondary" onClick={onCustomizeClick}>
              <Wand2 size={18} />
              Nail Customizer
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">5k+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">12+</span>
              <span className="stat-label">Master Artists</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">4.9★</span>
              <span className="stat-label">Google Rating</span>
            </div>
          </div>
        </div>

        {/* Right visual collage column */}
        <div className="hero-collage">
          <div className="collage-main-wrapper">
            <img
              src="/salon_interior.png"
              alt="Aura Luxury Salon Interior"
              className="collage-img collage-main"
            />
          </div>
          <div className="collage-sub-wrapper animate-float">
            <img
              src="/nail_art_pink.png"
              alt="Soft pink manicure art detail"
              className="collage-img collage-sub"
            />
          </div>
          {/* Accent golden badge */}
          <div className="collage-badge glass-card">
            <div className="badge-inner">
              <span className="badge-accent">#FF8DA1</span>
              <span className="badge-title">Signature Shade</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
