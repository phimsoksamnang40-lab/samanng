const Cart = require('../models/Cart');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const ProductVariant = require('../models/ProductVariant');

const cartController = {
  getCart: async (req, res, next) => {
    try {
      let cart = await Cart.findOne({
        where: { userId: req.user.id },
        include: [
          {
            model: CartItem,
            as: 'items',
            include: [
              { model: Product },
              { model: ProductVariant }
            ]
          }
        ]
      });

      if (!cart) {
        cart = await Cart.create({ userId: req.user.id });
        cart.setDataValue('items', []);
      }

      return res.json(cart);
    } catch (error) {
      next(error);
    }
  },

  addItem: async (req, res, next) => {
    try {
      const { productId, variantId, quantity = 1 } = req.body;

      if (!productId || !variantId) {
        return res.status(400).json({ error: 'productId and variantId are required.' });
      }

      let cart = await Cart.findOne({ where: { userId: req.user.id } });
      if (!cart) {
        cart = await Cart.create({ userId: req.user.id });
      }

      let cartItem = await CartItem.findOne({
        where: { cartId: cart.id, productId, variantId }
      });

      if (cartItem) {
        cartItem.quantity += Number(quantity);
        await cartItem.save();
      } else {
        cartItem = await CartItem.create({
          cartId: cart.id,
          productId,
          variantId,
          quantity: Number(quantity)
        });
      }

      return res.status(201).json({ message: 'Item added to cart.', cartItem });
    } catch (error) {
      next(error);
    }
  },

  updateItem: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;

      const cart = await Cart.findOne({ where: { userId: req.user.id } });
      if (!cart) {
        return res.status(404).json({ error: 'Cart not found.' });
      }

      const cartItem = await CartItem.findOne({ where: { id, cartId: cart.id } });
      if (!cartItem) {
        return res.status(404).json({ error: 'Cart item not found.' });
      }

      cartItem.quantity = Number(quantity);
      await cartItem.save();

      return res.json({ message: 'Cart item updated.', cartItem });
    } catch (error) {
      next(error);
    }
  },

  removeItem: async (req, res, next) => {
    try {
      const { id } = req.params;
      const cart = await Cart.findOne({ where: { userId: req.user.id } });
      if (!cart) {
        return res.status(404).json({ error: 'Cart not found.' });
      }

      const cartItem = await CartItem.findOne({ where: { id, cartId: cart.id } });
      if (!cartItem) {
        return res.status(404).json({ error: 'Cart item not found.' });
      }

      await cartItem.destroy();
      return res.json({ message: 'Item removed from cart.' });
    } catch (error) {
      next(error);
    }
  },

  clearCart: async (req, res, next) => {
    try {
      const cart = await Cart.findOne({ where: { userId: req.user.id } });
      if (cart) {
        await CartItem.destroy({ where: { cartId: cart.id } });
      }
      return res.json({ message: 'Cart cleared successfully.' });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = cartController;
