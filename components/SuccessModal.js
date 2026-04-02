'use client';

import { DAY_NAMES } from '../lib/data';

export default function SuccessModal({ booking, onClose }) {
  if (!booking) return null;

  const [y, m, d] = booking.date.split('-');
  const dateObj = new Date(+y, +m - 1, +d);
  const dayName = DAY_NAMES[dateObj.getDay()];

  return (
    <div className={`modal-overlay${booking ? ' active' : ''}`} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">✓</div>
        <h3>ご予約ありがとうございます</h3>
        <p>予約が完了しました。確認メールをお送りいたします。</p>
        <div className="modal-details">
          <div className="summary-row">
            <span className="summary-label">予約番号</span>
            <span className="summary-value">{booking.id}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">メニュー</span>
            <span className="summary-value">{booking.serviceName}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">スタイリスト</span>
            <span className="summary-value">{booking.stylistName}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">日時</span>
            <span className="summary-value">
              {y}年{+m}月{+d}日({dayName}) {booking.time}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">お名前</span>
            <span className="summary-value">{booking.customerName}</span>
          </div>
        </div>
        <button className="modal-btn" onClick={onClose}>
          閉じる
        </button>
      </div>
    </div>
  );
}
