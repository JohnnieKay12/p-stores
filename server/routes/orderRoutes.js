const express = require('express');
const router = express.Router();

const { createOrder } = require('../controllers/orderController');

// Submit a new customer order
router.post('/', createOrder);

module.exports = router;
