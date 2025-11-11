const express = require('express');
const router = express.Router();

// Mock data for quick setup
let employees = [
  { id: 1, first_name: 'John', last_name: 'Doe', email: 'john.doe@company.com', department: 'IT', salary: 85000 },
  { id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane.smith@company.com', department: 'HR', salary: 75000 },
  { id: 3, first_name: 'Robert', last_name: 'Johnson', email: 'robert.j@company.com', department: 'Finance', salary: 55000 }
];

// Get all employees
router.get('/', (req, res) => {
  res.json(employees);
});

// Get employee by ID
router.get('/:id', (req, res) => {
  const employee = employees.find(emp => emp.id === parseInt(req.params.id));
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  res.json(employee);
});

// Add new employee
router.post('/', (req, res) => {
  const newEmployee = {
    id: employees.length + 1,
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email,
    department: req.body.department,
    salary: req.body.salary
  };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// Update employee
router.put('/:id', (req, res) => {
  const employee = employees.find(emp => emp.id === parseInt(req.params.id));
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  
  Object.assign(employee, req.body);
  res.json(employee);
});

// Delete employee
router.delete('/:id', (req, res) => {
  employees = employees.filter(emp => emp.id !== parseInt(req.params.id));
  res.json({ message: 'Employee deleted' });
});

module.exports = router;