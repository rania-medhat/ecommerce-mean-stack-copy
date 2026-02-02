const Cart=require('../Models/cart.model');
const Product=require('../Models/product.model');

exports.addToCart=async(req,res)=>{
    const {productId,quantity}=req.body;
//check there is a specific product to add
    const product=await Product.findById(productId);
    if(!product||product.isDeleted){
       return  res.status(404).json({message:'product not found'});
    }
//check there is a user cart
    let cart=await Cart.findOne({user:req.user._id});
    if(!cart){
        cart=await Cart.create({user:req.user._id,items:[]});
    }
    //check the quantity of item
    const itemIndex = cart.items.findIndex(
  item => item.product.toString() === productId
);

if (itemIndex > -1) {
  cart.items[itemIndex].quantity += quantity;
} else {
  cart.items.push({
    product: productId,
    quantity,
    priceAtAddTime: product.price
  });
}
    await cart.save();
    res.status(200).json({message:'added to cart',data:cart});
}

exports.getCart=async(req,res)=>{
    const cart=await Cart.findOne({user:req.user._id}).populate('items.product');
    if(!cart){
        return res.status(200).json({data:[]});
    }
    //check price changing
    const checkItemPrice=cart.items.map(item=>{
        const priceChanged=item.priceAtAddTime!==item.product.price;
        return{
            product:item.product,
            quantity:item.quantity,
            priceAtAddTime:item.priceAtAddTime,
            currentPrice:item.product.price,
            priceChanged
        }
    })
    res.status(200).json({data:checkItemPrice});
}

exports.clearCart=async(req,res)=>{
    const cart=await Cart.findOneAndUpdate({user:req.user._id},{items:[]});
    res.status(200).json({message:'cart cleared successfully',data:cart})
}