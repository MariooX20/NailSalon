import React from 'react';
import { ShieldCheck, Heart, Sparkles, Smile } from 'lucide-react';

export default function About() {
  const coreValues = [
    {
      icon: <ShieldCheck className="value-icon" size={24} />,
      title: 'Medical-Grade Sterilization',
      desc: 'Your health is our priority. We employ autoclave sterilization and single-use kits for every single guest.'
    },
    {
      icon: <Heart className="value-icon" size={24} />,
      title: 'Premium & Cruelty-Free',
      desc: 'We curate non-toxic, vegan, and long-lasting luxury polishes including Gelish, OPI, and our custom vegan line.'
    },
    {
      icon: <Sparkles className="value-icon" size={24} />,
      title: 'Expert Artistry',
      desc: 'Our staff are certified artists who undergo regular training in modern European and Asian nail techniques.'
    },
    {
      icon: <Smile className="value-icon" size={24} />,
      title: 'Relaxation & Comfort',
      desc: 'Enjoy complimentary herbal tea, warm shoulder wraps, and ergonomic seating designed to melt stress away.'
    }
  ];

  const team = [
    {
      name: 'Chloe Vance',
      role: 'Master Nail Artist & Founder',
      specialty: 'Japanese 3D Gel Art & Custom Bridal',
      bio: 'With over 10 years of experience in Tokyo and New York, Chloe designs one-of-a-kind nail concepts that reflect individual personalities.',
      initials: 'CV'
    },
    {
      name: 'Elena Rostova',
      role: 'Acrylic & Extensions Specialist',
      specialty: 'Russian Manicure & Extreme Lengths',
      bio: 'Elena is renowned for her precise Russian cuticle care and flawless, natural-looking gel extensions that last for weeks.',
      initials: 'ER'
    },
    {
      name: 'Maya Lin',
      role: 'Nail Health & Natural Care Specialist',
      specialty: 'Aromatherapy Pedicures & Restorative Care',
      bio: 'Maya focuses on nail rehabilitation and health-centered services, combining clean beauty with holistic wellness treatments.',
      initials: 'ML'
    }
  ];

  return (
    <section id="about" className="about-section section-padding">
      <div className="container">
        {/* Story Part */}
        <div className="about-story-grid">
          <div className="about-story-content">
            <div className="badge">Our Philosophy</div>
            <h2>Nails as an Extension of Your Creative Self</h2>
            <p className="about-lead">
              Aura Nails was founded with a clear vision: to create a space that transcends the standard salon visit, merging medical-grade hygiene with runway-worthy artistry.
            </p>
            <p>
              We believe your nails are a canvas. Whether you prefer a subtle, naked-nail look or full set hand-painted masterpieces, our team is dedicated to bringing your unique ideas to life in a warm, relaxing atmosphere.
            </p>
          </div>
          <div className="about-story-visual">
            <div className="visual-card-wrapper">
              <img src="/nail_art_white.png" alt="Bridal nail detail" className="story-img" />
              <div className="experience-badge glass-card">
                <span className="years">10+</span>
                <span className="exp-text">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Standards Grid */}
        <div className="values-container">
          <div className="section-header">
            <div className="badge">Why Aura</div>
            <h2>Uncompromising Standards</h2>
            <p>We pride ourselves on offering a clean, clean-ingredient, and highly specialized experience.</p>
          </div>
          <div className="values-grid">
            {coreValues.map((value, idx) => (
              <div key={idx} className="value-card glass-card">
                <div className="icon-wrapper">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="team-container">
          <div className="section-header">
            <div className="badge">Meet the Artists</div>
            <h2>Master Specialists</h2>
            <p>Our team of highly-trained nail designers and extension experts are ready to curate your look.</p>
          </div>
          <div className="team-grid">
            {team.map((artist, idx) => (
              <div key={idx} className="artist-card glass-card">
                <div className="artist-avatar-wrapper">
                  <div className="artist-avatar-initials">{artist.initials}</div>
                </div>
                <div className="artist-info">
                  <h3>{artist.name}</h3>
                  <div className="artist-role">{artist.role}</div>
                  <span className="artist-specialty-badge">{artist.specialty}</span>
                  <p className="artist-bio">{artist.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
