const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const memberRoutes = require('./routes/memberRoutes');

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Static folder configuration
// Allows public access to uploaded images via /uploads route
app.use('/uploads', express.static('uploads'));

// Routes definition
app.use('/api/members', memberRoutes);

// Existing Test Route
app.get('/api/test', (req, res) => {
  res.json({ message: "API working" });
});

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
