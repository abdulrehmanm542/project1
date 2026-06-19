import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../hooks/useAuth';

export default function Home() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Book Your Appointment</h1>
        <p className="text-xl text-gray-500 mb-10">
          Simple, fast, and hassle-free appointment scheduling for everyone.
        </p>
        <div className="flex justify-center gap-4">
          {isAuthenticated ? (
            isAdmin ? (
              <Link
                to="/admin"
                className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/services"
                className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition-colors"
              >
                View Services
              </Link>
            )
          ) : (
            <>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="border border-blue-600 text-blue-600 px-8 py-3 rounded-xl text-lg font-medium hover:bg-blue-50 transition-colors"
              >
                Login
              </Link>
            </>
          )}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Browse Services', desc: 'Explore all available services and find what suits you.' },
            { title: 'Pick a Time Slot', desc: 'Choose from available time slots that work for your schedule.' },
            { title: 'Confirm & Track', desc: 'Book instantly and track your appointment status in real time.' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
