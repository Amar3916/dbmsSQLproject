import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [empRes, deptRes, analyticsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/employees`),
        axios.get(`${API_BASE_URL}/departments`),
        axios.get(`${API_BASE_URL}/analytics/dashboard`)
      ]);
      
      setEmployees(empRes.data);
      setDepartments(deptRes.data);
      setAnalytics(analyticsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="App">
      <header className="header">
        <h1>Employee Management System</h1>
      </header>
      
      <div className="container">
        <nav className="nav-tabs">
          <button 
            className={`btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`btn ${activeTab === 'employees' ? 'active' : ''}`}
            onClick={() => setActiveTab('employees')}
          >
            Employees
          </button>
          <button 
            className={`btn ${activeTab === 'departments' ? 'active' : ''}`}
            onClick={() => setActiveTab('departments')}
          >
            Departments
          </button>
        </nav>

        {activeTab === 'dashboard' && analytics && (
          <div className="dashboard">
            <div className="grid">
              <div className="card">
                <h3>Total Employees</h3>
                <p className="stat-number">{analytics.totalEmployees}</p>
              </div>
              <div className="card">
                <h3>Total Departments</h3>
                <p className="stat-number">{analytics.totalDepartments}</p>
              </div>
              <div className="card">
                <h3>Average Salary</h3>
                <p className="stat-number">${analytics.averageSalary.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="card">
              <h3>Top Earners</h3>
              <div className="employee-list">
                {analytics.topEarners.map((emp, index) => (
                  <div key={index} className="employee-card">
                    <div>
                      <strong>{emp.name}</strong>
                      <p>{emp.department}</p>
                    </div>
                    <span>${emp.salary.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'employees' && (
          <div className="employees-section">
            <div className="card">
              <h3>Employee List</h3>
              <div className="employee-list">
                {employees.map(employee => (
                  <div key={employee.id} className="employee-card">
                    <div>
                      <strong>{employee.first_name} {employee.last_name}</strong>
                      <p>{employee.email}</p>
                      <p>{employee.department}</p>
                    </div>
                    <span>${employee.salary?.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="departments-section">
            <div className="card">
              <h3>Department Overview</h3>
              <div className="employee-list">
                {departments.map(dept => (
                  <div key={dept.id} className="employee-card">
                    <div>
                      <strong>{dept.name}</strong>
                      <p>{dept.location}</p>
                    </div>
                    <span>{dept.employee_count} employees</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;