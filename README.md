# Student Management REST API

A beginner-friendly REST API built with Node.js, Express.js and MySQL. It supports student registration and CRUD operations.

## Features
- Register a student
- Retrieve all students
- Retrieve a student by ID
- Update student details
- Delete a student
- MySQL connection health check
- Basic request validation and duplicate-email handling
- Parameterized SQL queries

## Tech stack
Node.js, Express.js, MySQL 8, mysql2, dotenv, Postman.

## Requirements
- Node.js and npm
- MySQL Server 8
- Postman (or another API client)

## Setup

### 1. Create the database
Open MySQL Workbench or MySQL Shell, connect to your MySQL server, and run the contents of `database/schema.sql`.

### 2. Configure environment variables
Copy `.env.example` to `.env` in the project root. Update `DB_PASSWORD` with your own MySQL password. Do not commit `.env` to GitHub.

### 3. Install dependencies
From this project directory, run:

```bash
npm install
```

### 4. Start the server

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 5. Check database connectivity
Send `GET http://localhost:5000/api/health`. A successful response looks like:

```json
{ "status": "ok", "database": "connected" }
```

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Check database connection |
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Example request body
Use this JSON body for POST and PUT:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "course": "Computer Science",
  "year": "3rd Year"
}
```

## Postman testing
Import `postman/Student-Management-API.postman_collection.json` into Postman. Run the health check first, then register a student. Copy the returned student `id` into the collection's `studentId` variable before testing retrieve-by-ID, update and delete.

## Project structure

```text
student-management-rest-api/
├── config/
│   └── db.js
├── database/
│   └── schema.sql
├── postman/
│   └── Student-Management-API.postman_collection.json
├── routes/
│   └── students.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Important
This repository contains the implementation and test collection. It is not evidence that the API has been run successfully on another machine. Configure your local `.env`, start MySQL and the server, and execute the Postman requests before reporting test results.
