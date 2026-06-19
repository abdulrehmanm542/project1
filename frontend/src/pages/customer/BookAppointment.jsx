import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById } from '../../api/service.api';
import { getSlotsByService } from '../../api/slot.api';
import { createBooking } from '../../api/booking.api';
import SlotCard from '../../components/slots/SlotCard';
import Navbar from '../../components/layout/Navbar';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';

export default function BookAppointment() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    Promise.all([getServiceById(serviceId), getSlotsByService(serviceId)])
      .then(([svcRes, slotsRes]) => {
        setService(svcRes.data.data);
        setSlots(slotsRes.data.data || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [serviceId]);

  const handleBook = async () => {
    if (!selectedSlot) { setError('Please select a time slot.'); return; }
    setError('');
    setSubmitting(true);
    try {
      await createBooking({ service_id: serviceId, slot_id: selectedSlot, notes });
      setSuccess('Appointment booked successfully!');
      setTimeout(() => navigate('/my-bookings'), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-50"><Navbar /><Loader /></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button onClick={() => navigate('/services')} className="text-blue-600 text-sm mb-4 hover:underline">&larr; Back to Services</button>

        {service && (
          <div className="bg-white rounded-xl border p-5 mb-6 shadow-sm">
            <h1 className="text-xl font-bold text-gray-800">{service.title}</h1>
            {service.description && <p className="text-gray-500 text-sm mt-1">{service.description}</p>}
            <div className="flex gap-4 mt-2 text-sm text-gray-600">
              <span>{service.duration_minutes} min</span>
              <span className="font-medium text-blue-600">{service.price > 0 ? `$${service.price}` : 'Free'}</span>
            </div>
          </div>
        )}

        <h2 className="text-lg font-semibold text-gray-700 mb-3">Select a Time Slot</h2>

        {error && <p className="text-red-500 text-sm mb-4 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
        {success && <p className="text-green-600 text-sm mb-4 bg-green-50 px-3 py-2 rounded-lg">{success}</p>}

        {slots.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No available slots for this service.</p>
        ) : (
          <div className="flex flex-col gap-3 mb-6">
            {slots.map((slot) => (
              <SlotCard
                key={slot.id}
                slot={slot}
                selected={selectedSlot === slot.id}
                onSelect={() => setSelectedSlot(slot.id)}
              />
            ))}
          </div>
        )}

        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700 block mb-1">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Any additional notes..."
          />
        </div>

        <Button onClick={handleBook} disabled={submitting || !selectedSlot} className="w-full">
          {submitting ? 'Booking...' : 'Confirm Booking'}
        </Button>
      </div>
    </div>
  );
}
