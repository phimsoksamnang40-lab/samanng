const Product = require('../models/Product');
const ProductVariant = require('../models/ProductVariant');
const ProductImage = require('../models/ProductImage');
const Category = require('../models/Category');
const Review = require('../models/Review');
const User = require('../models/User');
const { Op } = require('sequelize');

const productController = {
  getProducts: async (req, res, next) => {
    try {
      const { categoryId, search, minPrice, maxPrice, sortBy, order, page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      const whereClause = {};

      if (categoryId) {
        whereClause.categoryId = categoryId;
      }

      if (search) {
        whereClause.name = { [Op.iLike]: `%${search}%` };
      }

      if (minPrice || maxPrice) {
        whereClause.price = {};
        if (minPrice) whereClause.price[Op.gte] = Number(minPrice);
        if (maxPrice) whereClause.price[Op.lte] = Number(maxPrice);
      }

      whereClause.status = 'active';

      const sortColumn = sortBy || 'createdAt';
      const sortOrder = order || 'DESC';

      const { count, rows } = await Product.findAndCountAll({
        where: whereClause,
        include: [
          { model: ProductImage, as: 'images', where: { isPrimary: true }, required: false }
        ],
        order: [[sortColumn, sortOrder]],
        limit: Number(limit),
        offset: Number(offset),
      });

      return res.json({
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        products: rows,
      });
    } catch (error) {
      next(error);
    }
  },

  searchProducts: async (req, res, next) => {
    try {
      const { q = '', limit = 10 } = req.query;

      const products = await Product.findAll({
        where: {
          [Op.or]: [
            { name: { [Op.iLike]: `%${q}%` } },
            { description: { [Op.iLike]: `%${q}%` } },
            { sku: { [Op.iLike]: `%${q}%` } }
          ],
          status: 'active'
        },
        include: [{ model: ProductImage, as: 'images' }],
        limit: Number(limit)
      });

      return res.json(products);
    } catch (error) {
      next(error);
    }
  },

  getProductById: async (req, res, next) => {
    try {
      const product = await Product.findByPk(req.params.id, {
        include: [
          { model: Category },
          { model: ProductVariant, as: 'variants' },
          { model: ProductImage, as: 'images' },
          {
            model: Review,
            as: 'reviews',
            include: [{ model: User, attributes: ['id', 'name'] }]
          }
        ],
      });

      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }

      return res.json(product);
    } catch (error) {
      next(error);
    }
  },

  createProduct: async (req, res, next) => {
    try {
      const { categoryId, name, description, price, sku, status } = req.body;

      if (!name || !price || !sku) {
        return res.status(400).json({ error: 'Name, price, and SKU are required.' });
      }

      const existing = await Product.findOne({ where: { sku } });
      if (existing) {
        return res.status(400).json({ error: 'Product with this SKU already exists.' });
      }

      const product = await Product.create({
        categoryId: categoryId || null,
        name,
        description,
        price,
        sku,
        status: status || 'active'
      });

      return res.status(201).json({ message: 'Product created successfully.', product });
    } catch (error) {
      next(error);
    }
  },

  updateProduct: async (req, res, next) => {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }

      const { categoryId, name, description, price, sku, status } = req.body;

      if (categoryId !== undefined) product.categoryId = categoryId;
      if (name) product.name = name;
      if (description !== undefined) product.description = description;
      if (price !== undefined) product.price = price;
      if (sku) product.sku = sku;
      if (status) product.status = status;

      await product.save();

      return res.json({ message: 'Product updated successfully.', product });
    } catch (error) {
      next(error);
    }
  },

  deleteProduct: async (req, res, next) => {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }

      await product.destroy();
      return res.json({ message: 'Product deleted successfully.' });
    } catch (error) {
      next(error);
    }
  },

  addProductImages: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { imageUrl, isPrimary, variantId } = req.body;

      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }

      if (!imageUrl) {
        return res.status(400).json({ error: 'Image URL is required.' });
      }

      if (isPrimary) {
        await ProductImage.update({ isPrimary: false }, { where: { productId: id } });
      }

      const image = await ProductImage.create({
        productId: id,
        variantId: variantId || null,
        imageUrl,
        isPrimary: !!isPrimary
      });

      return res.status(201).json({ message: 'Product image uploaded successfully.', image });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = productController;
