const Address=require('../Models/address.model');
const User=require('../Models/user.model')

//add address by user
exports.createAddress=async(req,res)=>{
const {label,address,isDefault}=req.body;
 if (isDefault) {
    await Address.updateMany(
      { user: req.user._id },
      { isDefault: false }
    );
  }
const myAddress=await Address.create({label,address,isDefault,user:req.user._id});
res.status(201).json({message:'address created',data:myAddress});
}
//get addresses by admin
exports.getAllAddresses=async(req,res)=>{
    const addresses=await Address.find().populate('user','name email');
    res.status(200).json({message:'addresses list',data:addresses});
}
//get address by id for spesific user by user and admin
exports.getUserAddresses=async (req,res)=>{
    const addresses=await Address.find({user:req.user._id}).populate('user','name email');
    res.status(200).json({message:'your addresses',data:addresses});
}
//update address by user and admin
exports.updateAddress=async (req,res)=>{
const {label,address,isDefault}=req.body;
if (isDefault) {
    await Address.updateMany(
      { user: req.user._id },
      { isDefault: false }
    );
  }
const myAddress=await Address.findOneAndUpdate({ _id: req.params.id, user: req.user._id },{label,address,isDefault},{new:true});
res.status(201).json({message:'address updated',data:myAddress});
}
//delete address by user and admin
exports.deleteAddress=async(req,res)=>{
const myAddress=await Address.findOneAndDelete({_id: req.params.id,user: req.user._id});
res.status(200).json({message:'address deleted'});
}