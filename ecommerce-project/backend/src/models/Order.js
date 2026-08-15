const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');
const Address = require('./Address');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'user_id',
    references: {
      model: User,
      key: 'id',
    },
  },
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled'),
    defaultValue: 'pending',
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'total_amount',
  },
  shippingAddressId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'shipping_address_id',
    references: {
      model: Address,
      key: 'id',
    },
  },
  billingAddressId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'billing_address_id',
    references: {
      model: Address,
      key: 'id',
    },
  },
  paymentStatus: {
    type: DataTypes.ENUM('unpaid', 'paid', 'refunded', 'failed'),
    defaultValue: 'unpaid',
    field: 'payment_status',
  },
}, {
  tableName: 'orders',
});

User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

Order.belongsTo(Address, { as: 'shippingAddress', foreignKey: 'shippingAddressId' });
Order.belongsTo(Address, { as: 'billingAddress', foreignKey: 'billingAddressId' });

module.exports = Order;
