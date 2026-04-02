'use client';

import { DAY_NAMES, SERVICE_MAP } from '../../lib/data';

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  const date = new Date(+y, +m - 1, +d);
  return `${y}年${+m}月${+d}日(${DAY_NAMES[date.getDay()]})`;
}

function todayStr() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

const STATUS_MAP = {
  confirmed: ['確定', 'status-confirmed'],
  completed: ['完了', 'status-completed'],
  cancelled: ['取消', 'status-cancelled'],
};

function BookingMini({ booking, showDate = false, onClick }) {
  const [statusText, statusClass] = STATUS_MAP[booking.status] || ['確定', 'status-confirmed'];
  const dateInfo = showDate
    ? `${booking.date.split('-').slice(1).map(Number).join('/')} `
    : '';

  return (
    <div className="booking-mini" onClick={() => onClick(booking.id)}>
      <span className="booking-mini-time">
        {dateInfo}{booking.time}
      </span>
      <div className="booking-mini-info">
        <span className="booking-mini-name">{booking.customerName}</span>
        <span className="booking-mini-detail">
          {booking.serviceName} / {booking.stylistName}
        </span>
      </div>
      <span className={`booking-mini-status status-badge ${statusClass}`}>
        {statusText}
      </span>
    </div>
  );
}

export default function AdminDashboard({ bookings, onShowDetail }) {
  const today = todayStr();
  const now = new Date();

  const todayBookings = bookings
    .filter((b) => b.date === today && b.status !== 'cancelled')
    .sort((a, b) => a.time.localeCompare(b.time));

  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  weekStart.setHours(0, 0, 0, 0);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const weekBookings = bookings.filter((b) => {
    const d = new Date(b.date);
    return d >= weekStart && d <= weekEnd && b.status !== 'cancelled';
  });

  const monthBookings = bookings.filter((b) => {
    const [y, m] = b.date.split('-');
    return (
      +y === now.getFullYear() &&
      +m === now.getMonth() + 1 &&
      b.status !== 'cancelled'
    );
  });

  const upcoming = bookings
    .filter((b) => b.date >= today && b.status === 'confirmed')
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
    .slice(0, 6);

  return (
    <div className="view active">
      <div className="view-header">
        <h1>ダッシュボード</h1>
        <p className="view-date">{formatDate(today)}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon" style={{ background: 'rgba(176,137,104,0.1)', color: 'var(--clr-accent)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div>
            <span className="stat-card-value">{todayBookings.length}</span>
            <span className="stat-card-label">本日の予約</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon" style={{ background: 'rgba(110,159,212,0.1)', color: '#6e9fd4' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
          </div>
          <div>
            <span className="stat-card-value">{weekBookings.length}</span>
            <span className="stat-card-label">今週の予約</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon" style={{ background: 'rgba(160,196,120,0.1)', color: '#a0c478' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
          </div>
          <div>
            <span className="stat-card-value">{monthBookings.length}</span>
            <span className="stat-card-label">今月の予約</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon" style={{ background: 'rgba(212,115,110,0.1)', color: '#d4736e' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div>
            <span className="stat-card-value">{bookings.length}</span>
            <span className="stat-card-label">総予約数</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header"><h3>本日の予約</h3></div>
          <div className="card-body">
            {todayBookings.length === 0 ? (
              <p className="empty-state">本日の予約はありません</p>
            ) : (
              todayBookings.map((b) => (
                <BookingMini key={b.id} booking={b} onClick={onShowDetail} />
              ))
            )}
          </div>
        </div>
        <div className="card">
          <div className="card-header"><h3>直近の予約</h3></div>
          <div className="card-body">
            {upcoming.length === 0 ? (
              <p className="empty-state">直近の予約はありません</p>
            ) : (
              upcoming.map((b) => (
                <BookingMini key={b.id} booking={b} showDate onClick={onShowDetail} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
