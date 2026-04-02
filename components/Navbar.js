'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} ref={navRef}>
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={closeMenu}>
          <span className="logo-text">LUMIÈRE</span>
          <span className="logo-sub">Beauty Salon</span>
        </a>
        <ul className={`nav-menu${menuOpen ? ' open' : ''}`}>
          <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
          <li><a href="#services" className="nav-link" onClick={closeMenu}>Services</a></li>
          <li><a href="#gallery" className="nav-link" onClick={closeMenu}>Gallery</a></li>
          <li><a href="#stylists" className="nav-link" onClick={closeMenu}>Stylists</a></li>
          <li><a href="#booking" className="nav-link nav-cta" onClick={closeMenu}>予約する</a></li>
        </ul>
        <button
          className="nav-toggle"
          aria-label="メニュー"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
