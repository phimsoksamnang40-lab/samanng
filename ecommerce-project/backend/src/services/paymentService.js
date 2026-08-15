const Order = require('../models/Order');
const Payment = require('../models/Payment');

const paymentService = {
  processStripePayment: async (orderId, token, amount) => {
    // In actual production, you would use:
    // const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    // const charge = await stripe.charges.create({ amount: amount * 100, currency: 'usd', source: token });

    // Mock payment gateway confirmation
    const success = true; 
    const mockTransactionId = `ch_stripe_${Math.random().toString(36).substring(2, 15)}`;

    if (!success) {
      throw new Error('Payment gateway declined the transaction.');
    }

    // Save payment details
    const payment = await Payment.create({
      orderId,
      paymentMethod: 'Stripe',
      transactionId: mockTransactionId,
      status: 'completed',
      amount,
    });

    // Update order payment status
    const order = await Order.findByPk(orderId);
    if (order) {
      order.paymentStatus = 'paid';
      order.status = 'processing';
      await order.save();
    }

    return payment;
  },

  processRefund: async (paymentId) => {
    const payment = await Payment.findByPk(paymentId);
    if (!payment) throw new Error('Payment record not found.');

    payment.status = 'refunded';
    await payment.save();

    const order = await Order.findByPk(payment.orderId);
    if (order) {
      order.paymentStatus = 'refunded';
      order.status = 'cancelled';
      await order.save();
    }

    return payment;
  },
};

module.exports = paymentService;
