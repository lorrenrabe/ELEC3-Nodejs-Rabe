// Full Name: Lorren Rabe
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: December 3, 2026

const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Welcome to My Home Page</h1><p>Name: Lorren Rabe</p><p>Section: IV-BSIT-A</p>");
    } else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>About Me</h1><p>I am a student learning Node.js programming.</p>");
    } else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Contact Page</h1><p>Welcome to my contact page.</p>");
    } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Page not found");
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
