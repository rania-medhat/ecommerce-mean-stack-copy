const Payment=require('../Models/payment.model');
const Order=require('../Models/order.model');

exports.createPayment=async(req,res)=>{
    const {orderId}=req.params;
    const order=await Order.findById(orderId);
    if(!order){
        return res.status(404).json({message:'order not found to pay for it'});
    }

    const payment=await Payment.create({order:order._id,user:order._id,amount:order.totalOrderPrice})
    res.status(200).json({message:'order paid',data:payment})
}

exports.markAsPaid =async(req,res)=>{
    const {id}=req.params;
    const payment=await Payment.findByIdAndUpdate(id,{status:'paid'},{new:true});
    res.status(200).json({message:'marked as paid',data:payment})
}

exports.markAsRefunded =async(req,res)=>{
    const {id}=req.params;
    const payment=await Payment.findByIdAndUpdate(id,{status:'refunded'},{new:true});
    res.status(200).json({message:'marked as refunded',data:payment})
}