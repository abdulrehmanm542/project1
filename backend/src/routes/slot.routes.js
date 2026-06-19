const express = require('express');
const {
  getSlots,
  getSlotsByService,
  createSlot,
  updateSlot,
  deleteSlot,
} = require('../controllers/slot.controller');
const { authMiddleware, optionalAuthMiddleware } = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

const router = express.Router();

router.get('/', optionalAuthMiddleware, getSlots);
router.get('/service/:serviceId', optionalAuthMiddleware, getSlotsByService);
router.post('/', authMiddleware, adminMiddleware, createSlot);
router.put('/:id', authMiddleware, adminMiddleware, updateSlot);
router.delete('/:id', authMiddleware, adminMiddleware, deleteSlot);

module.exports = router;
