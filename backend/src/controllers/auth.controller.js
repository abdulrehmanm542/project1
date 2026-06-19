const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

const createProfile = async (req, res) => {
  const { id, full_name, phone } = req.body;
  if (!id || !full_name) {
    return errorResponse(res, 'ID and full name are required.');
  }

  const { data: existing } = await supabase.from('profiles').select('id').eq('id', id).single();
  if (existing) return errorResponse(res, 'Profile already exists.');

  const { error } = await supabase.from('profiles').insert([{ id, full_name, phone }]);
  if (error) return errorResponse(res, error.message);
  return successResponse(res, 'Profile created successfully', null, 201);
};

const getMe = async (req, res) => {
  return successResponse(res, 'User profile fetched', req.profile);
};

module.exports = { createProfile, getMe };
