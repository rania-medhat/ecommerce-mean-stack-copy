const express = require('express');
const router = express.Router();
const { authenticate } = require('../Middlewares/auth.middleware');
const { authorize } = require('../Middlewares/role.middleware');
const{createPayment,markAsPaid,markAsRefunded}=require('../Controllers/payment.controller');

router.post('/:orderId',authenticate,authorize('user'),createPayment);
router.put('/paid/:id',authenticate,authorize('admin'),markAsPaid);
router.put('/refund/:id',authenticate,authorize('admin'),markAsRefunded);

module.exports=router;