const validateService = ({ title, duration_minutes, price }) => {
  if (!title || title.trim() === '') return 'Title is required.';
  if (!duration_minutes) return 'Duration is required.';
  if (Number(duration_minutes) <= 0) return 'Duration must be greater than 0.';
  if (price !== undefined && Number(price) < 0) return 'Price cannot be negative.';
  return null;
};

const validateSlot = ({ service_id, start_time, end_time }) => {
  if (!service_id) return 'Service ID is required.';
  if (!start_time) return 'Start time is required.';
  if (!end_time) return 'End time is required.';
  const start = new Date(start_time);
  const end = new Date(end_time);
  if (isNaN(start.getTime())) return 'Invalid start time.';
  if (isNaN(end.getTime())) return 'Invalid end time.';
  if (end <= start) return 'End time must be after start time.';
  if (start < new Date()) return 'Slot cannot be in the past.';
  return null;
};

const validateBooking = ({ service_id, slot_id }) => {
  if (!service_id) return 'Service ID is required.';
  if (!slot_id) return 'Slot ID is required.';
  return null;
};

module.exports = { validateService, validateSlot, validateBooking };
