'use client';

import { useEffect, useRef, useState } from 'react';
import { fetchServices } from '../lib/servicesApi';

const DELAYS = ['0s', '0.1s', '0.2s', '0.3s', '0.4s', '0.5s'];

export default function ServicesSection() {
  const [services, setServices] = useState([]);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    fetchServices().then(setServices).catch(console.error);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    cardRefs.current.forEach((r) => { if (r) observer.observe(r); });
    return () => observer.disconnect();
  }, [services]);

  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-header reveal-up" ref={headerRef}>
          <span className="section-label">Services</span>
          <h2 className="section-title">メニュー</h2>
          <p className="section-desc">お体の状態に合わせた最適なコースをご提案します</p>
        </div>
        <div className="services-grid">
          {services.map((svc, i) => (
            <div
              key={svc.id}
              className="service-card reveal-up"
              style={{ transitionDelay: DELAYS[i] || '0s' }}
              ref={(el) => (cardRefs.current[i] = el)}
            >
              <div className="service-img">
                <img src={svc.img} alt={svc.alt} loading="lazy" />
                <div className="service-overlay">
                  <span className="service-price">{svc.price}</span>
                </div>
              </div>
              <div className="service-info">
                <h3>{svc.name}</h3>
                <p>{svc.description}</p>
                <span className="service-duration">{svc.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
