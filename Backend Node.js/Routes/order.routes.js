const express = require('express');
const router = express.Router();
const {createOrder,getMyOrders,cancelOrder,refundOrder,updateOrderStatus} = require('../Controllers/order.controller');
const { authenticate } = require('../Middlewares/auth.middleware');
const { authorize } = require('../Middlewares/role.middleware');

router.post('/', authenticate,authorize('user'), createOrder);
router.get('/', authenticate,authorize('user'), getMyOrders);
router.patch('/cancel/:id', authenticate,authorize('user'), cancelOrder);
router.patch('/refund/:id', authenticate, authorize('user'),refundOrder);

// admin
router.patch('/status/:id',authenticate,authorize('admin'),updateOrderStatus);

module.exports = router;
