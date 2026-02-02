const express=require('express');
const router=express.Router();
const {register,login,getAllUsers}=require('../Controllers/user.controller')
const{authenticate}=require('../Middlewares/auth.middleware')
const{authorize}=require('../Middlewares/role.middleware')

router.post('/register',register('user'));
router.post('/register/admin',register('admin'));
router.post('/login',login);
router.get('/users',authenticate,authorize('admin'),getAllUsers);

module.exports=router;