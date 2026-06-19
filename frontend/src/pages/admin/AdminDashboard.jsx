import { useEffect, useState } from 'react';
import { getServices } from '../../api/service.api';
import { getSlots } from '../../api/slot.api';
import { getAllBookings } from '../../api/booking.api';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Loader from '../../components/common/Loader';

function StatCard({ label, value, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700',
    yellow: 'bg-yellow-50 text-yellow-700',
    green: 'bg-green-50 text-green-700',
    red: 'bg-red-50 text-red-700',
    gray: 'bg-gray-50 text-gray-700',
    purple: 'bg-purple-50 text-purple-700',
  };
  return (
    <div className={`rounded-xl p-5 ${colors[color]}`}>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm mt-1 font-medium">{label}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.allSettled([getServices(), getSlots(), getAllBookings()])
      .then(([svcRes, slotRes, bookRes]) => {
        const services = svcRes.status === 'fulfilled' ? (svcRes.value.data.data || []) : [];
        const slots = slotRes.status === 'fulfilled' ? (slotRes.value.data.data || []) : [];
        const bookings = bookRes.status === 'fulfilled' ? (bookRes.value.data.data || []) : [];

        if (bookRes.status === 'rejected') {
          setError('Could not load bookings: ' + bookRes.reason?.message);
        }

        setStats({
          services: services.length,
          slots: slots.length,
          total: bookings.length,
          pending: bookings.filter((b) => b.status === 'pending').length,
          confirmed: bookings.filter((b) => b.status === 'confirmed').length,
          cancelled: bookings.filter((b) => b.status === 'cancelled').length,
          completed: bookings.filter((b) => b.status === 'completed').length,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      {error && <p className="text-red-500 text-sm mb-4 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
      {loading ? (
        <Loader />
      ) : stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Services" value={stats.services} color="blue" />
          <StatCard label="Total Slots" value={stats.slots} color="purple" />
          <StatCard label="Total Bookings" value={stats.total} color="gray" />
          <StatCard label="Pending" value={stats.pending} color="yellow" />
          <StatCard label="Confirmed" value={stats.confirmed} color="blue" />
          <StatCard label="Cancelled" value={stats.cancelled} color="red" />
          <StatCard label="Completed" value={stats.completed} color="green" />
        </div>
      ) : null}
    </DashboardLayout>
  );
}
