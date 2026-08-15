const Order = require('../models/Order');
const Payment = require('../models/Payment');
const paymentService = require('../services/paymentService');

const paymentController = {
  createPayment: async (req, res, next) => {
    try {
      const { orderId, amount, paymentMethod = 'Stripe' } = req.body;

      if (!orderId || !amount) {
        return res.status(400).json({ error: 'orderId and amount are required.' });
      }

      const order = await Order.findByPk(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      // Generate client secret / payment intent reference
      const clientSecret = `pi_${Math.random().toString(36).substring(2, 12)}_secret_${Math.random().toString(36).substring(2, 10)}`;

      return res.status(200).json({
        message: 'Payment intent initialized.',
        clientSecret,
        orderId,
        amount
      });
    } catch (error) {
      next(error);
    }
  },

  verifyPayment: async (req, res, next) => {
    try {
      const { orderId, paymentToken, amount } = req.body;

      if (!orderId || !amount) {
        return res.status(400).json({ error: 'orderId and amount are required.' });
      }

      const payment = await paymentService.processStripePayment(orderId, paymentToken, amount);
      return res.status(200).json({
        message: 'Payment verified and captured successfully.',
        payment
      });
    } catch (error) {
      next(error);
    }
  },

  handleWebhook: async (req, res, next) => {
    try {
      // Stub for Stripe / PayPal Webhooks
      const event = req.body;
      console.log('[PAYMENT WEBHOOK EVENT RECEIVED]', event?.type || 'generic_event');

      return res.status(200).json({ received: true });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = paymentController;
