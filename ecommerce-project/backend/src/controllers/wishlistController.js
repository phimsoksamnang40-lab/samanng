const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const ProductImage = require('../models/ProductImage');

const wishlistController = {
  getWishlist: async (req, res, next) => {
    try {
      const wishlist = await Wishlist.findAll({
        where: { userId: req.user.id },
        include: [
          {
            model: Product,
            include: [{ model: ProductImage, as: 'images' }]
          }
        ]
      });

      return res.json(wishlist);
    } catch (error) {
      next(error);
    }
  },

  addToWishlist: async (req, res, next) => {
    try {
      const { productId } = req.params;

      const product = await Product.findByPk(productId);
      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }

      const [item, created] = await Wishlist.findOrCreate({
        where: { userId: req.user.id, productId }
      });

      if (!created) {
        return res.status(200).json({ message: 'Product already in wishlist.', item });
      }

      return res.status(201).json({ message: 'Product added to wishlist.', item });
    } catch (error) {
      next(error);
    }
  },

  removeFromWishlist: async (req, res, next) => {
    try {
      const { productId } = req.params;

      const item = await Wishlist.findOne({
        where: { userId: req.user.id, productId }
      });

      if (!item) {
        return res.status(404).json({ error: 'Product not found in wishlist.' });
      }

      await item.destroy();
      return res.json({ message: 'Product removed from wishlist.' });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = wishlistController;
