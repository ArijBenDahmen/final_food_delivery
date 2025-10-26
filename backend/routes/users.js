const express = require('express');
const { getUser, updateUser } = require('../controllers/users');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/:id', protect, getUser);
router.put('/:id', protect, updateUser);

module.exports = router;