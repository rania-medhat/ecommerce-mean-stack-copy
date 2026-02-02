//img middleware
const multer=require('multer');
const path=require('path')

const fileFilter=(req,file,cb)=>{
    const extention=path.extname(file.originalname).toLowerCase();
    const allowedExtention=['.jpg','.png','.jpeg'];
    //check file or img
    if(!allowedExtention.includes(extention)){
        return cb(new Error('only images allowed'))
    }
    cb(null,true);
}

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'uploads');
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+'_'+file.originalname);
    }
})

const MB=1024*1024;

const upload=multer({fileFilter,storage,
    limits:2*MB
})

module.exports={upload};