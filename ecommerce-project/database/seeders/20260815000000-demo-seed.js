'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Generate salt and hashed passwords
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('AdminPassword2026', salt);
    const customerPassword = await bcrypt.hash('CustomerPassword2026', salt);

    // Seed Users
    const users = await queryInterface.bulkInsert('users', [
      {
        name: 'System Admin',
        email: 'admin@ecommerce.com',
        password: adminPassword,
        role: 'admin',
        phone: '+15550199',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Jane Customer',
        email: 'jane@example.com',
        password: customerPassword,
        role: 'customer',
        phone: '+15550100',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { returning: true });

    // Seed Categories
    const categories = await queryInterface.bulkInsert('categories', [
      {
        name: 'Electronics',
        description: 'Computers, phones, and devices',
        slug: 'electronics',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Apparel',
        description: 'Clothing and fashion accessories',
        slug: 'apparel',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { returning: true });

    // Seed Products
    const products = await queryInterface.bulkInsert('products', [
      {
        category_id: categories[0].id,
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Premium sound experience with active noise-cancellation and long battery life.',
        price: 299.99,
        sku: 'HEADPHONE-WNC-001',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        category_id: categories[1].id,
        name: 'Organic Cotton Classic Tee',
        description: 'Eco-friendly, ultra-soft classic fit cotton t-shirt.',
        price: 24.99,
        sku: 'TEE-COTTON-002',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { returning: true });

    // Seed Product Variants
    const variants = await queryInterface.bulkInsert('product_variants', [
      {
        product_id: products[0].id,
        name: 'Matte Black',
        sku: 'HP-WNC-BLACK',
        price: 299.99,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        product_id: products[1].id,
        name: 'Charcoal Grey / Medium',
        sku: 'TEE-CHARCOAL-M',
        price: 24.99,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { returning: true });

    // Seed Inventories
    await queryInterface.bulkInsert('inventories', [
      {
        variant_id: variants[0].id,
        quantity: 50,
        reorder_level: 5,
        updated_at: new Date()
      },
      {
        variant_id: variants[1].id,
        quantity: 150,
        reorder_level: 20,
        updated_at: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('inventories', null, {});
    await queryInterface.bulkDelete('product_variants', null, {});
    await queryInterface.bulkDelete('products', null, {});
    await queryInterface.bulkDelete('categories', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};
