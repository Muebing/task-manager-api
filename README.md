# Task Manager API

RESTful API for managing tasks built with Node.js, Express.js, and MySQL. This project includes authentication using JWT, task ownership, pagination, search, filtering, API documentation, and automated testing.

## Tech Stack

- Node.js
- Express.js
- MySQL
- JWT (JSON Web Token)
- bcryptjs
- Swagger / OpenAPI
- Jest
- Supertest

## Features

- User Registration
- User Login
- Password Hashing
- JWT Authentication
- Task CRUD (Create, Read, Update, Delete)
- User Task Ownership
- Pagination
- Search Tasks
- Filter Tasks by Status
- Input Validation
- Centralized Error Handling
- API Documentation with Swagger
- Automated API Testing

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` | Register new user |
| POST | `/api/login` | Login user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all user's tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

All task endpoints require JWT authentication.

## API Documentation

Swagger documentation is available at:

`http://localhost:3000/api-docs`

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/task-manager-api.git
```

### 2. Navigate to Project

```bash
cd task-manager-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=task_manager_db
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

### 5. Run the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## Running Tests

Automated tests using Jest and Supertest:

```bash
npm test
```

## Project Structure

```text
task-manager-api/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── tests/
├── app.js
├── server.js
├── package.json
└── README.md
```

## Author

Backend API project developed as a learning and portfolio project using Node.js and Express.js.
