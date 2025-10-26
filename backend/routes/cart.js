const express = require('express');
const router = express.Router();

// Minimal stub endpoints so the frontend doesn't break.
router.get('/', (req, res) => {
  return res.status(200).json({ status: "1", payload: { items: [] } });
});

router.post('/add', (req, res) => {
  // expects productId, quantity, etc. For now return success.
  return res.status(200).json({ status: "1", payload: { message: 'Item added (stub)' } });
});

module.exports = router;
