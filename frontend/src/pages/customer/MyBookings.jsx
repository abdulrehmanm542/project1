import { useEffect, useState } from 'react';
import { getMyBookings, cancelBooking } from '../../api/booking.api';
import BookingCard from '../../components/bookings/BookingCard';
import Navbar from '../../components/layout/Navbar';
import Loader from '../../components/common/Loader';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = () => {
    setLoading(true);
    getMyBookings()
      .then((res) => setBookings(res.data.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try {
      await cancelBooking(id);
      fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Bookings</h1>
        {loading && <Loader />}
        {error && <p className="text-red-500 bg-red-50 px-4 py-3 rounded-lg mb-4">{error}</p>}
        {!loading && bookings.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">You have no bookings yet.</p>
          </div>
        )}
        <div className="flex flex-col gap-4">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} onCancel={handleCancel} />
          ))}
        </div>
      </div>
    </div>
  );
}
