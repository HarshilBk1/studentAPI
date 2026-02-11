const express = require('express');
const { register, login, deleteUser } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// PUBLIC ROUTES
router.post('/register', register);
router.post('/login', login);

// ADMIN ONLY
router.delete('/users/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
