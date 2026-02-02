const mongoose=require('mongoose');

const cartItemsSchema=mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    quantity:{
        type:Number,
        min:1,
        required:true
    },
     priceAtAddTime: {
    type: Number,
    required: true
  }
})

const cartSchema=mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },
    items:[cartItemsSchema]
} ,{ timestamps: true })

const cartModel=mongoose.model('Cart',cartSchema);

module.exports=cartModel;