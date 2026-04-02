'use client';

import { useEffect, useRef } from 'react';

const STYLISTS = [
  {
    img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=500&q=80',
    name: '田中 美咲',
    role: 'Owner / Top Stylist',
    bio: '15年のキャリアを持つオーナースタイリスト。パリでの研修経験を活かした洗練されたスタイルが得意。',
    delay: '0s',
  },
  {
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80',
    name: '佐藤 結衣',
    role: 'Senior Stylist',
    bio: 'カラーリングのスペシャリスト。透明感のある外国人風カラーに定評あり。',
    delay: '0.15s',
  },
  {
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&q=80',
    name: '木村 あかり',
    role: 'Stylist',
    bio: 'トレンドに敏感な若手スタイリスト。SNSで話題のスタイルもお任せください。',
    delay: '0.3s',
  },
];

export default function StylistsSection() {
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
    <section className="stylists section" id="stylists">
      <div className="container">
        <div className="section-header reveal-up" ref={headerRef}>
          <span className="section-label">Stylists</span>
          <h2 className="section-title">スタイリスト</h2>
          <p className="section-desc">経験豊かなスタイリストがお待ちしています</p>
        </div>
        <div className="stylists-grid">
          {STYLISTS.map((s, i) => (
            <div
              key={i}
              className="stylist-card reveal-up"
              style={{ transitionDelay: s.delay }}
              ref={(el) => (cardRefs.current[i] = el)}
            >
              <div className="stylist-img">
                <img src={s.img} alt={s.name} loading="lazy" />
              </div>
              <div className="stylist-info">
                <h3>{s.name}</h3>
                <span className="stylist-role">{s.role}</span>
                <p>{s.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
