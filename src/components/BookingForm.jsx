import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Clock, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

export default function BookingForm({ isOpen, onClose, preselectedService, preselectedCustomDetails }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    specialist: 'any',
    date: '',
    timeSlot: '',
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  // Watch for pre-selected options passed from parent components
  useEffect(() => {
    if (isOpen) {
      setStep(1); // Reset to step 1 when opening
      setFormData(prev => ({
        ...prev,
        service: preselectedService || prev.service,
        notes: preselectedCustomDetails ? `Custom Style: ${preselectedCustomDetails}` : prev.notes
      }));
    }
  }, [isOpen, preselectedService, preselectedCustomDetails]);

  if (!isOpen) return null;

  const servicesList = [
    'Aura Signature Manicure',
    'Structured Russian Manicure',
    'Gel Polish Manicure',
    'Aura Signature Pedicure',
    'Restorative Jelly Pedicure',
    'Full Set Gel-X Extensions',
    'Hard Gel Sculpted Overlays',
    'Minimalist Line & Dot Art',
    'Luxury 3D & Hand-Painted Art',
    'Custom Design (From Visualizer)'
  ];

  const specialists = [
    { id: 'any', name: 'Any Available Specialist' },
    { id: 'chloe', name: 'Chloe Vance (Art / Bridal)' },
    { id: 'elena', name: 'Elena Rostova (Russian Mani / Gel-X)' },
    { id: 'maya', name: 'Maya Lin (Natural Care / Pedicures)' }
  ];

  const timeSlots = [
    '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(4); // Show success screen
  };

  return (
    <div className="booking-modal-overlay" onClick={onClose}>
      <div className="booking-modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="booking-close-btn" onClick={onClose} aria-label="Close booking modal">
          <X size={24} />
        </button>

        {/* Progress Tracker (only show if not on success screen) */}
        {step < 4 && (
          <div className="booking-progress-wrapper">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }}></div>
            </div>
            <div className="progress-steps">
              <span className={`step-indicator ${step >= 1 ? 'active' : ''}`}>1. Service</span>
              <span className={`step-indicator ${step >= 2 ? 'active' : ''}`}>2. Schedule</span>
              <span className={`step-indicator ${step >= 3 ? 'active' : ''}`}>3. Details</span>
            </div>
          </div>
        )}

        {/* STEP 1: SERVICE AND ARTIST */}
        {step === 1 && (
          <form onSubmit={handleNext} className="booking-step-form">
            <h2>Select Service & Artist</h2>
            <p className="step-subtitle">What treatment would you like to receive and who should style you?</p>

            <div className="form-group">
              <label htmlFor="service">Select Service</label>
              <select
                name="service"
                id="service"
                value={formData.service}
                onChange={handleInputChange}
                required
              >
                <option value="" disabled>-- Choose a service --</option>
                {servicesList.map((srv, idx) => (
                  <option key={idx} value={srv}>{srv}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="specialist">Choose Specialist</label>
              <select
                name="specialist"
                id="specialist"
                value={formData.specialist}
                onChange={handleInputChange}
              >
                {specialists.map((sp) => (
                  <option key={sp.id} value={sp.id}>{sp.name}</option>
                ))}
              </select>
            </div>

            <div className="booking-footer-actions">
              <div></div> {/* Spacer */}
              <button type="submit" className="btn btn-primary btn-next-step">
                Continue to Schedule <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: DATE AND TIME */}
        {step === 2 && (
          <form onSubmit={handleNext} className="booking-step-form">
            <h2>Choose Date & Time</h2>
            <p className="step-subtitle">Select your preferred date and slot from our available calendar.</p>

            <div className="form-group">
              <label htmlFor="date">Appointment Date</label>
              <input
                type="date"
                name="date"
                id="date"
                value={formData.date}
                min={new Date().toISOString().split('T')[0]}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Time Slot</label>
              <div className="time-slots-grid">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`time-slot-btn ${formData.timeSlot === slot ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, timeSlot: slot }))}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <input type="hidden" name="timeSlot" value={formData.timeSlot} required />
              {!formData.timeSlot && <span className="input-helper-error">Please select a time slot.</span>}
            </div>

            <div className="booking-footer-actions">
              <button type="button" className="btn btn-secondary" onClick={handlePrev}>
                <ArrowLeft size={16} /> Back
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-next-step"
                disabled={!formData.date || !formData.timeSlot}
              >
                Continue to Details <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: CLIENT DETAILS */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="booking-step-form">
            <h2>Contact & Personal Details</h2>
            <p className="step-subtitle">Almost there! Provide your information to finalize your salon booking.</p>

            <div className="form-row-two">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="yourname@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="notes">Special Requests / Notes</label>
              <textarea
                name="notes"
                id="notes"
                rows="3"
                placeholder="Let us know if you want custom shapes, specific nail health requirements, or colors..."
                value={formData.notes}
                onChange={handleInputChange}
              ></textarea>
            </div>

            {/* Summary preview */}
            <div className="booking-summary-box glass-card">
              <h4>Booking Summary</h4>
              <div className="summary-details">
                <p><strong>Service:</strong> {formData.service}</p>
                <p><strong>Artist:</strong> {specialists.find(s => s.id === formData.specialist)?.name}</p>
                <p><strong>Schedule:</strong> {formData.date} at {formData.timeSlot}</p>
              </div>
            </div>

            <div className="booking-footer-actions">
              <button type="button" className="btn btn-secondary" onClick={handlePrev}>
                <ArrowLeft size={16} /> Back
              </button>
              <button type="submit" className="btn btn-primary btn-next-step">
                Confirm Booking <CheckCircle size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: SUCCESS CONFIRMATION */}
        {step === 4 && (
          <div className="booking-success-wrapper animate-fade-in">
            <CheckCircle size={64} className="success-icon" />
            <h2>Appointment Confirmed!</h2>
            <p className="success-msg">
              Thank you, <strong>{formData.name}</strong>. Your appointment has been registered. A confirmation email and text message with salon instructions have been sent to you.
            </p>

            <div className="success-summary-card glass-card">
              <h3>Appointment Details</h3>
              <div className="success-grid-details">
                <div className="s-detail">
                  <span className="s-label">Treatment</span>
                  <span className="s-val">{formData.service}</span>
                </div>
                <div className="s-detail">
                  <span className="s-label">Stylist</span>
                  <span className="s-val">{specialists.find(s => s.id === formData.specialist)?.name}</span>
                </div>
                <div className="s-detail">
                  <span className="s-label">Date</span>
                  <span className="s-val">{formData.date}</span>
                </div>
                <div className="s-detail">
                  <span className="s-label">Time Slot</span>
                  <span className="s-val">{formData.timeSlot}</span>
                </div>
              </div>
            </div>

            <button className="btn btn-primary success-done-btn" onClick={onClose}>
              Done & Return
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
