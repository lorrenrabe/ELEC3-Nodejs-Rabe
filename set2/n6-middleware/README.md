# N6 - Middleware

**Full Name:** Lorren Rabe  
**Section:** IV-BSIT-A  
**Course:** ELEC 3 - Node.js  
**Activity:** N6 - Middleware

## Description

This activity demonstrates the use of middleware in a REST API using Node.js built-in HTTP module.

Two middleware functions are implemented:
1. Logger Middleware
2. Content-Type Middleware

## How to Run

Open the terminal in the project root and execute:

    node .\set2\n6-middleware\server.js

Server URL: http://localhost:8002

## Middleware Functions

### 1. Logger Middleware

Logs the HTTP method, request URL, and date and time for every incoming request.

### 2. Content-Type Middleware

Automatically sets the response Content-Type header to application/json for API responses.

Both middleware functions call next() to pass control to the next middleware or request handler.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieves all students |
| GET | /api/students/:id | Retrieves a student by ID |
| POST | /api/students | Adds a new student |
| PUT | /api/students/:id | Updates an existing student |
| DELETE | /api/students/:id | Deletes a student by ID |

## Sample Student Data

- Lorren Rabe - BSIT
- Kristel Rabe - BSEd
- Reycon Rabe - BS MATH

## Testing

All five API operations were tested successfully. The Logger Middleware displayed the request method, URL, and date and time in the terminal. The Content-Type Middleware returned application/json in the response header.
