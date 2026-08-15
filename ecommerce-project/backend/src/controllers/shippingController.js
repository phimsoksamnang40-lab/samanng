const Shipping = require('../models/Shipping');
const Order = require('../models/Order');

const shippingController = {
  getShippingStatus: async (req, res, next) => {
    try {
      const { orderId } = req.params;
      let shipping = await Shipping.findOne({ where: { orderId } });

      if (!shipping) {
        // Return friendly default if shipment not yet dispatched
        const order = await Order.findByPk(orderId);
        if (!order) {
          return res.status(404).json({ error: 'Order not found.' });
        }
        return res.json({
          orderId: Number(orderId),
          carrier: 'Standard Delivery',
          trackingNumber: null,
          status: 'pending',
          estimatedDelivery: null
        });
      }

      return res.json(shipping);
    } catch (error) {
      next(error);
    }
  },

  updateShippingStatus: async (req, res, next) => {
    try {
      const { orderId } = req.params;
      const { status, carrier, trackingNumber, estimatedDelivery } = req.body;

      let shipping = await Shipping.findOne({ where: { orderId } });

      if (!shipping) {
        shipping = await Shipping.create({
          orderId,
          carrier: carrier || 'FedEx Priority',
          trackingNumber: trackingNumber || `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
          status: status || 'in_transit',
          estimatedDelivery: estimatedDelivery || new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
        });
      } else {
        if (status) shipping.status = status;
        if (carrier) shipping.carrier = carrier;
        if (trackingNumber) shipping.trackingNumber = trackingNumber;
        if (estimatedDelivery) shipping.estimatedDelivery = estimatedDelivery;
        await shipping.save();
      }

      // Sync Order status if delivered
      if (status === 'delivered') {
        const order = await Order.findByPk(orderId);
        if (order) {
          order.status = 'delivered';
          await order.save();
        }
      }

      return res.json({ message: 'Shipment status updated successfully.', shipping });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = shippingController;
