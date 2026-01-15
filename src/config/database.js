const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });

    console.log(`✓ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`✗ MongoDB Connection Error: ${error.message}`);
    console.warn('⚠ Server will continue without database. Some features may not work.');
    console.warn('  To fix: Install and start MongoDB, or use MongoDB Atlas cloud database');
    // Don't exit - allow server to start for testing
    return null;
  }
};

module.exports = connectDB;
