const express=require('express');
const router=express.Router();

const {getSalesReport}=require('../Controllers/report.controller');

router.get('/',getSalesReport);

module.exports=router;