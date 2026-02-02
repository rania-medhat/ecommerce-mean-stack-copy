const express=require('express');
const router=express.Router();
const{createCategory,softDeleteCategory,getMainCategories,getSubCategories}=require('../Controllers/category.controller');
const{authenticate}=require('../Middlewares/auth.middleware')
const{authorize}=require('../Middlewares/role.middleware')
const{upload}=require('../Middlewares/upload.middleware')

router.post('/',authenticate,authorize('admin'),upload.single('img'),createCategory);
router.get('/main',getMainCategories);
router.get('/sub/:parentId',getSubCategories);
router.delete('/:id',authenticate,authorize('admin'),softDeleteCategory);

module.exports=router;