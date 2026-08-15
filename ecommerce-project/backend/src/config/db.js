const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config({ path: '../.env' });

const sequelize = new Sequelize(
  process.env.DATABASE_URL || 'postgres://postgres:postgres_password@localhost:5432/ecommerce_db',
  {
    dialect: 'postgres',
    logging: false,
    define: {
      timestamps: true,
      underscored: true,
    },
  }
);

module.exports = sequelize;
