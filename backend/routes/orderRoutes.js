const express = require('express');
const router = express.Router();
const { addOrderItems, getMyOrders, verifyPayment } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, addOrderItems);
router.route('/mine').get(protect, getMyOrders);
router.route('/verify').post(protect, verifyPayment);

module.exports = router;
