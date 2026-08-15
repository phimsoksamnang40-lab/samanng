const Shipping = require('../models/Shipping');

const shippingService = {
  createShipment: async (orderId, carrier) => {
    // Generate mock tracking number
    const trackingNumber = `TRK-${carrier.substring(0, 3).toUpperCase()}-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 5); // 5 days from now

    const shipping = await Shipping.create({
      orderId,
      carrier,
      trackingNumber,
      status: 'pending',
      estimatedDelivery,
    });

    return shipping;
  },

  updateShipmentStatus: async (shippingId, status) => {
    const shipping = await Shipping.findByPk(shippingId);
    if (!shipping) throw new Error('Shipment record not found.');

    shipping.status = status;
    await shipping.save();

    return shipping;
  },
};

module.exports = shippingService;
