const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
 parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  imgURL:String
}, { timestamps: true });

const categoryModel=mongoose.model('Category', categorySchema);

module.exports = categoryModel;
