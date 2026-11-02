require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');

// Define Port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Database
connectDB();

// Start Express Server
const server = app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 EventHub Server running on port ${PORT}`);
  console.log(`📍 Local URL: http://localhost:${PORT}`);
  console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📌 Events API: http://localhost:${PORT}/api/events`);
  console.log(`===============================================`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
});
