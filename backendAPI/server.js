const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Food = require('./foodModel');

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.log('❌ MongoDB Error:', err));

// Add Food Item
app.post('/api/foods', async (req, res) => {
  try {
    const { name, price, discountPrice, image } = req.body;
    const newFood = new Food({ name, price, discountPrice, image });
    await newFood.save();
    res.status(201).json({ message: 'Food added successfully', food: newFood });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Foods
app.get('/api/foods', async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Food by ID
app.delete('/api/foods/:id', async (req, res) => {
  try {
    const deleted = await Food.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Food not found' });
    res.json({ message: 'Food deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
