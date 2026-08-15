const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Lock down all admin routes to authenticated administrators
router.use(authMiddleware, adminMiddleware);

// 1. Dashboard
router.get('/dashboard', adminController.getDashboard);
router.get('/stats', adminController.getDashboardStats);

// 2. Users
router.get('/users', adminController.getUsers);
router.put('/users/:id/status', adminController.updateUserStatus);

// 3. Products
router.get('/products', adminController.getProducts);
router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);

// 4. Categories
router.get('/categories', adminController.getCategories);
router.post('/categories', adminController.createCategory);
router.put('/categories/:id', adminController.updateCategory);
router.delete('/categories/:id', adminController.deleteCategory);

// 5. Inventory
router.get('/inventory', adminController.getInventory);
router.put('/inventory/:id', adminController.updateInventoryQuantity);

// 6. Orders
router.get('/orders', adminController.getOrders);
router.get('/orders/:id', adminController.getOrderDetails);
router.put('/orders/:id/status', adminController.updateOrderStatus);

// 7. Payments
router.get('/payments', adminController.getPayments);
router.post('/payments/:id/refund', adminController.refundPayment);

// 8. Shipments
router.get('/shipments', adminController.getShipments);
router.put('/shipments/:orderId/status', adminController.updateShipment);

// 9. Reviews
router.get('/reviews', adminController.getReviews);
router.delete('/reviews/:id', adminController.deleteReview);

// 10. Coupons
router.get('/coupons', adminController.getCoupons);
router.post('/coupons', adminController.createCoupon);
router.put('/coupons/:id', adminController.updateCoupon);
router.delete('/coupons/:id', adminController.deleteCoupon);

// 11. Reports
router.get('/reports', adminController.getReports);

// 12. Settings
router.get('/settings', adminController.getSettings);
router.put('/settings', adminController.updateSettings);

// 13. Audit Logs
router.get('/audit-logs', adminController.getAuditLogs);

module.exports = router;
