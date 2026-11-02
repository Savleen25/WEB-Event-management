const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas using Mongoose
 */
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    // Check if placeholder is still present or URI is unset
    if (!mongoUri || mongoUri.includes('<username>')) {
      console.warn('⚠️  [MongoDB] Notice: MONGO_URI in .env is not yet set with valid credentials.');
      console.warn('ℹ️  Please update your MongoDB Atlas connection string in .env to perform database operations.');
      return;
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ [MongoDB] Connected successfully to host: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ [MongoDB] Connection error: ${error.message}`);
  }
};

module.exports = connectDB;
