'use client';

import { useState } from 'react';
import { DAY_NAMES } from '../../lib/data';

function todayStr() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

export default function AdminCalendar({ bookings, onShowDetail }) {
  const [calDate, setCalDate] = useState(new Date());

  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const todayDate = todayStr();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCalDate((d) => {
      const next = new Date(d);
      next.setMonth(next.getMonth() - 1);
      return next;
    });
  };
  const nextMonth = () => {
    setCalDate((d) => {
      const next = new Date(d);
      next.setMonth(next.getMonth() + 1);
      return next;
    });
  };

  const cells = [];

  // empty cells
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`e${i}`} className="admin-cal-cell empty" />);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const date = new Date(year, month, d);
    const dow = date.getDay();
    const isTuesday = dow === 2;
    const isToday = dateStr === todayDate;

    let cellClass = 'admin-cal-cell';
    if (isTuesday) cellClass += ' closed';
    if (isToday) cellClass += ' today';

    let dateClass = 'admin-cal-date';
    if (dow === 0) dateClass += ' sunday';
    if (dow === 6) dateClass += ' saturday';

    const dayBookings = bookings
      .filter((b) => b.date === dateStr)
      .sort((a, b) => a.time.localeCompare(b.time));

    cells.push(
      <div key={d} className={cellClass}>
        <div className={dateClass}>{d}</div>
        {isTuesday ? (
          <span style={{ fontSize: '0.65rem', color: 'var(--clr-muted)' }}>定休日</span>
        ) : (
          <>
            {dayBookings.slice(0, 3).map((b) => (
              <span
                key={b.id}
                className={`cal-booking-dot ${b.status}`}
                onClick={() => onShowDetail(b.id)}
              >
                {b.time} {b.customerName}
              </span>
            ))}
            {dayBookings.length > 3 && (
              <span style={{ fontSize: '0.6rem', color: 'var(--clr-muted)' }}>
                +{dayBookings.length - 3}件
              </span>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="view active">
      <div className="view-header">
        <h1>予約カレンダー</h1>
        <div className="view-actions">
          <button className="cal-btn" onClick={prevMonth}>‹</button>
          <span className="admin-cal-month">{`${year}年 ${month + 1}月`}</span>
          <button className="cal-btn" onClick={nextMonth}>›</button>
        </div>
      </div>
      <div className="admin-calendar">
        <div className="admin-cal-weekdays">
          {DAY_NAMES.map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="admin-cal-days">{cells}</div>
      </div>
    </div>
  );
}
