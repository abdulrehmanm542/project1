import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { createProfile } from '../../api/auth.api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Navbar from '../../components/layout/Navbar';

export default function Register() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '', confirm_password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.full_name.trim()) errs.full_name = 'Full name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    if (!form.password) errs.password = 'Password is required.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirm_password) errs.confirm_password = 'Passwords do not match.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      });
      if (authError) throw new Error(authError.message);
      await createProfile({ id: data.user.id, full_name: form.full_name, phone: form.phone });
      navigate('/login');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center py-16 px-4">
        <div className="bg-white rounded-xl shadow-sm border p-8 w-full max-w-sm">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h1>
          {serverError && <p className="text-red-500 text-sm mb-4 bg-red-50 px-3 py-2 rounded-lg">{serverError}</p>}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input label="Full Name" name="full_name" value={form.full_name} onChange={handleChange} error={errors.full_name} placeholder="John Doe" />
            <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
            <Input label="Phone (optional)" name="phone" value={form.phone} onChange={handleChange} placeholder="03001234567" />
            <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} error={errors.password} placeholder="Min 6 characters" />
            <Input label="Confirm Password" type="password" name="confirm_password" value={form.confirm_password} onChange={handleChange} error={errors.confirm_password} placeholder="Repeat password" />
            <Button type="submit" disabled={loading} className="w-full mt-2">
              {loading ? 'Creating account...' : 'Register'}
            </Button>
          </form>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
