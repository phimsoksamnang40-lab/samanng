const express = require('express');
const router = express.Router();
const couponController = require('../controllers/couponController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/validate', authMiddleware, couponController.validateCoupon);
router.post('/apply', authMiddleware, couponController.applyCoupon);

module.exports = router;
