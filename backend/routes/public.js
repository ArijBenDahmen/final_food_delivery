// backend/routes/public.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/auth');

// Public endpoints expected by the Flutter frontend.
// The frontend uses '/api/sign_up' (with underscore) and '/api/login'.
// Wire those to the auth controller functions directly so behavior is consistent.
router.post('/sign_up', register);
router.post('/login', login);

// Keep backwards-compatible aliases
router.post('/signup', register);
router.post('/register', register);

module.exports = router;
