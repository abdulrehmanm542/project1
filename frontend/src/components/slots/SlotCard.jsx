import Button from '../common/Button';

export default function SlotCard({ slot, selected, onSelect }) {
  const start = new Date(slot.start_time);
  const end = new Date(slot.end_time);

  const dateStr = start.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const startTime = start.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  const endTime = end.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

  return (
    <div
      className={`border rounded-xl p-4 flex items-center justify-between cursor-pointer transition-colors ${
        selected ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-400'
      }`}
      onClick={onSelect}
    >
      <div>
        <p className="font-medium text-gray-800">{dateStr}</p>
        <p className="text-sm text-gray-500">
          {startTime} – {endTime}
        </p>
      </div>
      <span
        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
          slot.is_available
            ? 'bg-green-100 text-green-700'
            : 'bg-gray-100 text-gray-500'
        }`}
      >
        {slot.is_available ? 'Available' : 'Taken'}
      </span>
    </div>
  );
}
