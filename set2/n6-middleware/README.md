# N6 - Middleware

**Full Name:** Lorren Rabe  
**Section:** IV-BSIT-A  
**Course:** ELEC 3 - Node.js  
**Activity:** N6 - Middleware

## Description

This activity demonstrates the use of middleware in a Node.js REST API. It implements two middleware functions: Logger Middleware and Content-Type Middleware.

The Logger Middleware records the HTTP method, request URL, and date and time of every incoming request. The Content-Type Middleware sets the response header to `application/json` before the request reaches the API handler.

## How to Run

Open the terminal in the project root and execute:

```powershell
node .\set2\n6-middleware\server.js
```

Server URL: `http://localhost:8002`

## Middleware Functions

### 1. Logger Middleware

- Logs the HTTP method of every incoming request.
- Logs the request URL.
- Records the date and time of each request.
- Calls `next()` to pass control to the next middleware.

### 2. Content-Type Middleware

- Sets the response Content-Type header to `application/json`.
- Calls `next()` to pass control to the request handler.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student by ID |

## Testing

All five required API operations were successfully tested using Thunder Client.

1. GET all students – 200 OK
2. GET student by ID – 200 OK
3. POST a new student – 201 Created
4. PUT update student – 200 OK
5. DELETE student – 200 OK

The final GET request confirmed that the deleted student was no longer included in the student list.

The Logger Middleware successfully displayed the request method, URL, and date and time in the terminal. The Content-Type Middleware also successfully set the response header to `application/json`.

## Screenshots

### 1. GET All Students

![GET All Students](screenshots/n6_get_all.png)

### 2. GET Student by ID

![GET Student by ID](screenshots/n6_get_by_id.png)

### 3. POST Add Student

![POST Add Student](screenshots/n6_post_student.png)

### 4. PUT Update Student

![PUT Update Student](screenshots/n6_put_student.png)

### 5. DELETE Student

![DELETE Student](screenshots/n6_delete_student.png)

### 6. GET All After Delete

![GET All After Delete](screenshots/n6_after_delete.png)

### 7. Logger Middleware Output

![Logger Middleware](screenshots/n6_logger.png)

### 8. Content-Type Response Header

![Content-Type Header](screenshots/n6_content_type.png)