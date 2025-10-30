const jwt = require('jsonwebtoken');
require('dotenv').config();

// Simple token-based authentication middleware
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    // For simplicity, we're using a static token check
    // In a real application, you would use JWT or another proper auth system
    if (token !== process.env.ADMIN_AUTH_TOKEN) {
      return res.status(403).json({ message: 'Invalid admin token' });
    }
    
    req.admin = true;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = { authenticateAdmin };