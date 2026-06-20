# FlowPilot – SaaS Analytics Dashboard

## Overview

FlowPilot is a modern full-stack SaaS analytics dashboard built using React, TypeScript, Vite, Node.js, Express, MongoDB Atlas, and JWT Authentication.

The platform provides secure user authentication, analytics visualization, user management, protected APIs, and a scalable architecture suitable for real-world SaaS applications.

The project demonstrates modern frontend and backend development practices including JWT authentication, password hashing, protected routes, MongoDB integration, responsive UI design, API-driven architecture, and role-based extensibility.

---

## Features

### Authentication & Security

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcrypt
* Protected Backend APIs
* Protected Frontend Routes
* Secure Token Storage
* Logout Functionality

### Dashboard

* Revenue Metrics
* Sales Analytics
* Growth Statistics
* Active User Statistics
* Recent Activity Section
* AI Insights Panel

### User Management

* View Registered Users
* Search Users
* User Details Modal
* Real MongoDB User Data
* Secure User API Access

### Settings

* Theme Preferences
* Dark Mode
* Light Mode
* Dashboard Configuration

### Analytics

* Revenue Visualization
* Growth Tracking
* Interactive Charts using Recharts

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* React Router DOM
* Tailwind CSS
* Axios
* Recharts
* Lucide React

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcryptjs
* dotenv
* CORS

---

## Project Architecture

FlowPilot follows a modern client-server architecture.

Frontend:

flowpilot_dashboard/

Backend:

flowpilot_server/

Database:

MongoDB Atlas

Authentication:

JWT Token Based Authentication

---

## Folder Structure

Frontend

src/
├── api/
├── components/
├── context/
├── layouts/
├── pages/
├── routes/
├── App.tsx
└── main.tsx

Backend

src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
└── server.js

---

## Authentication Flow

1. User registers.
2. Password is hashed using bcrypt.
3. User data is stored in MongoDB.
4. User logs in.
5. JWT token is generated.
6. Token is stored in localStorage.
7. Protected APIs validate JWT using middleware.
8. Authorized users access dashboard resources.

---

## API Endpoints

Authentication

POST /api/auth/register

POST /api/auth/login

Dashboard

GET /api/dashboard

Users

GET /api/users

---

## Security Features

* Password Hashing
* JWT Verification
* Protected Routes
* Environment Variables
* MongoDB Secure Connection
* Unauthorized Request Blocking

---

## Installation

### Frontend

npm install

npm run dev

### Backend

npm install

npm run dev

---

## Environment Variables

Create a .env file in the backend root directory.

PORT=5000

JWT_SECRET=your_secret_key

MONGO_URI=your_mongodb_connection_string

---

## Future Enhancements

* Role-Based Access Control (RBAC)
* User Profile Management
* Real Analytics Engine
* AI-Powered Insights
* Subscription Plans
* Stripe Integration
* Email Verification
* Password Reset
* Team Collaboration
* Activity Logs
* Notifications System

---

## Author

Developed by Risha Singh

FlowPilot is designed as a scalable SaaS analytics platform demonstrating modern full-stack web development practices.
