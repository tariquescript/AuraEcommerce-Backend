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
    image: 'https://via.placeholder.com/300x200?text=Mobile'
  },
  {
    name: 'Laptop',
    price: 59999,
    category: 'Computers',
    description: 'A lightweight laptop suitable for office, coding, and daily productivity.',
    image: 'https://via.placeholder.com/300x200?text=Laptop'
  },
  {
    name: 'Headphones',
    price: 2999,
    category: 'Accessories',
    description: 'Comfortable wireless headphones with clear sound quality.',
    image: 'https://via.placeholder.com/300x200?text=Headphones'
  },
  {
    name: 'Smart Watch',
    price: 4999,
    category: 'Wearables',
    description: 'Smart watch with fitness tracking, notifications, and modern design.',
    image: 'https://via.placeholder.com/300x200?text=Smart+Watch'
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