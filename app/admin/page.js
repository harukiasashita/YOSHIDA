'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminDashboard from '../../components/admin/AdminDashboard';
import AdminBookingsTable from '../../components/admin/AdminBookingsTable';
import AdminCalendar from '../../components/admin/AdminCalendar';
import AdminDetailModal from '../../components/admin/AdminDetailModal';
import AdminServicesEditor from '../../components/admin/AdminServicesEditor';
import { fetchBookings, updateBookingStatus } from '../../lib/bookingsApi';
import { fetchServices } from '../../lib/servicesApi';

export default function AdminPage() {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [detailBookingId, setDetailBookingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([fetchBookings(), fetchServices()])
      .then(([b, s]) => {
        setBookings(b);
        setServices(s);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    } catch (e) {
      alert('更新に失敗しました: ' + e.message);
    }
  };

  const detailBooking = detailBookingId
    ? bookings.find((b) => b.id === detailBookingId) || null
    : null;

  if (loading) {
    return (
      <div className="admin-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <p style={{ color: 'var(--clr-muted)' }}>読み込み中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <p style={{ color: '#d4736e' }}>接続エラー: {error}</p>
      </div>
    );
  }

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
          <AdminDashboard bookings={bookings} onShowDetail={setDetailBookingId} />
        )}
        {activeView === 'bookings' && (
          <AdminBookingsTable
            bookings={bookings}
            onShowDetail={setDetailBookingId}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
        {activeView === 'calendar' && (
          <AdminCalendar bookings={bookings} onShowDetail={setDetailBookingId} />
        )}
        {activeView === 'services' && (
          <AdminServicesEditor services={services} onServicesChange={setServices} />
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
