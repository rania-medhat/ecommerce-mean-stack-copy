const express=require('express');
const router=express.Router();
const {getProducts,createProduct,getProductsBySubCategory,getProductsByMainCategory,softDeleteProduct,updateProduct,getProductBySlug}=require('../Controllers/product.controller');
const{authenticate}=require('../Middlewares/auth.middleware')
const{authorize}=require('../Middlewares/role.middleware')
const {upload}=require('../Middlewares/upload.middleware')

router.get('/season/:season',getProducts);
router.post('/',authenticate,authorize('admin'),upload.single('img'),createProduct);
router.get('/category/main/:categoryId',getProductsByMainCategory);
router.get('/category/sub/:categoryId',getProductsBySubCategory);
router.get('/slug/:slug',getProductBySlug);
router.put('/:id',authenticate,authorize('admin'),upload.single('img'),updateProduct);
router.delete('/:id',authenticate,authorize('admin'),softDeleteProduct);

module.exports=router;