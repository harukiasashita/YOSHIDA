'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminDashboard from '../../components/admin/AdminDashboard';
import AdminBookingsTable from '../../components/admin/AdminBookingsTable';
import AdminCalendar from '../../components/admin/AdminCalendar';
import AdminDetailModal from '../../components/admin/AdminDetailModal';
import { SERVICE_MAP, STYLIST_MAP } from '../../lib/data';

// Seed demo data if localStorage is empty
function seedDemoData() {
  const existing = JSON.parse(localStorage.getItem('salon_bookings') || '[]');
  if (existing.length > 0) return;

  const today = new Date();
  const demos = [];
  const names = ['山田 花子', '鈴木 太郎', '高橋 美香', '佐々木 翔', '中村 あい', '小林 由美', '松本 健', '渡辺 さくら'];
  const services = ['cut', 'color', 'treatment', 'perm', 'headspa', 'special'];
  const stylists = ['tanaka', 'sato', 'kimura', 'any'];
  const times = ['10:00', '11:00', '12:00', '13:30', '14:00', '15:00', '16:30', '17:00'];

  for (let i = 0; i < 12; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + Math.floor(i / 2) - 1);
    if (d.getDay() === 2) d.setDate(d.getDate() + 1);

    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const svc = services[i % services.length];
    const sty = stylists[i % stylists.length];

    demos.push({
      id: 'BK' + (Date.now() + i).toString(36).toUpperCase(),
      service: svc,
      serviceName: SERVICE_MAP[svc].name,
      servicePrice: SERVICE_MAP[svc].price,
      stylist: sty,
      stylistName: STYLIST_MAP[sty],
      date: dateStr,
      time: times[i % times.length],
      customerName: names[i % names.length],
      customerPhone: '090-' + String(1000 + i * 111).slice(0, 4) + '-' + String(5000 + i * 222).slice(0, 4),
      customerEmail: 'demo' + i + '@example.com',
      note: i % 3 === 0 ? '前回と同じ感じでお願いします' : '',
      status: i < 2 ? 'completed' : i === 11 ? 'cancelled' : 'confirmed',
      createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    });
  }

  localStorage.setItem('salon_bookings', JSON.stringify(demos));
}

export default function AdminPage() {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [detailBookingId, setDetailBookingId] = useState(null);

  // Load bookings from localStorage
  const loadBookings = () => {
    const data = JSON.parse(localStorage.getItem('salon_bookings') || '[]');
    setBookings(data);
  };

  useEffect(() => {
    seedDemoData();
    loadBookings();
  }, []);

  const handleUpdateStatus = (id, status) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    localStorage.setItem('salon_bookings', JSON.stringify(updated));
  };

  const detailBooking = detailBookingId
    ? bookings.find((b) => b.id === detailBookingId) || null
    : null;

  return (
    <div className="admin-body">
      <AdminSidebar
        activeView={activeView}
        onViewChange={setActiveView}
        isOpen={sidebarOpen}
        onToggle={setSidebarOpen}
      />
      <main className="admin-main">
        {activeView === 'dashboard' && (
          <AdminDashboard
            bookings={bookings}
            onShowDetail={setDetailBookingId}
          />
        )}
        {activeView === 'bookings' && (
          <AdminBookingsTable
            bookings={bookings}
            onShowDetail={setDetailBookingId}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
        {activeView === 'calendar' && (
          <AdminCalendar
            bookings={bookings}
            onShowDetail={setDetailBookingId}
          />
        )}
      </main>

      {detailBooking && (
        <AdminDetailModal
          booking={detailBooking}
          onClose={() => setDetailBookingId(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
}
