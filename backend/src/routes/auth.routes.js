const express = require('express');
const { createProfile, getMe } = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/profile', createProfile);
router.get('/me', authMiddleware, getMe);

module.exports = router;
