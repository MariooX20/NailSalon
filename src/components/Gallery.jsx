import React, { useState } from 'react';
import { X, Search } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filters = [
    { id: 'all', label: 'All Work' },
    { id: 'pink', label: 'Pink & Rose' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'glam', label: 'Gold & Glamour' },
  ];

  const galleryItems = [
    {
      id: 1,
      title: 'Minimalist Rose Gold Lines',
      tag: 'pink',
      src: '/nail_art_pink.png',
      desc: 'Elegant signature shade #FF8DA1 with fine hand-painted gold geometric accents.'
    },
    {
      id: 2,
      title: 'Lace & Pearls Bridal Set',
      tag: 'bridal',
      src: '/nail_art_white.png',
      desc: 'Sophisticated sheer white manicure featuring intricate lace details and tiny pearls.'
    },
    {
      id: 3,
      title: 'Matte & Metallic Contrast',
      tag: 'glam',
      src: '/nail_art_gold.png',
      desc: 'Stiletto nails matching a matte blush base with high-shine gold chrome accents.'
    },
    {
      id: 4,
      title: 'Luxury Salon Ambience',
      tag: 'all',
      src: '/salon_interior.png',
      desc: 'Our modern, clean, and beautifully detailed salon interior.'
    }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.tag === activeFilter);

  return (
    <section id="gallery" className="gallery-section section-padding">
      <div className="container">
        <div className="section-header">
          <div className="badge">Portfolio Gallery</div>
          <h2>Our Creations</h2>
          <p>Get inspired by our artists\' latest designs. Click on any design to view it in full detail.</p>
        </div>

        {/* Gallery Filters */}
        <div className="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="gallery-item-card glass-card"
              onClick={() => setLightboxImage(item)}
            >
              <div className="gallery-img-wrapper">
                <img src={item.src} alt={item.title} className="gallery-img" />
                <div className="gallery-overlay">
                  <Search className="overlay-icon" size={24} />
                  <span>View Details</span>
                </div>
              </div>
              <div className="gallery-info">
                <h3>{item.title}</h3>
                <span className="gallery-tag">{item.tag.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="lightbox-overlay" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImage(null)}>
            <X size={32} />
          </button>
          <div className="lightbox-content glass-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage.src} alt={lightboxImage.title} className="lightbox-img" />
            <div className="lightbox-details">
              <h2>{lightboxImage.title}</h2>
              <p>{lightboxImage.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
