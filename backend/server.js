require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db'); // ✅ ADD THIS

const app = express();

// 🔥 CONNECT TO MONGODB
connectDB(); // ✅ ADD THIS

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/tasks', require('./routes/taskRoutes'));

// Default route
app.get('/', (req, res) => {
  res.send('API Running');
});

// Error handler
app.use((err, req, res, next) => {
  res.status(500).json({ msg: err.message });
});

// Start server
app.listen(process.env.PORT || 5000, () => {
  console.log('Server started');
});