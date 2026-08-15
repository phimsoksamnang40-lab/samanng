const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Product = require('./Product');
const ProductVariant = require('./ProductVariant');

const ProductImage = sequelize.define('ProductImage', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'product_id',
    references: {
      model: Product,
      key: 'id',
    },
  },
  variantId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'variant_id',
    references: {
      model: ProductVariant,
      key: 'id',
    },
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'image_url',
  },
  isPrimary: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_primary',
  },
}, {
  tableName: 'product_images',
});

Product.hasMany(ProductImage, { foreignKey: 'productId', as: 'images' });
ProductImage.belongsTo(Product, { foreignKey: 'productId' });

ProductVariant.hasMany(ProductImage, { foreignKey: 'variantId', as: 'images' });
ProductImage.belongsTo(ProductVariant, { foreignKey: 'variantId' });

module.exports = ProductImage;
