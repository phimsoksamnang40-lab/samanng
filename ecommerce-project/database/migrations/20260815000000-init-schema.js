'use strict';

const fs = require('fs');
const path = require('path');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Read the schema.sql file content
    const schemaSqlPath = path.join(__dirname, '../schema.sql');
    const schemaSql = fs.readFileSync(schemaSqlPath, 'utf8');
    
    // Execute the SQL statements
    await queryInterface.sequelize.query(schemaSql);
  },

  down: async (queryInterface, Sequelize) => {
    // Basic rollback drop tables in reverse dependency order
    const dropTablesSql = `
      DROP TABLE IF EXISTS audit_logs CASCADE;
      DROP TABLE IF EXISTS coupons CASCADE;
      DROP TABLE IF EXISTS wishlists CASCADE;
      DROP TABLE IF EXISTS reviews CASCADE;
      DROP TABLE IF EXISTS shippings CASCADE;
      DROP TABLE IF EXISTS payments CASCADE;
      DROP TABLE IF EXISTS order_items CASCADE;
      DROP TABLE IF EXISTS orders CASCADE;
      DROP TABLE IF EXISTS cart_items CASCADE;
      DROP TABLE IF EXISTS carts CASCADE;
      DROP TABLE IF EXISTS inventories CASCADE;
      DROP TABLE IF EXISTS product_images CASCADE;
      DROP TABLE IF EXISTS product_variants CASCADE;
      DROP TABLE IF EXISTS products CASCADE;
      DROP TABLE IF EXISTS categories CASCADE;
      DROP TABLE IF EXISTS addresses CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
    `;
    await queryInterface.sequelize.query(dropTablesSql);
  }
};
