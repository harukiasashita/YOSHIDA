'use client';

import { useState } from 'react';
import { DAY_NAMES } from '../../lib/data';

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  const date = new Date(+y, +m - 1, +d);
  return `${y}年${+m}月${+d}日(${DAY_NAMES[date.getDay()]})`;
}

const STATUS_MAP = {
  confirmed: ['確定', 'status-confirmed'],
  completed: ['完了', 'status-completed'],
  cancelled: ['取消', 'status-cancelled'],
};

export default function AdminBookingsTable({ bookings, onShowDetail, onUpdateStatus }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = bookings
    .filter((b) => {
      const matchSearch =
        !search ||
        b.customerName.toLowerCase().includes(search.toLowerCase()) ||
        b.customerPhone.includes(search);
      const matchStatus = statusFilter === 'all' || b.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || b.time.localeCompare(a.time)
    );

  return (
    <div className="view active">
      <div className="view-header">
        <h1>予約一覧</h1>
        <div className="view-actions">
          <div className="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="名前・電話番号で検索..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">すべて</option>
            <option value="confirmed">確定</option>
            <option value="completed">完了</option>
            <option value="cancelled">キャンセル</option>
          </select>
        </div>
      </div>
      <div className="table-container">
        {filtered.length === 0 ? (
          <p className="empty-state">予約データがありません</p>
        ) : (
          <table className="booking-table">
            <thead>
              <tr>
                <th>予約番号</th>
                <th>お客様名</th>
                <th>メニュー</th>
                <th>スタイリスト</th>
                <th>日時</th>
                <th>ステータス</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const [statusText, statusClass] = STATUS_MAP[b.status] || ['確定', 'status-confirmed'];
                return (
                  <tr key={b.id}>
                    <td>{b.id}</td>
                    <td>{b.customerName}</td>
                    <td>{b.serviceName}</td>
                    <td>{b.stylistName}</td>
                    <td>{formatDate(b.date)} {b.time}</td>
                    <td>
                      <span className={`status-badge ${statusClass}`}>{statusText}</span>
                    </td>
                    <td>
                      <button
                        className="action-btn btn-detail"
                        onClick={() => onShowDetail(b.id)}
                      >
                        詳細
                      </button>
                      {b.status === 'confirmed' && (
                        <>
                          <button
                            className="action-btn btn-complete"
                            onClick={() => onUpdateStatus(b.id, 'completed')}
                          >
                            完了
                          </button>
                          <button
                            className="action-btn btn-cancel"
                            onClick={() => onUpdateStatus(b.id, 'cancelled')}
                          >
                            取消
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
