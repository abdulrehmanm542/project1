import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

import Home from '../pages/public/Home';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';

import Services from '../pages/customer/Services';
import BookAppointment from '../pages/customer/BookAppointment';
import MyBookings from '../pages/customer/MyBookings';

import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageServices from '../pages/admin/ManageServices';
import ManageSlots from '../pages/admin/ManageSlots';
import ManageBookings from '../pages/admin/ManageBookings';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
      <Route path="/book/:serviceId" element={<ProtectedRoute><BookAppointment /></ProtectedRoute>} />
      <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />

      <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/services" element={<AdminRoute><ManageServices /></AdminRoute>} />
      <Route path="/admin/slots" element={<AdminRoute><ManageSlots /></AdminRoute>} />
      <Route path="/admin/bookings" element={<AdminRoute><ManageBookings /></AdminRoute>} />
    </Routes>
  );
}
