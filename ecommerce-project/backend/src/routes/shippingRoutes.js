const express = require('express');
const router = express.Router();
const shippingController = require('../controllers/shippingController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/:orderId', authMiddleware, shippingController.getShippingStatus);

module.exports = router;
