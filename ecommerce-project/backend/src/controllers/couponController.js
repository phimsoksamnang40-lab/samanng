const Coupon = require('../models/Coupon');
const { Op } = require('sequelize');

const couponController = {
  validateCoupon: async (req, res, next) => {
    try {
      const { code, cartTotal = 0 } = req.body;

      if (!code) {
        return res.status(400).json({ error: 'Coupon code is required.' });
      }

      const coupon = await Coupon.findOne({
        where: {
          code: code.trim().toUpperCase(),
          active: true,
          expirationDate: { [Op.gt]: new Date() }
        }
      });

      if (!coupon) {
        return res.status(404).json({ error: 'Invalid or expired coupon code.' });
      }

      let discountAmount = 0;
      if (coupon.discountType === 'percentage') {
        discountAmount = (Number(cartTotal) * Number(coupon.discountValue)) / 100;
      } else {
        discountAmount = Math.min(Number(coupon.discountValue), Number(cartTotal));
      }

      const finalTotal = Math.max(0, Number(cartTotal) - discountAmount);

      return res.json({
        valid: true,
        message: 'Coupon code applied successfully.',
        coupon: {
          id: coupon.id,
          code: coupon.code,
          discountType: coupon.discountType,
          discountValue: coupon.discountValue,
          discountAmount: Number(discountAmount.toFixed(2)),
          finalTotal: Number(finalTotal.toFixed(2))
        }
      });
    } catch (error) {
      next(error);
    }
  },

  applyCoupon: async (req, res, next) => {
    // Alias for backward compatibility
    return couponController.validateCoupon(req, res, next);
  },
};

module.exports = couponController;
