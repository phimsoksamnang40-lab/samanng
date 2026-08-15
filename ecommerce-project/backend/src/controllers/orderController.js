const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const ProductVariant = require('../models/ProductVariant');
const Cart = require('../models/Cart');
const CartItem = require('../models/CartItem');
const Inventory = require('../models/Inventory');
const orderService = require('../services/orderService');
const emailService = require('../services/emailService');

const orderController = {
  createOrder: async (req, res, next) => {
    try {
      const { shippingAddressId, billingAddressId } = req.body;

      const cart = await Cart.findOne({
        where: { userId: req.user.id },
        include: [{
          model: CartItem,
          as: 'items',
          include: [{ model: ProductVariant }]
        }]
      });

      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ error: 'Cannot checkout with an empty cart.' });
      }

      const order = await orderService.createOrderFromCart(
        req.user.id,
        cart.items,
        shippingAddressId,
        billingAddressId
      );

      // Clear Cart items
      await CartItem.destroy({ where: { cartId: cart.id } });

      // Send Order confirmation (async)
      emailService.sendOrderConfirmation(req.user.email, order.id, order.totalAmount);

      return res.status(201).json({
        message: 'Order created successfully.',
        order
      });
    } catch (error) {
      next(error);
    }
  },

  getOrders: async (req, res, next) => {
    try {
      const orders = await Order.findAll({
        where: { userId: req.user.id },
        order: [['createdAt', 'DESC']]
      });
      return res.json(orders);
    } catch (error) {
      next(error);
    }
  },

  getOrderById: async (req, res, next) => {
    try {
      const order = await Order.findOne({
        where: { id: req.params.id, userId: req.user.id },
        include: [
          {
            model: OrderItem,
            as: 'items',
            include: [{ model: Product }, { model: ProductVariant }]
          }
        ]
      });

      if (!order) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      return res.json(order);
    } catch (error) {
      next(error);
    }
  },

  cancelOrder: async (req, res, next) => {
    try {
      const { id } = req.params;
      const order = await Order.findOne({
        where: { id, userId: req.user.id },
        include: [{ model: OrderItem, as: 'items' }]
      });

      if (!order) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      if (['shipped', 'delivered', 'cancelled'].includes(order.status)) {
        return res.status(400).json({ error: `Cannot cancel an order that is already ${order.status}.` });
      }

      order.status = 'cancelled';
      await order.save();

      // Restore inventory quantities
      if (order.items) {
        for (const item of order.items) {
          if (item.variantId) {
            await Inventory.increment('quantity', {
              by: item.quantity,
              where: { variantId: item.variantId }
            });
          }
        }
      }

      return res.json({ message: 'Order cancelled successfully.', order });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = orderController;
