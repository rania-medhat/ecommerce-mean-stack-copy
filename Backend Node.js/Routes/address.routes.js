const express=require('express');
const router=express.Router();
const{createAddress,getAllAddresses,getUserAddresses,updateAddress,deleteAddress}=require('../Controllers/address.controller')
const{authenticate}=require('../Middlewares/auth.middleware')
const{authorize}=require('../Middlewares/role.middleware')

router.post('/',authenticate,authorize('user'),createAddress);
router.post('/all',authenticate,authorize('admin'),getAllAddresses);
router.get('/',authenticate,authorize('user'),getUserAddresses);
router.put('/:id',authenticate,authorize('user'),updateAddress);
router.delete('/:id',authenticate,authorize('user'),deleteAddress)

module.exports=router;