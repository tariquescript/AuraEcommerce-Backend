const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: 'Mobile',
    price: 15999,
    category: 'Electronics',
    description: 'A powerful smartphone with smooth performance and long battery life.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600'
  },
  {
    name: 'Laptop',
    price: 59999,
    category: 'Computers',
    description: 'A lightweight laptop suitable for office, coding, and daily productivity.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'
  },
  {
    name: 'Headphones',
    price: 2999,
    category: 'Accessories',
    description: 'Comfortable wireless headphones with clear sound quality.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
  },
  {
    name: 'Smart Watch',
    price: 4999,
    category: 'Wearables',
    description: 'Smart watch with fitness tracking, notifications, and modern design.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
  }
];

async function seedData() {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);

    console.log('Products Inserted');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedData();