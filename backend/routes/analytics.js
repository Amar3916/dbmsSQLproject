const express = require('express');
const router = express.Router();

// Mock analytics data
const analytics = {
  totalEmployees: 25,
  totalDepartments: 4,
  averageSalary: 68000,
  topEarners: [
    { name: 'John Doe', salary: 85000, department: 'IT' },
    { name: 'Jane Smith', salary: 75000, department: 'HR' },
    { name: 'Mike Wilson', salary: 72000, department: 'Finance' }
  ],
  departmentStats: [
    { department: 'IT', employeeCount: 12, avgSalary: 75000 },
    { department: 'HR', employeeCount: 5, avgSalary: 65000 },
    { department: 'Finance', employeeCount: 8, avgSalary: 62000 }
  ]
};

// Get analytics dashboard data
router.get('/dashboard', (req, res) => {
  res.json(analytics);
});

// Get salary analytics
router.get('/salary', (req, res) => {
  const salaryData = {
    average: 68000,
    median: 65000,
    min: 45000,
    max: 95000,
    byDepartment: analytics.departmentStats
  };
  res.json(salaryData);
});

module.exports = router;