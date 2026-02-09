const Product=require('../Models/product.model');
const Category=require('../Models/category.model');

// Function to generate slug from name
const generateSlug = (name) => {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

exports.getProducts=async(req,res)=>{
    const {season}=req.params;
    const products=await Product.find({isDeleted:false,season});
    res.status(200).json({message:`${season} products list`,data:products})
}

exports.createProduct=async(req,res)=>{
    try {
        console.log('=== CREATE PRODUCT REQUEST ===');
        console.log('Headers:', req.headers);
        console.log('Body:', req.body);
        console.log('File:', req.file);
        console.log('User:', req.user);
        
        const{name,description,price,stock,category,season}=req.body;
        
        // Validation
        if(!name || !description || !price || !stock || !category || !season) {
            console.log('Validation failed - Missing fields');
            return res.status(400).json({message:'All fields are required'})
        }

        // Check if file is uploaded
        if(!req.file) {
            console.log('No file uploaded');
            return res.status(400).json({message:'Product image is required'})
        }
        
        // Check if category exists (only if database is connected)
        try {
            const categoryExists=await Category.findById(category);
            if(!categoryExists){
                console.log('Category not found:', category);
                return res.status(400).json({message:'Invalid category'})
            }
        } catch(dbError) {
            console.log('Database error checking category:', dbError.message);
            console.log('Proceeding without category validation (DB not connected)');
            // Continue anyway - database might not be connected in development
        }

        // Generate slug from name
        const slug = generateSlug(name);

        const product=await Product.create({
            name,
            description,
            price,
            slug,
            stock,
            category,
            season,
            imgURL:req.file.filename
        });
        
        console.log('Product created successfully:', product);
        res.status(201).json({message:'Product created successfully',data:product})
    } catch(error) {
        console.error('=== ERROR CREATING PRODUCT ===');
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        res.status(500).json({message:'Error creating product', error: error.message})
    }
}

// exports.getProductsByMainCategory = async (req, res) => {
//   try {
//     const { categoryId } = req.params;

//     const products = await Product.find({
//       category: categoryId,
//       isDeleted: false
//     }).populate('category', 'name');

//     res.status(200).json({ message: 'Products retrieved', data: products });
//   } catch(error) {
//     res.status(500).json({message:'Error fetching products', error: error.message})
//   }
// };

exports.getProductsByMainCategory = async (req, res) => {
  const { categoryId } = req.params;

  const subs = await Category.find({ parent: categoryId }).select('_id');

  const subIds = subs.map(s => s._id);

  const products = await Product.find({
    category: { $in: subIds },
    isDeleted: false
  });

  res.json({ data: products });
};

// exports.getProductsBySubCategory = async (req, res) => {
//   try {
//     const { categoryId } = req.params;

//     const products = await Product.find({
//       category: categoryId,
//       isDeleted: false
//     }).populate('category', 'name');

//     res.status(200).json({ message: 'Products retrieved', data: products });
//   } catch(error) {
//     res.status(500).json({message:'Error fetching products', error: error.message})
//   }
// };

exports.getProductsBySubCategory = async (req, res) => {
  const { categoryId } = req.params;

  const products = await Product.find({
    category: categoryId,
    isDeleted: false
  });

  res.json({ data: products });
};

exports.getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await Product.find({
      slug,
      isDeleted: false
    })

    res.status(200).json({ message: 'Product retrieved', data: product });
  } catch(error) {
    res.status(500).json({message:'Error fetching product', error: error.message})
  }
};

exports.updateProduct=async(req,res)=>{
    try {
        const {name,description,price,stock,category,season}=req.body;
        const {id}=req.params;
        
        // Validation
        if(!name || !description || !price || !stock || !category || !season) {
            return res.status(400).json({message:'All fields are required'})
        }

        // Check if category exists
        const categoryExists=await Category.findById(category);
        if(!categoryExists){
            return res.status(400).json({message:'Invalid category'})
        }

        // Generate slug from name
        const slug = generateSlug(name);

        const updateData = {
            name,
            description,
            price,
            slug,
            stock,
            category,
            season
        };

        // Update image only if file is provided
        if(req.file) {
            updateData.imgURL = req.file.filename;
        }

        const product=await Product.findByIdAndUpdate(id, updateData, {new:true})
        
        if(!product) {
            return res.status(404).json({message:'Product not found'})
        }

        res.status(200).json({message:'Product updated successfully',data:product})
    } catch(error) {
        console.error('Error updating product:', error);
        res.status(500).json({message:'Error updating product', error: error.message})
    }
}

exports.softDeleteProduct=async(req,res)=>{
    try {
        const { id }=req.params;
        const product=await Product.findOne({_id: id,isDeleted:false})
        
        if(!product){
            return res.status(404).json({ message: 'Product not found' });
        }

        product.isDeleted = true;
        await product.save();

        res.status(200).json({ message: 'Product deleted successfully' });
    } catch(error) {
        console.error('Error deleting product:', error);
        res.status(500).json({message:'Error deleting product', error: error.message})
    }
}
