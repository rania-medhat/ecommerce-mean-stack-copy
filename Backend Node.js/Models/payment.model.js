const mongoose=require('mongoose');

const paymentSchema=mongoose.Schema({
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
    method:{
        type:String,
        enum:['cash'],
        default:'cash'
    },
    amount:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:['pending','paid','refunded'],
        default:'pending'
    }
},{timestamps:true})

const paymentModel=mongoose.model('Payment', paymentSchema);

module.exports=paymentModel;