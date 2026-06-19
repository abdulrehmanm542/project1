import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col gap-3">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
        {service.description && (
          <p className="text-gray-500 text-sm mt-1">{service.description}</p>
        )}
      </div>
      <div className="flex gap-4 text-sm text-gray-600">
        <span>{service.duration_minutes} min</span>
        <span className="font-medium text-blue-600">
          {service.price > 0 ? `$${service.price}` : 'Free'}
        </span>
      </div>
      <Button onClick={() => navigate(`/book/${service.id}`)} className="mt-auto w-full">
        Book Now
      </Button>
    </div>
  );
}
