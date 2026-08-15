const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Order = require('./Order');

const Shipping = sequelize.define('Shipping', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  orderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    field: 'order_id',
    references: {
      model: Order,
      key: 'id',
    },
  },
  carrier: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  trackingNumber: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'tracking_number',
  },
  status: {
    type: DataTypes.ENUM('pending', 'in_transit', 'delivered'),
    defaultValue: 'pending',
  },
  estimatedDelivery: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'estimated_delivery',
  },
}, {
  tableName: 'shippings',
});

Order.hasOne(Shipping, { foreignKey: 'orderId', as: 'shipping' });
Shipping.belongsTo(Order, { foreignKey: 'orderId' });

module.exports = Shipping;
