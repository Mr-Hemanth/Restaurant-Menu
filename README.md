# MERN Restaurant Menu Webapp

A production-ready MERN webapp for restaurants with QR/direct URL access supporting both dine-in and takeaway experiences.

## Features
- Landing page with "Dine-In" and "Takeaway" options
- Full menu with categories (Starters, Mains, Desserts, Drinks)
- Shopping cart functionality
- Conditional checkout (table number for dine-in, address for takeaway)
- Order placement with confirmation animation
- MongoDB integration with Compass support
- Responsive, mobile-first design with animations
- Dark mode support
- Admin panel for menu and order management

## Tech Stack
- Frontend: React, React Router, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, Mongoose
- Database: MongoDB (Atlas/local compatible with Compass)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or Atlas account)
- npm or yarn

## Setup Instructions

### Manual Setup

1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the `server` directory (see `.env.example`)
   - Create a `.env` file in the `client` directory (see `.env.example`)

4. Start MongoDB (if using local installation)

5. Seed the database with sample data:
   ```bash
   cd server
   npm run seed
   ```

6. Run the application:
   ```bash
   # Start backend (port 5000)
   cd server
   npm run dev
   
   # Start frontend (port 3000)
   cd client
   npm start
   ```

### Admin Panel Access

To access the admin panel:
1. Navigate to `/admin/login` in your browser
2. Enter the admin token (set in your `.env` file as `ADMIN_AUTH_TOKEN`)
3. Manage menu items and orders through the admin dashboard

Available Admin Features:
- Menu Management: Add, edit, and delete menu items
- Order Management: View and update order statuses
- Dashboard: Overview of key metrics and analytics

### Docker Setup

1. Using Docker Compose (Development):
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

2. Using Docker Compose (Production):
   ```bash
   docker-compose up
   ```

## MongoDB Compass Integration

1. Open MongoDB Compass
2. Connect using the URI from your .env file:
   ```
   mongodb://localhost:27017/restaurant
   ```
3. View collections:
   - `menuitems` - Menu items organized by category
   - `orders` - Customer orders with details

## Environment Variables

### Backend (.env in server directory)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/restaurant
NODE_ENV=development
```

### Frontend (.env in client directory)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## API Routes

### Menu Items
- GET `/api/menu` - Get all menu items grouped by category
- GET `/api/menu/:id` - Get a specific menu item
- GET `/api/menu/admin` - Get all menu items (admin only)
- POST `/api/menu` - Create a new menu item (admin only)
- PUT `/api/menu/:id` - Update a menu item (admin only)
- DELETE `/api/menu/:id` - Delete a menu item (admin only)

### Orders
- POST `/api/orders` - Create a new order
- GET `/api/orders/:id` - Get order status and summary
- GET `/api/orders` - Get all orders (admin only)
- PUT `/api/orders/:id` - Update order status (admin only)

### Admin Authentication
- All admin routes require a valid `ADMIN_AUTH_TOKEN` set in the `Authorization: Bearer <token>` header

## Data Models

### MenuItem
- name: String (required)
- description: String
- price: Number (required)
- category: String (enum: ['Starters','Mains','Desserts','Drinks'])
- imageUrl: String
- isAvailable: Boolean (default true)

### Order
- items: [{ menuItem: ObjectId ref MenuItem, name, price, qty }]
- subtotal: Number
- tax: Number
- total: Number
- mode: String (enum: ['Dine-In','Takeaway'])
- tableNumber: Number (if Dine-In)
- address: { name, phone, line1, city, pincode } (if Takeaway)
- notes: String
- status: String (enum: ['Placed','Preparing','Completed','Cancelled']) default 'Placed'