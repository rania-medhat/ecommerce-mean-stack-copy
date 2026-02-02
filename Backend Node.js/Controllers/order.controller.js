const Order=require('../Models/order.model');
const Product=require('../Models/product.model');
const Cart = require('../Models/cart.model');

exports.createOrder = async (req, res) => {
  try {
    const { address } = req.body || {};
    if (!address) return res.status(400).json({ message: 'address is required' });

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'cart is empty' });
    }

    const orderItems = [];
    let total = 0;

    for (const item of cart.items) {
      const product = item.product;
      if (!product) return res.status(400).json({ message: 'invalid product in cart' });

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `${product.name} out of stock` });
      }

      const itemTotalPrice = item.quantity * product.price;
      orderItems.push({
        product: product._id,
        name: product.name,
        priceAtPurchase: product.price,
        quantity: item.quantity,
        totalPrice: itemTotalPrice,
      });

      total += itemTotalPrice;

      product.stock -= item.quantity;
      await product.save();
    }

    const refundDate = new Date();
    refundDate.setDate(refundDate.getDate() + 14);

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      address,
      totalOrderPrice: total,
      refundAllowedUntil: refundDate,
    });

    cart.items = [];
    await cart.save();

    return res.status(201).json({ message: 'Order placed', data: order });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getMyOrders=async(req,res)=>{
    const orders=await Order.find({user:req.user._id});
    res.status(200).json({message:'my orders',data:orders})
}

exports.cancelOrder = async (req, res) => {
  const { id } = req.params;

  const order = await Order.findOne({
    _id: id,
    user: req.user._id
  });

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (['shipped', 'received'].includes(order.status)) {
    return res.status(400).json({ message: 'Cannot cancel order' });
  }

  order.status = 'cancelled';
  await order.save();

  res.status(200).json({ message: 'Order cancelled' });
};

exports.refundOrder = async (req, res) => {
  const { id } = req.params;

  const order = await Order.findOne({
    _id: id,
    user: req.user._id
  });

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (new Date() > order.refundAllowedUntil) {
    return res.status(400).json({ message: 'Refund period expired' });
  }

  order.isRefunded = true;
  order.status = 'cancelled';
  await order.save();

  res.status(200).json({ message: 'Order refunded' });
};

//admin
exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );

  res.status(200).json({ data: order });
};
