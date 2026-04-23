const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/donations', require('./routes/donationRoutes'));
app.use('/api/beneficiaries', require('./routes/beneficiaryRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to TrustSphere API!',
    status: 'Server is running successfully',
    endpoints: {
      users: '/api/users',
      donations: '/api/donations',
      beneficiaries: '/api/beneficiaries',
      events: '/api/events'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
