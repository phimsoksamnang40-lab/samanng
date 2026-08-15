const express = require('express');
const router = express.Router();
const shippingController = require('../controllers/shippingController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Customer / Authenticated user tracking
router.get('/:orderId', authMiddleware, shippingController.getShippingStatus);

// Admin shipment status update
router.put('/:orderId/status', authMiddleware, adminMiddleware, shippingController.updateShippingStatus);

module.exports = router;
