'use client';

import { useState, useEffect } from 'react';

const SLIDES = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1920&q=80',
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-slider">
        {SLIDES.map((src, i) => (
          <div
            key={i}
            className={`hero-slide${i === currentSlide ? ' active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <p className="hero-pre animate-in">— Est. 2020 —</p>
        <h1 className="hero-title animate-in">
          <span>あなたの美しさを</span>
          <span>最高の形に</span>
        </h1>
        <p className="hero-subtitle animate-in">Where elegance meets artistry</p>
        <a href="#booking" className="hero-btn animate-in">Reserve Now</a>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
