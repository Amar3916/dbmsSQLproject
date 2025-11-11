# Employee Management System (EMS)

A full-stack web application for managing employee data, departments, salaries, and attendance with analytical reports for HR.

## Tech Stack
- **Frontend**: React.js with modern UI
- **Backend**: Node.js + Express.js
- **Database**: MySQL

## Quick Setup

### 1. Database Setup
```sql
-- Run the database schema
mysql -u root -p < database_schema.sql
```

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Features
- ✅ Employee Management (CRUD operations)
- ✅ Department Management
- ✅ Salary Tracking
- ✅ Attendance Management
- ✅ HR Analytics Dashboard
- ✅ Top Earners Report
- ✅ Department Statistics

## API Endpoints
- `GET /api/employees` - Get all employees
- `GET /api/departments` - Get all departments  
- `GET /api/analytics/dashboard` - Get dashboard analytics

## Database Schema
- **departments** - Department information
- **employees** - Employee personal and job details
- **salaries** - Salary details for employees
- **attendance** - Daily attendance and working hours
- **positions** - Job roles and salary ranges

## Screenshots
*Dashboard with analytics and employee management interface*

## Getting Started
1. Clone the repository
2. Set up MySQL database
3. Install dependencies for both frontend and backend
4. Start the backend server
5. Start the frontend development server
6. Access the application at http://localhost:3000