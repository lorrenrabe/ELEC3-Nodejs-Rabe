# N5 - REST API

**Full Name:** Lorren Rabe  
**Section:** IV-BSIT-A  
**Course:** ELEC 3 - Node.js  
**Activity:** N5 - REST API

## Description
This activity demonstrates a REST API using Node.js built-in HTTP module. It manages student records using an in-memory array without a database.

## How to Run
Open the terminal in the project root and execute:

    node .\set2\n5-api\server.js

Server URL: http://localhost:8001

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieves all students |
| GET | /api/students/:id | Retrieves a student by ID |
| POST | /api/students | Adds a new student |
| PUT | /api/students/:id | Updates an existing student |
| DELETE | /api/students/:id | Deletes a student by ID |

## Sample Student Data
- Alex Santos - BSIT
- Maria Reyes - BSCS
- John Cruz - BSIT

## Testing
All five required API operations were successfully tested:
1. GET all students
2. GET student by ID
3. POST a new student
4. PUT update student
5. DELETE student
