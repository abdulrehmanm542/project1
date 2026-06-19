import Button from '../common/Button';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-green-100 text-green-700',
};

export default function BookingCard({ booking, onCancel }) {
  const start = booking.time_slots ? new Date(booking.time_slots.start_time) : null;
  const end = booking.time_slots ? new Date(booking.time_slots.end_time) : null;

  const dateStr = start
    ? start.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
    : 'N/A';
  const timeStr = start && end
    ? `${start.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })} – ${end.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}`
    : 'N/A';

  return (
    <div className="bg-white border rounded-xl p-5 flex flex-col gap-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">{booking.services?.title || 'Service'}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{dateStr}</p>
          <p className="text-sm text-gray-500">{timeStr}</p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusColors[booking.status] || 'bg-gray-100 text-gray-600'}`}>
          {booking.status}
        </span>
      </div>
      {booking.notes && (
        <p className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
          {booking.notes}
        </p>
      )}
      {onCancel && booking.status !== 'cancelled' && booking.status !== 'completed' && (
        <Button variant="danger" onClick={() => onCancel(booking.id)} className="self-start text-sm py-1.5">
          Cancel
        </Button>
      )}
    </div>
  );
}
