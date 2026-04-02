'use client';

import { DAY_NAMES, SERVICE_MAP } from '../../lib/data';

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  const date = new Date(+y, +m - 1, +d);
  return `${y}年${+m}月${+d}日(${DAY_NAMES[date.getDay()]})`;
}

export default function AdminDetailModal({ booking, onClose, onUpdateStatus }) {
  if (!booking) return null;

  const statusLabel =
    booking.status === 'confirmed'
      ? '確定'
      : booking.status === 'completed'
      ? '完了'
      : '取消';

  return (
    <div className="admin-modal-overlay active" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h3>予約詳細</h3>
        <div className="modal-body">
          <div className="detail-row">
            <span className="detail-label">予約番号</span>
            <span className="detail-value">{booking.id}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">お客様名</span>
            <span className="detail-value">{booking.customerName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">電話番号</span>
            <span className="detail-value">{booking.customerPhone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">メール</span>
            <span className="detail-value">{booking.customerEmail}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">メニュー</span>
            <span className="detail-value">
              {booking.serviceName} ({SERVICE_MAP[booking.service]?.duration || ''})
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">料金</span>
            <span className="detail-value">{booking.servicePrice}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">スタイリスト</span>
            <span className="detail-value">{booking.stylistName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">日時</span>
            <span className="detail-value">
              {formatDate(booking.date)} {booking.time}
            </span>
          </div>
          {booking.note && (
            <div className="detail-row">
              <span className="detail-label">備考</span>
              <span className="detail-value">{booking.note}</span>
            </div>
          )}
          <div className="detail-row">
            <span className="detail-label">ステータス</span>
            <span className="detail-value">
              <span className={`status-badge status-${booking.status}`}>
                {statusLabel}
              </span>
            </span>
          </div>
        </div>
        <div className="modal-actions">
          {booking.status === 'confirmed' ? (
            <>
              <button className="modal-action-btn outline" onClick={onClose}>
                閉じる
              </button>
              <button
                className="modal-action-btn danger"
                onClick={() => {
                  onUpdateStatus(booking.id, 'cancelled');
                  onClose();
                }}
              >
                キャンセル
              </button>
              <button
                className="modal-action-btn primary"
                onClick={() => {
                  onUpdateStatus(booking.id, 'completed');
                  onClose();
                }}
              >
                施術完了
              </button>
            </>
          ) : (
            <button className="modal-action-btn outline" onClick={onClose}>
              閉じる
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
