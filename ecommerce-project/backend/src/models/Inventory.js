const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const ProductVariant = require('./ProductVariant');

const Inventory = sequelize.define('Inventory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  variantId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    field: 'variant_id',
    references: {
      model: ProductVariant,
      key: 'id',
    },
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  reorderLevel: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
    field: 'reorder_level',
  },
}, {
  tableName: 'inventories',
  timestamps: true,
  createdAt: false, // only updatedAt as defined in schema.sql
});

ProductVariant.hasOne(Inventory, { foreignKey: 'variantId', as: 'inventory' });
Inventory.belongsTo(ProductVariant, { foreignKey: 'variantId' });

module.exports = Inventory;
