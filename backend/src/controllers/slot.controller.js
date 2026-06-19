const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');
const { validateSlot } = require('../utils/validators');

const getSlots = async (req, res) => {
  const isAdmin = req.profile && req.profile.role === 'admin';
  let query = supabase
    .from('time_slots')
    .select('*, services(title)')
    .order('start_time', { ascending: true });
  if (!isAdmin) query = query.eq('is_available', true);
  const { data, error } = await query;
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Slots fetched', data);
};

const getSlotsByService = async (req, res) => {
  const isAdmin = req.profile && req.profile.role === 'admin';
  let query = supabase
    .from('time_slots')
    .select('*')
    .eq('service_id', req.params.serviceId)
    .order('start_time', { ascending: true });
  if (!isAdmin) query = query.eq('is_available', true);
  const { data, error } = await query;
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Slots fetched', data);
};

const createSlot = async (req, res) => {
  const validationError = validateSlot(req.body);
  if (validationError) return errorResponse(res, validationError);
  const { service_id, start_time, end_time } = req.body;
  const { data, error } = await supabase
    .from('time_slots')
    .insert([{ service_id, start_time, end_time }])
    .select()
    .single();
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Slot created', data, 201);
};

const updateSlot = async (req, res) => {
  const { service_id, start_time, end_time, is_available } = req.body;
  const updates = {};
  if (service_id !== undefined) updates.service_id = service_id;
  if (start_time !== undefined) updates.start_time = start_time;
  if (end_time !== undefined) updates.end_time = end_time;
  if (is_available !== undefined) updates.is_available = is_available;

  const { data, error } = await supabase
    .from('time_slots')
    .update(updates)
    .eq('id', req.params.id)
    .select()
    .single();
  if (error || !data) return errorResponse(res, 'Slot not found', 404);
  return successResponse(res, 'Slot updated', data);
};

const deleteSlot = async (req, res) => {
  const { error } = await supabase.from('time_slots').delete().eq('id', req.params.id);
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Slot deleted');
};

module.exports = { getSlots, getSlotsByService, createSlot, updateSlot, deleteSlot };
