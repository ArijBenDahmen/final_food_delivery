const express = require('express');
const router = express.Router();

// Minimal stub endpoints for orders
router.get('/', (req, res) => {
  return res.status(200).json({ status: "1", payload: { orders: [] } });
});

router.post('/create', (req, res) => {
  // expects order details; for now just respond success
  return res.status(200).json({ status: "1", payload: { message: 'Order created (stub)' } });
});

module.exports = router;
