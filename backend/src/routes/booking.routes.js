const express = require('express');
const {
  getMyBookings,
  getAllBookings,
  createBooking,
  updateBookingStatus,
  cancelBooking,
} = require('../controllers/booking.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

const router = express.Router();

router.get('/my', authMiddleware, getMyBookings);
router.get('/', authMiddleware, adminMiddleware, getAllBookings);
router.post('/', authMiddleware, createBooking);
router.put('/:id/status', authMiddleware, adminMiddleware, updateBookingStatus);
router.delete('/:id', authMiddleware, cancelBooking);

module.exports = router;
