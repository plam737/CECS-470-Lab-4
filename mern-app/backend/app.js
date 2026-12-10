const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// 1. Middleware MUST come BEFORE routes
app.use(cors());
app.use(express.json());

// 2. Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern-app')
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB error:', err));

// 3. Base route MUST be '/api' to match 'http://localhost:5000/api/users'
app.use('/api', require('./routes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));