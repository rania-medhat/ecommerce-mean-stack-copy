const mongoose = require('mongoose');

const addressSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    //home,office
    label:{
        type:String,
        enum: ['home', 'office', 'other'],
        default:'',
    },
    address:{
        type:String,
        required:true,
    },
    //main address default
    isDefault:{
        type:Boolean,
        default:false,
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }

})

const addressModel=mongoose.model('Address',addressSchema);

addressSchema.pre('save',(next)=>{
    const count=address.countDocuments({user:this.user});
    const limit=10;
    if(count>=limit){
        const error=new Error(`You can have up to ${limit} addresses only`);
        next(err);
    }
        this.updatedAt = Date.now();
        next();
})

module.exports=addressModel;