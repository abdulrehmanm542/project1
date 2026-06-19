import { useEffect, useState } from 'react';
import { getSlots, createSlot, updateSlot, deleteSlot } from '../../api/slot.api';
import { getServices } from '../../api/service.api';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

const emptyForm = { service_id: '', start_time: '', end_time: '', is_available: true };

export default function ManageSlots() {
  const [slots, setSlots] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterService, setFilterService] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchSlots = () => {
    setLoading(true);
    Promise.all([getSlots(), getServices()])
      .then(([slotRes, svcRes]) => {
        setSlots(slotRes.data.data || []);
        setServices(svcRes.data.data || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchSlots(); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setError(''); setModalOpen(true); };
  const openEdit = (slot) => {
    setEditing(slot);
    setForm({
      service_id: slot.service_id,
      start_time: slot.start_time.slice(0, 16),
      end_time: slot.end_time.slice(0, 16),
      is_available: slot.is_available,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        start_time: new Date(form.start_time).toISOString(),
        end_time: new Date(form.end_time).toISOString(),
      };
      if (editing) {
        await updateSlot(editing.id, payload);
      } else {
        await createSlot(payload);
      }
      setModalOpen(false);
      fetchSlots();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this slot?')) return;
    try { await deleteSlot(id); fetchSlots(); }
    catch (err) { alert(err.message); }
  };

  const filtered = filterService ? slots.filter((s) => s.service_id === filterService) : slots;

  const fmtDate = (dt) => new Date(dt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Slots</h1>
        <Button onClick={openCreate}>+ Add Slot</Button>
      </div>

      <div className="mb-4">
        <select
          value={filterService}
          onChange={(e) => setFilterService(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Services</option>
          {services.map((svc) => <option key={svc.id} value={svc.id}>{svc.title}</option>)}
        </select>
      </div>

      {loading ? <Loader /> : (
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 text-left">
              <tr>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Start</th>
                <th className="px-4 py-3">End</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((slot) => (
                <tr key={slot.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800">{slot.services?.title || '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{fmtDate(slot.start_time)}</td>
                  <td className="px-4 py-3 text-gray-600">{fmtDate(slot.end_time)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${slot.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {slot.is_available ? 'Available' : 'Booked'}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <Button variant="outline" className="text-xs py-1 px-2" onClick={() => openEdit(slot)}>Edit</Button>
                    <Button variant="danger" className="text-xs py-1 px-2" onClick={() => handleDelete(slot.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="text-center text-gray-400 py-8">No slots found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Slot' : 'Add Slot'}>
        {error && <p className="text-red-500 text-sm mb-3 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Service</label>
            <select
              value={form.service_id}
              onChange={(e) => setForm({ ...form, service_id: e.target.value })}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a service</option>
              {services.map((svc) => <option key={svc.id} value={svc.id}>{svc.title}</option>)}
            </select>
          </div>
          <Input label="Start Time" type="datetime-local" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} required />
          <Input label="End Time" type="datetime-local" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })} required />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.is_available} onChange={(e) => setForm({ ...form, is_available: e.target.checked })} />
            Available
          </label>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save'}</Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
