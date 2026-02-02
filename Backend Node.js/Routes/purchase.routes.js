const express = require('express');
const router = express.Router();
const { createPurchase } = require('../Controllers/purchase.controller');
const { authenticate } = require('../Middlewares/auth.middleware');
const { authorize } = require('../Middlewares/role.middleware');

router.post('/:orderId',authenticate,authorize('admin'),createPurchase);

module.exports = router;
