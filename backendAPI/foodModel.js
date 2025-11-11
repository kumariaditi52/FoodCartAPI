const mongoose = require('mongoose');

// Define food schema
const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  image: { type: String },
});

// Create model
const Food = mongoose.model('Food', foodSchema);

module.exports = Food;
