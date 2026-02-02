const Purchase = require('../Models/purchase.model');
const Order = require('../Models/order.model');

exports.createPurchase = async (req, res) => {
  const { orderId } = req.params;

  const order = await Order.findById(orderId);
  if (!order || order.status !== 'received') {
    return res.status(400).json({
      message: 'Order not completed'
    });
  }

  const purchase = await Purchase.create({
    order: order._id,
    user: order.user,
    totalAmount: order.totalOrderPrice
  });

  res.status(201).json({message:'purchase created', data: purchase });
};
