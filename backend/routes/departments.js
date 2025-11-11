const express = require('express');
const router = express.Router();

// Mock departments data
const departments = [
  { id: 1, name: 'Human Resources', location: 'Building A', employee_count: 5 },
  { id: 2, name: 'Information Technology', location: 'Building B', employee_count: 12 },
  { id: 3, name: 'Finance', location: 'Building A', employee_count: 8 },
  { id: 4, name: 'Marketing', location: 'Building C', employee_count: 6 }
];

// Get all departments
router.get('/', (req, res) => {
  res.json(departments);
});

// Get department by ID
router.get('/:id', (req, res) => {
  const department = departments.find(dept => dept.id === parseInt(req.params.id));
  if (!department) return res.status(404).json({ message: 'Department not found' });
  res.json(department);
});

module.exports = router;