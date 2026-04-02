'use client';

import { useState, useEffect, useRef } from 'react';

const GALLERY_ITEMS = [
  {
    img: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80',
    alt: 'ショートスタイル',
    category: 'short',
    label: 'Short',
    title: 'ハンサムショート',
  },
  {
    img: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80',
    alt: 'カラースタイル',
    category: 'color',
    label: 'Color',
    title: 'ラベンダーベージュ',
  },
  {
    img: 'https://images.unsplash.com/photo-1519735777090-ec97162dc266?w=600&q=80',
    alt: 'ロングスタイル',
    category: 'long',
    label: 'Long',
    title: '韓国風レイヤー',
  },
  {
    img: 'https://images.unsplash.com/photo-1554519515-242161756769?w=600&q=80',
    alt: 'ミディアムスタイル',
    category: 'medium',
    label: 'Medium',
    title: 'ゆるふわボブ',
  },
  {
    img: 'https://images.unsplash.com/photo-1620122303020-87ec826cf70f?w=600&q=80',
    alt: 'ショートボブ',
    category: 'short',
    label: 'Short',
    title: 'マッシュショート',
  },
  {
    img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80',
    alt: 'ハイライト',
    category: 'color',
    label: 'Color',
    title: 'バレイヤージュ',
  },
  {
    img: 'https://images.unsplash.com/photo-1541546006121-e8e5b57b8e6a?w=600&q=80',
    alt: 'ロングウェーブ',
    category: 'long',
    label: 'Long',
    title: 'ニュアンスウェーブ',
  },
  {
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    alt: 'ミディアムレイヤー',
    category: 'medium',
    label: 'Medium',
    title: 'くびれミディ',
  },
];

const FILTERS = ['all', 'short', 'medium', 'long', 'color'];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const headerRef = useRef(null);
  const filterRef = useRef(null);
  const itemRefs = useRef([]);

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
    if (filterRef.current) observer.observe(filterRef.current);
    itemRefs.current.forEach((r) => { if (r) observer.observe(r); });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="section-header reveal-up" ref={headerRef}>
          <span className="section-label">Gallery</span>
          <h2 className="section-title">スタイルギャラリー</h2>
          <p className="section-desc">最新のスタイル作品をご覧ください</p>
        </div>
        <div className="gallery-filter reveal-up" ref={filterRef}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`gallery-item reveal-up${
                activeFilter !== 'all' && item.category !== activeFilter ? ' hidden' : ''
              }`}
              data-category={item.category}
              ref={(el) => (itemRefs.current[i] = el)}
            >
              <img src={item.img} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-category">{item.label}</span>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
