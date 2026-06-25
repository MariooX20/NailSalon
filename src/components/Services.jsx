import React, { useState } from 'react';
import { Clock, DollarSign, Check } from 'lucide-react';

export default function Services({ onBookService }) {
  const [activeTab, setActiveTab] = useState('manicure');

  const categories = [
    { id: 'manicure', label: 'Manicures' },
    { id: 'pedicure', label: 'Pedicures' },
    { id: 'extensions', label: 'Extensions' },
    { id: 'nailart', label: 'Custom Nail Art' },
  ];

  const serviceData = {
    manicure: [
      {
        name: 'Aura Signature Manicure',
        price: 45,
        duration: '45 mins',
        desc: 'Nail shaping, cuticle grooming, moisturizing hand massage with natural botanicals, and polished finish.',
        features: ['Organic lotions', 'Hydrating treatment', 'Warm towel wrap']
      },
      {
        name: 'Structured Russian Manicure',
        price: 75,
        duration: '75 mins',
        desc: 'Advanced dry manicure using specialized e-file bits for flawless cuticle removal, followed by structural base coat alignment.',
        features: ['Extreme cuticle precision', 'Nail reinforcement', 'High durability (4-6 weeks)']
      },
      {
        name: 'Gel Polish Manicure',
        price: 55,
        duration: '50 mins',
        desc: 'Standard signature manicure finished with premium LED-cured gel polish for a smudge-free, instant-dry high-shine finish.',
        features: ['LED-cured gel', 'Chip-free for 14+ days', 'Gentle removal process']
      }
    ],
    pedicure: [
      {
        name: 'Aura Signature Pedicure',
        price: 60,
        duration: '55 mins',
        desc: 'Rejuvenating foot soak, shaping, cuticle care, sole smoothing, scrub exfoliation, massage, and hot stone finish.',
        features: ['Epsom salt soak', 'Volcanic clay scrub', 'Hot stone massage']
      },
      {
        name: 'Restorative Jelly Pedicure',
        price: 85,
        duration: '70 mins',
        desc: 'A luxurious heat-retaining gelatinous foot bath that hydrates, exfoliates, and relieves joint/muscle soreness.',
        features: ['Scented jelly foot bath', 'Deep moisturizing mask', 'Extended reflexology massage']
      }
    ],
    extensions: [
      {
        name: 'Full Set Gel-X Extensions',
        price: 110,
        duration: '90 mins',
        desc: 'Full cover soft-gel extensions adhered with gel builder. Lightweight, flexible, and perfectly shaped for a natural look.',
        features: ['Soft-gel tips', 'Zero damage to natural nail', 'Custom shape choice']
      },
      {
        name: 'Hard Gel Sculpted Overlays',
        price: 125,
        duration: '110 mins',
        desc: 'Nails sculpted individually with hard gel over forms to add extreme length, durability, and customized shapes.',
        features: ['Form-sculpted nails', 'Ultra-durable build', 'Ideal for weak nails']
      }
    ],
    nailart: [
      {
        name: 'Minimalist Line & Dot Art',
        price: 25,
        duration: '20 mins',
        desc: 'Accent nails or full hand subtle geometries, metallic thin lines, dotting work, or chrome powders.',
        features: ['1-2 colors', 'Delicate designs', 'Modern minimalist appeal']
      },
      {
        name: 'Luxury 3D & Hand-Painted Art',
        price: 65,
        duration: '45 mins',
        desc: 'Complex, fully hand-painted custom art on all nails. Includes foils, charms, gems, 3D gel texturing, and custom drawings.',
        features: ['Hand-drawn illustration', '3D textures & pearls', 'Tailored consultation']
      }
    ]
  };

  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        <div className="section-header">
          <div className="badge">Services Menu</div>
          <h2>Exceptional Nail Care</h2>
          <p>Indulge in our range of meticulously curated services. We combine classic beauty with advanced modern practices.</p>
        </div>

        {/* Tab Buttons */}
        <div className="services-tabs glass-card">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active Tab Service List */}
        <div className="services-grid">
          {serviceData[activeTab].map((service, idx) => (
            <div key={idx} className="service-card glass-card">
              <div className="service-header">
                <h3>{service.name}</h3>
                <div className="service-price">${service.price}</div>
              </div>
              <div className="service-meta">
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{service.duration}</span>
                </div>
              </div>
              <p className="service-desc">{service.desc}</p>
              <div className="service-features">
                {service.features.map((feat, fIdx) => (
                  <span key={fIdx} className="feature-item">
                    <Check size={14} className="feature-icon" />
                    {feat}
                  </span>
                ))}
              </div>
              <button
                className="btn btn-secondary service-book-btn"
                onClick={() => onBookService(service.name)}
              >
                Select & Book
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
