'use client';

import Link from 'next/link';

export default function AdminSidebar({ activeView, onViewChange, isOpen, onToggle }) {
  const handleLink = (view) => {
    onViewChange(view);
    onToggle(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="mobile-header">
        <button className="sidebar-toggle" onClick={() => onToggle(!isOpen)} aria-label="メニュー">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <span className="mobile-logo">RAPPORT 管理</span>
      </header>

      {/* Sidebar */}
      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-logo">RAPPORT</span>
          <span className="sidebar-sub">管理画面</span>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`sidebar-link${activeView === 'dashboard' ? ' active' : ''}`}
            onClick={() => handleLink('dashboard')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
            </svg>
            ダッシュボード
          </button>
          <button
            className={`sidebar-link${activeView === 'bookings' ? ' active' : ''}`}
            onClick={() => handleLink('bookings')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            予約一覧
          </button>
          <button
            className={`sidebar-link${activeView === 'calendar' ? ' active' : ''}`}
            onClick={() => handleLink('calendar')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            カレンダー
          </button>
          <button
            className={`sidebar-link${activeView === 'services' ? ' active' : ''}`}
            onClick={() => handleLink('services')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" />
            </svg>
            メニュー管理
          </button>
        </nav>
        <div className="sidebar-footer">
          <Link href="/" className="sidebar-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
              <polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            サイトへ戻る
          </Link>
        </div>
      </aside>
    </>
  );
}
