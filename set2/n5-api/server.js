
// Full Name: Lorren Rabe
// Section: IV-BSIT-A
// Activity: N5 - REST-style API
// Date: December 3, 2026

const http = require("http");

const PORT = 8001;

let students = [
    { id: 1, name: "Lorren Rabe", course: "BSIT" },
    { id: 2, name: "Kristel Rabe", course: "BSEd" },
    { id: 3, name: "Reycon Rabe", course: "BS MATH" }
];

const server = http.createServer((req, res) => {
    const urlParts = req.url.split("/").filter(Boolean);

    if (urlParts[0] !== "api" || urlParts[1] !== "students") {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Route not found" }));
    }

    const id = urlParts[2] ? Number(urlParts[2]) : null;

    if (req.method === "GET" && !id) {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(students));
    }

    if (req.method === "GET" && id) {
        const student = students.find(item => item.id === id);

        if (!student) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "Student not found" }));
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(student));
    }

    if (req.method === "POST" && !id) {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            try {
                const newStudent = JSON.parse(body);
                const nextId = students.length
                    ? Math.max(...students.map(item => item.id)) + 1
                    : 1;

                const student = {
                    id: nextId,
                    name: newStudent.name,
                    course: newStudent.course
                };

                if (!student.name || !student.course) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "Name and course are required" }));
                }

                students.push(student);
                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400, { "Content-Type": "application/json" });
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
                    res.writeHead(404, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "Student not found" }));
                }

                const updatedData = JSON.parse(body);
                student.name = updatedData.name || student.name;
                student.course = updatedData.course || student.course;

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });

        return;
    }

    if (req.method === "DELETE" && id) {
        const index = students.findIndex(item => item.id === id);

        if (index === -1) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "Student not found" }));
        }

        const deletedStudent = students.splice(index, 1)[0];

        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            message: "Student deleted successfully",
            student: deletedStudent
        }));
    }

    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Method not allowed" }));
});

server.listen(PORT, () => {
    console.log(`N5 API server is running at http://localhost:${PORT}`);
});

