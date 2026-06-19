import { useEffect, useState } from 'react';
import { getServices } from '../../api/service.api';
import ServiceCard from '../../components/services/ServiceCard';
import Navbar from '../../components/layout/Navbar';
import Loader from '../../components/common/Loader';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getServices()
      .then((res) => setServices(res.data.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Available Services</h1>
        {loading && <Loader />}
        {error && <p className="text-red-500 bg-red-50 px-4 py-3 rounded-lg">{error}</p>}
        {!loading && !error && services.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No services available at the moment.</p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
}
