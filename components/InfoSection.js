'use client';

import { useEffect, useRef } from 'react';

export default function InfoSection() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="info section" id="info">
      <div className="container">
        <div className="info-grid">
          <div className="info-map reveal-left" ref={leftRef}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.8280305184!2d139.7671!3d35.6812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDQwJzUyLjMiTiAxMznCsDQ2JzAxLjYiRQ!5e0!3m2!1sja!2sjp!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="サロン地図"
            />
          </div>
          <div className="info-details reveal-right" ref={rightRef}>
            <span className="section-label">Information</span>
            <h2 className="section-title">サロン情報</h2>
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h4>住所</h4>
                  <p>
                    〒150-0001<br />
                    東京都渋谷区神宮前3-15-8<br />
                    ルミエールビル 2F
                  </p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🕐</div>
                <div>
                  <h4>営業時間</h4>
                  <p>
                    平日 10:00 - 20:00<br />
                    土日祝 9:00 - 19:00<br />
                    定休日：毎週火曜日
                  </p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h4>お電話</h4>
                  <p>03-1234-5678</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🚃</div>
                <div>
                  <h4>アクセス</h4>
                  <p>
                    表参道駅 A2出口より徒歩5分<br />
                    明治神宮前駅 5番出口より徒歩7分
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
