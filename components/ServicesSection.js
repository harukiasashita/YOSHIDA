'use client';

import { useEffect, useRef } from 'react';

const SERVICES = [
  {
    img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80',
    alt: 'カット',
    price: '¥6,600〜',
    name: 'Cut',
    desc: '骨格・髪質を見極めた似合わせカット。再現性の高いスタイルをご提案します。',
    duration: '60 min',
    delay: '0s',
  },
  {
    img: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&q=80',
    alt: 'カラー',
    price: '¥8,800〜',
    name: 'Color',
    desc: 'ダメージレスな薬剤で透明感のある仕上がりに。トレンドカラーもお任せください。',
    duration: '90 min',
    delay: '0.1s',
  },
  {
    img: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80',
    alt: 'トリートメント',
    price: '¥5,500〜',
    name: 'Treatment',
    desc: '髪の内部から補修する極上トリートメント。シルクのような手触りへ導きます。',
    duration: '45 min',
    delay: '0.2s',
  },
  {
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80',
    alt: 'パーマ',
    price: '¥11,000〜',
    name: 'Perm',
    desc: '柔らかな質感のデジタルパーマ・コールドパーマ。なりたい雰囲気を実現します。',
    duration: '120 min',
    delay: '0.3s',
  },
  {
    img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80',
    alt: 'ヘッドスパ',
    price: '¥4,400〜',
    name: 'Head Spa',
    desc: '頭皮の血行を促進し、極上のリラクゼーション体験を。疲れた心と体を癒します。',
    duration: '40 min',
    delay: '0.4s',
  },
  {
    img: 'https://images.unsplash.com/photo-1522338242992-e1a54571a37a?w=600&q=80',
    alt: 'スペシャルセット',
    price: '¥16,500〜',
    name: 'Special Set',
    desc: 'カット＋カラー＋トリートメントのフルコース。トータルビューティーをお届けします。',
    duration: '150 min',
    delay: '0.5s',
  },
];

export default function ServicesSection() {
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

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
  }, []);

  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-header reveal-up" ref={headerRef}>
          <span className="section-label">Services</span>
          <h2 className="section-title">メニュー</h2>
          <p className="section-desc">あなたに合った最適なメニューをご提案します</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((svc, i) => (
            <div
              key={i}
              className="service-card reveal-up"
              style={{ transitionDelay: svc.delay }}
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
                <p>{svc.desc}</p>
                <span className="service-duration">{svc.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
