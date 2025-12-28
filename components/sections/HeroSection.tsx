'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  // Inline Styles for Buttons
  const primaryButtonStyle = {
    backgroundColor: '#d97706', // Amber-600
    color: '#ffffff',
    padding: '16px 32px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: '600',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background-color 0.3s ease',
  };

  const secondaryButtonStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(8px)',
    color: '#ffffff',
    padding: '16px 32px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    fontWeight: '600',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s ease',
  };

  return (
    <section style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', backgroundColor: '#171717' }}>
      
      {/* Background Slideshow */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 10 }} />
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={heroImages[currentSlide]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ position: 'absolute', height: '100%', width: '100%', objectFit: 'cover' }}
          />
        </AnimatePresence>
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 20, display: 'flex', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', padding: '0 20px', textAlign: 'center' }}>
        
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '24px', fontFamily: 'serif' }}>
          The Grand Luminaire
        </h1>

        <p style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '40px', color: '#e5e5e5' }}>
          Experience a sanctuary where elegance meets unforgettable moments.
        </p>

        {/* Buttons using Inline Styles */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <motion.button
            whileHover={{ backgroundColor: '#b45309', scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToNext}
            style={primaryButtonStyle}
          >
            Explore Now
            <ArrowRight size={20} />
          </motion.button>

          <motion.button
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => alert('Booking coming soon')}
            style={secondaryButtonStyle}
          >
            <Calendar size={20} />
            Book Your Stay
          </motion.button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', zIndex: 30, background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}
      >
        <ChevronDown size={40} />
      </button>

    </section>
  );
}