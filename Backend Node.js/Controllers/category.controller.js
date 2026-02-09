const Category=require('../Models/category.model');

exports.createCategory = async (req, res) => {
  const { name, parent } = req.body;
  const imgURL = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;


  //لو اليوزر بعت بيرنت يبقى ساب كاتيجوري
  if (parent) {
    const exists = await Category.findById(parent);
    //لو مفيش parent category
    if (!exists) {
      return res.status(400).json({ message: 'Parent category not found' });
    }
  }

  const category = await Category.create({ name, parent ,imgURL});
  res.status(201).json({ data: category });
};


exports.getMainCategories=async(req,res)=>{
const categories=await Category.find({isDeleted:false,parent:null});
res.status(200).json({message:'main categories list',data:categories});
}

exports.getSubCategories=async(req,res)=>{
    const {parentId}=req.params;
const categories=await Category.find({isDeleted:false,parent:parentId});
res.status(200).json({message:'sub categories list',data:categories});
}

exports.softDeleteCategory=async (req,res)=>{
    const {id}=req.params;
    await Category.findByIdAndUpdate(id, { isDeleted: true });
    // await Category.updateMany({ parent: id }, { isDeleted: true });

    res.status(200).json({ message: 'Category deleted' }); 
}