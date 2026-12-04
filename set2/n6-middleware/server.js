// Full Name: Lorren Rabe
// Section: IV-BSIT-A
// Activity: N6 - Middleware
// Date: December 4, 2026

const http = require("http");

const PORT = 8002;

let students = [
    { id: 1, name: "Lorren Rabe", course: "BSIT" },
    { id: 2, name: "Kristel Rabe", course: "BSEd" },
    { id: 3, name: "Reycon Rabe", course: "BS MATH" }
];

// Middleware 1: Logger Middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// Middleware 2: Content-Type Middleware
function contentTypeMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Middleware execution
function runMiddleware(req, res, handler) {
    const middlewares = [
        loggerMiddleware,
        contentTypeMiddleware
    ];

    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index++];
            middleware(req, res, next);
        } else {
            handler(req, res);
        }
    }

    next();
}

// API Request Handler
function handleRequest(req, res) {
    const urlParts = req.url.split("/").filter(Boolean);

    if (urlParts[0] !== "api" || urlParts[1] !== "students") {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "Route not found" }));
    }

    const id = urlParts[2] ? Number(urlParts[2]) : null;

    if (req.method === "GET" && !id) {
        res.writeHead(200);
        return res.end(JSON.stringify(students));
    }

    if (req.method === "GET" && id) {
        const student = students.find(item => item.id === id);

        if (!student) {
            res.writeHead(404);
            return res.end(JSON.stringify({ message: "Student not found" }));
        }

        res.writeHead(200);
        return res.end(JSON.stringify(student));
    }

    if (req.method === "POST" && !id) {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            try {
                const newStudent = JSON.parse(body);

                if (!newStudent.name || !newStudent.course) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                }

                const nextId = students.length
                    ? Math.max(...students.map(item => item.id)) + 1
                    : 1;

                const student = {
                    id: nextId,
                    name: newStudent.name,
                    course: newStudent.course
                };

                students.push(student);

                res.writeHead(201);
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });

        return;
    }

    if (req.method === "PUT" && id) {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            try {
                const student = students.find(item => item.id === id);

                if (!student) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({
                        message: "Student not found"
                    }));
                }

                const updatedData = JSON.parse(body);

                student.name = updatedData.name || student.name;
                student.course = updatedData.course || student.course;

                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });

        return;
    }

    if (req.method === "DELETE" && id) {
        const index = students.findIndex(item => item.id === id);

        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

        const deletedStudent = students.splice(index, 1)[0];

        res.writeHead(200);
        return res.end(JSON.stringify({
            message: "Student deleted successfully",
            student: deletedStudent
        }));
    }

    res.writeHead(405);
    res.end(JSON.stringify({ message: "Method not allowed" }));
}

// Create HTTP Server
const server = http.createServer((req, res) => {
    runMiddleware(req, res, handleRequest);
});

server.listen(PORT, () => {
    console.log(`N6 Middleware server is running at http://localhost:${PORT}`);
});
