const mongoose=require('mongoose');

const orderItemSchema=mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    quantity:{
        type:Number,
        min:1
    },
    name:String,
    priceAtPurchase:Number,
    totalPrice:Number
})

const orderSchema=mongoose.Schema({
user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    items:[orderItemSchema],
    address:{
        label:String,
        address:String
    },
    paymentMethod:{
        type:String,
        enum:['cash'],
        default:'cash'
    },
    status:{
        type:String,
        enum:[
      'pending',        
      'approved',
      'preparing',
      'ready_to_ship',
      'shipped',
      'received',
      'refused',
      'cancelled'
        ],
        default:'pending'
    },
      totalOrderPrice: Number,
    isRefunded:{
        type:Boolean,
        default:false
    },
    refundAllowedUntil: Date
}
,{timestamps:true})

const orderModel=mongoose.model('Order',orderSchema);

module.exports=orderModel;