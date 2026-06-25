import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import NailVisualizer from './components/NailVisualizer';
import Gallery from './components/Gallery';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import BookingForm from './components/BookingForm';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedCustomDetails, setPreselectedCustomDetails] = useState('');

  const handleBookClick = () => {
    setPreselectedService('');
    setPreselectedCustomDetails('');
    setIsBookingOpen(true);
  };

  const handleServiceBook = (serviceName) => {
    setPreselectedService(serviceName);
    setPreselectedCustomDetails('');
    setIsBookingOpen(true);
  };

  const handleCustomStyleBook = (styleDesc) => {
    setPreselectedService('Custom Design (From Visualizer)');
    setPreselectedCustomDetails(styleDesc);
    setIsBookingOpen(true);
  };

  const handleCustomizeClick = () => {
    const customizerSection = document.getElementById('customizer');
    if (customizerSection) {
      customizerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onBookClick={handleBookClick} />
      
      <main>
        <Hero onBookClick={handleBookClick} onCustomizeClick={handleCustomizeClick} />
        <Services onBookService={handleServiceBook} />
        <NailVisualizer onBookCustomStyle={handleCustomStyleBook} />
        <Gallery />
        <About />
        <Testimonials />
      </main>

      <Footer />

      <BookingForm
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={preselectedService}
        preselectedCustomDetails={preselectedCustomDetails}
      />
    </>
  );
}

export default App;
