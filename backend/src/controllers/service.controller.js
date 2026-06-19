const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');
const { validateService } = require('../utils/validators');

const getServices = async (req, res) => {
  const isAdmin = req.profile && req.profile.role === 'admin';
  let query = supabase.from('services').select('*').order('created_at', { ascending: false });
  if (!isAdmin) query = query.eq('is_active', true);
  const { data, error } = await query;
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Services fetched', data);
};

const getServiceById = async (req, res) => {
  const { data, error } = await supabase.from('services').select('*').eq('id', req.params.id).single();
  if (error || !data) return errorResponse(res, 'Service not found', 404);
  return successResponse(res, 'Service fetched', data);
};

const createService = async (req, res) => {
  const validationError = validateService(req.body);
  if (validationError) return errorResponse(res, validationError);
  const { title, description, duration_minutes, price } = req.body;
  const { data, error } = await supabase
    .from('services')
    .insert([{ title, description, duration_minutes: Number(duration_minutes), price: Number(price) || 0 }])
    .select()
    .single();
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Service created', data, 201);
};

const updateService = async (req, res) => {
  const validationError = validateService(req.body);
  if (validationError) return errorResponse(res, validationError);
  const { title, description, duration_minutes, price, is_active } = req.body;
  const { data, error } = await supabase
    .from('services')
    .update({ title, description, duration_minutes: Number(duration_minutes), price: Number(price) || 0, is_active })
    .eq('id', req.params.id)
    .select()
    .single();
  if (error || !data) return errorResponse(res, 'Service not found', 404);
  return successResponse(res, 'Service updated', data);
};

const deleteService = async (req, res) => {
  const { error } = await supabase.from('services').delete().eq('id', req.params.id);
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Service deleted');
};

module.exports = { getServices, getServiceById, createService, updateService, deleteService };
