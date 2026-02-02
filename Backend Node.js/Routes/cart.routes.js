const express=require('express');
const router=express.Router();
const{addToCart,getCart,clearCart}=require('../Controllers/cart.controller');
const{authenticate}=require('../Middlewares/auth.middleware')
const{authorize}=require('../Middlewares/role.middleware')

router.post('/',authenticate,authorize('user'),addToCart);
router.get('/',authenticate,authorize('user'),getCart);
router.delete('/',authenticate,authorize('user'),clearCart);

module.exports=router;