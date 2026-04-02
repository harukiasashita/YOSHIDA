'use client';

import { useEffect, useRef, useState } from 'react';

function useCounter(target, isVisible) {
  const [count, setCount] = useState(0);
  const animated = useRef(false);

  useEffect(() => {
    if (!isVisible || animated.current) return;
    animated.current = true;
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setCount(current);
    }, 25);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return count;
}

function StatCounter({ target, label }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const count = useCounter(target, visible);

  return (
    <div className="stat" ref={ref}>
      <span className="stat-number">{count.toLocaleString()}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function AboutSection() {
  const leftRef = useRef(null);
  const left2Ref = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );
    [leftRef, left2Ref, rightRef].forEach((r) => {
      if (r.current) observer.observe(r.current);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-images">
            <div className="about-img-main reveal-left" ref={leftRef}>
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80"
                alt="サロン内装"
                loading="lazy"
              />
            </div>
            <div
              className="about-img-sub reveal-left"
              ref={left2Ref}
              style={{ transitionDelay: '0.2s' }}
            >
              <img
                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&q=80"
                alt="サロン雰囲気"
                loading="lazy"
              />
            </div>
          </div>
          <div className="about-text reveal-right" ref={rightRef}>
            <span className="section-label">About Us</span>
            <h2 className="section-title">
              美と癒しの<br />特別な空間
            </h2>
            <div className="about-description">
              <p>
                LUMIÈRE Beauty Salonは、洗練された空間で最高のビューティー体験をお届けするプライベートサロンです。
              </p>
              <p>
                一人ひとりの個性を引き出し、内面から輝く美しさを追求します。厳選されたプロダクトと確かな技術で、あなただけの特別な時間をお約束します。
              </p>
            </div>
            <div className="about-stats">
              <StatCounter target={2500} label="お客様の笑顔" />
              <StatCounter target={6} label="年の実績" />
              <StatCounter target={98} label="%満足度" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
