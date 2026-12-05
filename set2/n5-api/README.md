# N5 - REST API

**Full Name:** Lorren Rabe  
**Section:** IV-BSIT-A  
**Course:** ELEC 3 - Node.js  
**Activity:** N5 - REST API

## Description

This activity demonstrates a REST API using Node.js built-in HTTP module. It manages student records using an in-memory array without a database.

## How to Run

Open the terminal in the project root and execute:

```powershell
node .\set2\n5-api\server.js
```

Server URL: `http://localhost:8001`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student by ID |

## Sample Student Data

- Lorren Rabe - BSIT
- Kristel Rabe - BSED
- Reycon Rabe - BS MATH

## Testing

All five required API operations were successfully tested using Thunder Client.

1. GET all students – 200 OK
2. GET student by ID – 200 OK
3. POST a new student – 201 Created
4. PUT update student – 200 OK
5. DELETE student – 200 OK

The final GET request confirmed that the deleted student was no longer included in the student list.

## Screenshots

### 1. GET All Students

![GET All Students](screenshots/n5_01_get_all_students.png)

### 2. GET Student by ID

![GET Student by ID](screenshots/n5_02_get_student_by_id.png)

### 3. POST Add Student

![POST Add Student](screenshots/n5_03_post_add_student.png)

### 4. PUT Update Student

![PUT Update Student](screenshots/n5_04_put_update_student.png)

### 5. DELETE Student

![DELETE Student](screenshots/n5_05_delete_student.png)

### 6. GET All After Delete

![GET All After Delete](screenshots/n5_06_get_all_after_delete.png)