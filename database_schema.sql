-- Employee Management System Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS employee_management;
USE employee_management;

-- Departments table
CREATE TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(100) NOT NULL UNIQUE,
    location VARCHAR(100),
    manager_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Positions table
CREATE TABLE positions (
    position_id INT PRIMARY KEY AUTO_INCREMENT,
    position_title VARCHAR(100) NOT NULL,
    department_id INT,
    salary_range_min DECIMAL(10,2),
    salary_range_max DECIMAL(10,2),
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE SET NULL
);

-- Employees table
CREATE TABLE employees (
    employee_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    hire_date DATE NOT NULL,
    department_id INT,
    position_id INT,
    manager_id INT,
    status ENUM('active', 'inactive', 'terminated') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE SET NULL,
    FOREIGN KEY (position_id) REFERENCES positions(position_id) ON DELETE SET NULL,
    FOREIGN KEY (manager_id) REFERENCES employees(employee_id) ON DELETE SET NULL
);

-- Salaries table
CREATE TABLE salaries (
    salary_id INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT NOT NULL,
    basic_salary DECIMAL(10,2) NOT NULL,
    allowances DECIMAL(10,2) DEFAULT 0,
    deductions DECIMAL(10,2) DEFAULT 0,
    net_salary DECIMAL(10,2) GENERATED ALWAYS AS (basic_salary + allowances - deductions) STORED,
    effective_date DATE NOT NULL,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
);

-- Attendance table
CREATE TABLE attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    employee_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    check_in_time TIME,
    check_out_time TIME,
    work_hours DECIMAL(4,2),
    overtime_hours DECIMAL(4,2) DEFAULT 0,
    status ENUM('present', 'absent', 'late', 'half_day', 'holiday') DEFAULT 'present',
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (employee_id, attendance_date)
);

-- Insert sample data
INSERT INTO departments (department_name, location) VALUES
('Human Resources', 'Building A, Floor 1'),
('Information Technology', 'Building B, Floor 3'),
('Finance', 'Building A, Floor 2'),
('Marketing', 'Building C, Floor 1'),
('Operations', 'Building B, Floor 1');

INSERT INTO positions (position_title, department_id, salary_range_min, salary_range_max) VALUES
('HR Manager', 1, 60000, 80000),
('HR Specialist', 1, 40000, 55000),
('Software Engineer', 2, 50000, 75000),
('Senior Software Engineer', 2, 70000, 95000),
('IT Manager', 2, 80000, 100000),
('Accountant', 3, 45000, 65000),
('Finance Manager', 3, 70000, 90000),
('Marketing Executive', 4, 35000, 50000),
('Marketing Manager', 4, 60000, 80000),
('Operations Manager', 5, 65000, 85000);

INSERT INTO employees (first_name, last_name, email, phone, hire_date, department_id, position_id) VALUES
('John', 'Doe', 'john.doe@company.com', '555-0101', '2022-01-15', 2, 4),
('Jane', 'Smith', 'jane.smith@company.com', '555-0102', '2021-06-20', 1, 1),
('Robert', 'Johnson', 'robert.j@company.com', '555-0103', '2023-03-10', 3, 6),
('Emily', 'Davis', 'emily.davis@company.com', '555-0104', '2022-11-05', 4, 8),
('Michael', 'Wilson', 'michael.w@company.com', '555-0105', '2020-09-12', 5, 10);

INSERT INTO salaries (employee_id, basic_salary, allowances, deductions, effective_date) VALUES
(1, 85000, 5000, 2000, '2023-01-01'),
(2, 75000, 4000, 1500, '2023-01-01'),
(3, 55000, 3000, 1000, '2023-01-01'),
(4, 45000, 2500, 800, '2023-01-01'),
(5, 80000, 4500, 1800, '2023-01-01');

-- Create indexes for better performance
CREATE INDEX idx_employees_department ON employees(department_id);
CREATE INDEX idx_employees_position ON employees(position_id);
CREATE INDEX idx_salaries_employee ON salaries(employee_id);
CREATE INDEX idx_attendance_employee_date ON attendance(employee_id, attendance_date);
CREATE INDEX idx_attendance_date ON attendance(attendance_date);