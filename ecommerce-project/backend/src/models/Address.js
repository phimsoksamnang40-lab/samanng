const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Address = sequelize.define('Address', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
    references: {
      model: User,
      key: 'id',
    },
  },
  addressLine1: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'address_line1',
  },
  addressLine2: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'address_line2',
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  state: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  postalCode: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'postal_code',
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  addressType: {
    type: DataTypes.ENUM('shipping', 'billing'),
    defaultValue: 'shipping',
    field: 'address_type',
  },
  isDefault: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_default',
  },
}, {
  tableName: 'addresses',
});

User.hasMany(Address, { foreignKey: 'userId' });
Address.belongsTo(User, { foreignKey: 'userId' });

module.exports = Address;
