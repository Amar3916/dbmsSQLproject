const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Import routes
const employeeRoutes = require('./routes/employees');
const departmentRoutes = require('./routes/departments');
const analyticsRoutes = require('./routes/analytics');

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
  res.send('Employee Management System API');
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});