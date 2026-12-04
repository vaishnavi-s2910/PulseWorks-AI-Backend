
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use('/uploads', express.static('uploads'));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'PulseWorks AI API is running'
  });
});

// Task routes
app.use('/api/v1/tasks', require('./routes/taskRoutes'));

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    if (process.env.MONGO_URI) {
      await connectDB();
    } else {
      throw new Error('MONGO_URI is missing from .env');
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}

startServer();
