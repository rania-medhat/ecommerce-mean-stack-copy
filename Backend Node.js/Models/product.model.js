const mongoose=require('mongoose');

const productSchema=new mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    imgURL:String,
    stock:Number,
    //search engine optimizationيطلع في محركات البحث
    slug:{    
        type:String,
        unique:true,
        required:true
    }  ,
    isDeleted:{
    type:Boolean,
    default:false 
    } ,
    season: {
  type: String,
  enum: ['summer', 'winter', 'all'],
  default: 'all'
},
    category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  }
 },{
    timestamps:true
 })


const productModel=mongoose.model('Product',productSchema);

module.exports=productModel;