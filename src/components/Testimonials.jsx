import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      name: 'Sophia Mercer',
      service: 'Russian Manicure & Art',
      text: 'Aura is the absolute best nail salon I have ever visited. Elena is incredibly detailed. My Russian manicure lasted for five full weeks without a single lift or chip. The salon design is stunningly beautiful and very relaxing!',
      initials: 'SM'
    },
    {
      name: 'Isabella Vance',
      service: 'Gel-X Extensions & Custom Art',
      text: 'I booked Aura for my wedding nails, and Chloe completely exceeded my expectations. She custom-mixed the perfect shade of pink (#FF8DA1) to match my bridal dress and hand-painted gorgeous gold foil flowers. Truly an artist!',
      initials: 'IV'
    },
    {
      name: 'Olivia Martinez',
      service: 'Signature Pedicure & Natural Care',
      text: 'The hygiene standards here are spectacular. Knowing they autoclave their tools makes me feel so safe. Maya gives the most soothing massage ever during the signature pedicure. Aura is my weekly escape!',
      initials: 'OM'
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="testimonials-section section-padding">
      <div className="bg-decor bg-decor-pink" style={{ top: '30%', left: '-150px' }}></div>
      <div className="container">
        <div className="section-header">
          <div className="badge">Client Reviews</div>
          <h2>Loved by Our Guests</h2>
          <p>Read about the experiences of our regular clients who trust us with their nail wellness and styling.</p>
        </div>

        <div className="testimonial-slider-container glass-card">
          <button className="slider-nav-btn prev-btn" onClick={handlePrev} aria-label="Previous review">
            <ChevronLeft size={24} />
          </button>

          <div className="testimonial-content">
            <div className="stars-wrapper">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="star-icon" fill="var(--gold)" size={20} />
              ))}
            </div>
            
            <blockquote className="testimonial-quote">
              "{reviews[activeIndex].text}"
            </blockquote>

            <div className="testimonial-author">
              <div className="author-avatar">{reviews[activeIndex].initials}</div>
              <div className="author-info">
                <h3>{reviews[activeIndex].name}</h3>
                <span>{reviews[activeIndex].service}</span>
              </div>
            </div>
          </div>

          <button className="slider-nav-btn next-btn" onClick={handleNext} aria-label="Next review">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Carousel Dots */}
        <div className="slider-dots">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
