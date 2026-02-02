const mongoose=require('mongoose');
const bcrypt=require('bcrypt');

//schema
const userSchema=mongoose.Schema({
    name:String,
    email:String,
    phone:Number,
    password:String,
    createdAt:Date,
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'
    }
},{
    timestamps:true
})

//function pre save for register
userSchema.pre('save', async function (next) {
    try {
        if (!this.isModified('password')) return next();
        if (this.password == null) return next(new Error('Password is required'));
        this.password = await bcrypt.hash(String(this.password), 12);
        next;
    } catch (err) {
        next(err);
    }
});

//method for login
userSchema.methods.correctPassword = async function (inputPassword) {
    try {
        return await bcrypt.compare(String(inputPassword), String(this.password));
    } catch (err) {
        return false;
    }
};

//model
const userModel=mongoose.model('User',userSchema)

//export
module.exports=userModel;