const sequelize = require('../config/db');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Inventory = require('../models/Inventory');

const orderService = {
  createOrderFromCart: async (userId, cartItems, shippingAddressId, billingAddressId) => {
    const transaction = await sequelize.transaction();

    try {
      // 1. Calculate total price and validate stock
      let totalAmount = 0;
      for (const item of cartItems) {
        const inventory = await Inventory.findOne({
          where: { variantId: item.variantId },
          transaction,
        });

        if (!inventory || inventory.quantity < item.quantity) {
          throw new Error(`Insufficient stock for item: ${item.ProductVariant.name}`);
        }

        totalAmount += Number(item.ProductVariant.price) * item.quantity;
      }

      // 2. Create the Order record
      const order = await Order.create({
        userId,
        shippingAddressId,
        billingAddressId,
        totalAmount,
        status: 'pending',
        paymentStatus: 'unpaid',
      }, { transaction });

      // 3. Create OrderItems & deduct quantities from Inventory
      for (const item of cartItems) {
        await OrderItem.create({
          orderId: order.id,
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.ProductVariant.price,
        }, { transaction });

        // Decrement inventory quantity
        await Inventory.decrement('quantity', {
          by: item.quantity,
          where: { variantId: item.variantId },
          transaction,
        });
      }

      await transaction.commit();
      return order;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};

module.exports = orderService;
