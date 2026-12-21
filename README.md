# Task Management Backend API

A RESTful backend application built using Node.js, Express.js, and MongoDB. This project is designed to practice backend development concepts by building a Task Management System from scratch.

## Project Objective

The goal of this project is to understand how a real-world backend application works, including API development, database operations, authentication, authorization, and deployment.

## Tech Stack

- Node.js – JavaScript runtime
- Express.js – Backend framework
- MongoDB – NoSQL database
- Mongoose – MongoDB object modeling
- bcryptjs – Password hashing
- JSON Web Token (JWT) – Authentication
- Postman – API testing
- Git & GitHub – Version control

## Features to Implement

### 1. Project Setup
- Initialize Node.js project.
- Install required dependencies.
- Configure Express server.
- Set up environment variables.
- Create a proper folder structure.

### 2. Database Setup
- Connect MongoDB using Mongoose.
- Create User model.
- Create Task model.
- Define schema validation.

### 3. User Authentication
- User registration.
- User login.
- Hash passwords using bcryptjs.
- Generate JWT tokens.
- Verify JWT tokens using middleware.

### 4. Authorization
- Implement User and Admin roles.
- Restrict routes based on user roles.
- Allow users to access only their own tasks.

### 5. Task Management (CRUD)
- Create a new task.
- Get all tasks.
- Get a single task by ID.
- Update an existing task.
- Delete a task.

### 6. Additional Features
- Task status (Pending, In Progress, Completed).
- Task priority (Low, Medium, High).
- Task due dates.
- Filter tasks by status.
- Search tasks by title.
- Pagination and sorting.

### 7. Error Handling
- Handle invalid requests.
- Handle validation errors.
- Handle unauthorized access.
- Handle database errors.
- Create centralized error-handling middleware.

### 8. API Testing
- Test registration and login.
- Test JWT authentication.
- Test CRUD operations.
- Test authorization.
- Test error responses using Postman.

### 9. Deployment
- Push project to GitHub.
- Deploy backend to a hosting platform.
- Configure production environment variables.
- Test deployed API endpoints.

## Suggested Folder Structure

```text
task-management-backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   └── task.model.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── task.routes.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── utils/
│   │   └── app.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## API Routes (Planned)

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

All task routes will require JWT authentication.

## Environment Variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never upload your `.env` file to GitHub.

## How to Run the Project

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Test the API using Postman.

## Learning Goals

By completing this project, I aim to understand:

- How Node.js and Express work together.
- How to structure a backend project.
- How REST APIs work.
- How MongoDB stores and retrieves data.
- How authentication and authorization work.
- How middleware handles requests.
- How to test and deploy a backend application.

---

**Project Type:** Backend Development Practice

**Status:** In Progress 🚀
