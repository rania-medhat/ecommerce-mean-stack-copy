const mongoose=require('mongoose');

const purchaseSchema=mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    order:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Order',
        required:true
    },
    purchasedAt:{
        type:Date,
        default:Date.now
    },
    totalAmount: Number,

},{timestamps:true})

const purchaseModel=mongoose.model('Purchase',purchaseSchema);

module.exports=purchaseModel;