// Name: Mariel Viray
// Section: IV-BSIT B
// Activity: N4 - Basic HTTP Server
// Date: December 6, 2026

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h1>Welcome to my Node.js Server!</h1>" +
      "<p>Hello, everyone! My name is Mariel Viray.</p>" +
      "<p>Section: IV-BSIT B</p>" +
      "<p>Thank you for visiting my page.</p>"
    );
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h1>About Me</h1>" +
      "<p>I am a student at the Pangasinan State University.</p>" +
      "<p>I am currently pursuing a degree in Bachelor of Science in Information Technology.</p>" +
      "<p>I love to watch movies and solve problems.</p>" 
      
    );
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h1>Contact Page</h1>" +
      "<p>Email: 23ln5124_ms@psu.edu.ph</p>" +
      "<p>Phone: 09692758353</p>"
    );
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 - Page not found</h1>");
  }
});

server.listen(8000, () => {
  console.log("=== N4 Basic HTTP Server - Mariel Viray (IV-BSIT B) ===");
  console.log("Server running on http://localhost:8000");
});