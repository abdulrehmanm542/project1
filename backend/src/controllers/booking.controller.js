const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');
const { validateBooking } = require('../utils/validators');

const ALLOWED_STATUSES = ['pending', 'confirmed', 'cancelled', 'completed'];

const getMyBookings = async (req, res) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, services(title, duration_minutes, price), time_slots(start_time, end_time)')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Bookings fetched', data);
};

const getAllBookings = async (req, res) => {
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*, services(title), time_slots(start_time, end_time)')
    .order('created_at', { ascending: false });
  if (error) return errorResponse(res, error.message);

  // bookings.user_id → auth.users ← profiles.id (no direct FK), so fetch profiles separately
  const userIds = [...new Set(bookings.map((b) => b.user_id))];
  let profilesMap = {};
  if (userIds.length > 0) {
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, full_name, phone')
      .in('id', userIds);
    if (profiles) profiles.forEach((p) => { profilesMap[p.id] = p; });
  }

  const data = bookings.map((b) => ({ ...b, profiles: profilesMap[b.user_id] || null }));
  return successResponse(res, 'All bookings fetched', data);
};

const createBooking = async (req, res) => {
  const validationError = validateBooking(req.body);
  if (validationError) return errorResponse(res, validationError);

  const { service_id, slot_id, notes } = req.body;

  const { data: slot, error: slotError } = await supabase
    .from('time_slots')
    .select('*')
    .eq('id', slot_id)
    .single();
  if (slotError || !slot) return errorResponse(res, 'Slot not found', 404);
  if (!slot.is_available) return errorResponse(res, 'Slot is not available');
  if (slot.service_id !== service_id) return errorResponse(res, 'Slot does not belong to the selected service');

  const { data: existingBooking } = await supabase
    .from('bookings')
    .select('id')
    .eq('user_id', req.user.id)
    .eq('slot_id', slot_id)
    .maybeSingle();
  if (existingBooking) return errorResponse(res, 'You have already booked this slot');

  const { error: bookingError } = await supabase
    .from('bookings')
    .insert([{ user_id: req.user.id, service_id, slot_id, notes }]);
  if (bookingError) return errorResponse(res, bookingError.message);

  await supabase.from('time_slots').update({ is_available: false }).eq('id', slot_id);

  return successResponse(res, 'Appointment booked successfully', null, 201);
};

const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  if (!ALLOWED_STATUSES.includes(status)) {
    return errorResponse(res, `Invalid status. Allowed: ${ALLOWED_STATUSES.join(', ')}`);
  }

  const { data: booking, error: fetchError } = await supabase
    .from('bookings')
    .select('*')
    .eq('id', req.params.id)
    .single();
  if (fetchError || !booking) return errorResponse(res, 'Booking not found', 404);

  const { data, error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', req.params.id)
    .select()
    .single();
  if (error) return errorResponse(res, error.message);

  if (status === 'cancelled') {
    await supabase.from('time_slots').update({ is_available: true }).eq('id', booking.slot_id);
  }

  return successResponse(res, 'Booking status updated', data);
};

const cancelBooking = async (req, res) => {
  const { data: booking, error: fetchError } = await supabase
    .from('bookings')
    .select('*')
    .eq('id', req.params.id)
    .eq('user_id', req.user.id)
    .single();

  if (fetchError || !booking) return errorResponse(res, 'Booking not found', 404);
  if (booking.status === 'cancelled') return errorResponse(res, 'Booking is already cancelled');

  const { error } = await supabase
    .from('bookings')
    .update({ status: 'cancelled' })
    .eq('id', req.params.id);
  if (error) return errorResponse(res, error.message);

  await supabase.from('time_slots').update({ is_available: true }).eq('id', booking.slot_id);

  return successResponse(res, 'Booking cancelled successfully');
};

module.exports = { getMyBookings, getAllBookings, createBooking, updateBookingStatus, cancelBooking };
