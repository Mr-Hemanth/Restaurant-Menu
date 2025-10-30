const mongoose = require('mongoose');
require('dotenv').config();

const MenuItem = require('./models/MenuItem');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/restaurant', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', async () => {
  console.log('Connected to MongoDB for seeding');
  
  try {
    // Clear existing menu items
    await MenuItem.deleteMany({});
    console.log('Cleared existing menu items');
    
    // Sample menu items
    const menuItems = [
      // Starters
      {
        name: 'Garlic Bread',
        description: 'Toasted bread topped with garlic butter and herbs',
        price: 4.99,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1576496775746-2583478b0b16?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Bruschetta',
        description: 'Grilled bread topped with tomatoes, garlic, and fresh basil',
        price: 5.99,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Chicken Wings',
        description: 'Spicy buffalo wings served with celery and blue cheese dip',
        price: 8.99,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
        isAvailable: true
      },
      
      // Mains
      {
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
        price: 12.99,
        category: 'Mains',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Grilled Salmon',
        description: 'Fresh salmon fillet with lemon butter sauce and seasonal vegetables',
        price: 18.99,
        category: 'Mains',
        imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700221?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Beef Burger',
        description: 'Juicy beef patty with lettuce, tomato, onion, and special sauce',
        price: 14.99,
        category: 'Mains',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Pasta Carbonara',
        description: 'Traditional Italian pasta with eggs, cheese, pancetta, and black pepper',
        price: 13.99,
        category: 'Mains',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        isAvailable: true
      },
      
      // Desserts
      {
        name: 'Chocolate Cake',
        description: 'Rich chocolate cake with fudge frosting',
        price: 6.99,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
        price: 7.99,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
        isAvailable: true
      },
      
      // Drinks
      {
        name: 'Fresh Lemonade',
        description: 'Refreshing homemade lemonade with mint',
        price: 3.99,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1595981267210-961b5ff5454a?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Iced Coffee',
        description: 'Cold brew coffee with milk and ice',
        price: 4.49,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1497534446932-c925b458314c?w=400&h=300&fit=crop',
        isAvailable: true
      },
      {
        name: 'Craft Beer',
        description: 'Local craft beer selection',
        price: 5.99,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1580128697751-4f025bfcc8ca?w=400&h=300&fit=crop',
        isAvailable: true
      }
    ];
    
    // Insert menu items
    await MenuItem.insertMany(menuItems);
    console.log('Successfully seeded menu items');
    
    // Close connection
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
});