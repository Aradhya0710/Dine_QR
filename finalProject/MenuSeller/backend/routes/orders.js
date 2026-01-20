const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/role');

router.get('/', orderController.getAllOrders);
router.post('/', auth, requireRole('customer'), orderController.createOrder);
router.put('/:id', auth, requireRole('staff', 'admin'), orderController.updateOrder);
router.delete('/:id', auth, requireRole('staff', 'admin'), orderController.deleteOrder);

module.exports = router; 