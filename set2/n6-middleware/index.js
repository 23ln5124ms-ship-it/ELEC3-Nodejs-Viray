// Name: Mariel Viray
// Section: IV-BSIT B
// Activity: N6 - Middleware and API Testing
// Date: December 6, 2026

const http = require("http");

// data kept in an array (no database)
let students = [
  { id: 1, name: "Mariel Viray", course: "BSIT" },
  { id: 2, name: "Margie Viray", course: "BTVTED" },
  { id: 3, name: "Mario Viray", course: "BIT" },
];

// Middleware 1: logger (method, URL, date and time)
function logger(req, res, next) {
  console.log(req.method + " " + req.url + " - " + new Date().toLocaleString());
  next(); // pass the request to the next step
}

// Middleware 2: sets the JSON header for all responses
function jsonHeader(req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next();
}

// send a JSON response (the header is already set by jsonHeader)
function sendJson(res, status, data) {
  res.statusCode = status;
  res.end(JSON.stringify(data));
}

// route handler: the same routing code from N5
function handleRequest(req, res) {
  const parts = req.url.split("/"); // "/api/students/2" -> ["", "api", "students", "2"]
  const isStudents = parts[1] === "api" && parts[2] === "students";
  const id = parts[3] ? Number(parts[3]) : null;

  if (!isStudents) {
    return sendJson(res, 404, { message: "Route not found" });
  }

  // GET /api/students
  if (req.method === "GET" && id === null) {
    return sendJson(res, 200, students);
  }

  // GET /api/students/:id
  if (req.method === "GET") {
    const student = students.find((s) => s.id === id);
    if (!student) return sendJson(res, 404, { message: "Student not found" });
    return sendJson(res, 200, student);
  }

  // POST /api/students
  if (req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const newStudent = {
          id: students.length ? students[students.length - 1].id + 1 : 1,
          name: data.name,
          course: data.course,
        };
        students.push(newStudent);
        sendJson(res, 201, newStudent);
      } catch (error) {
        sendJson(res, 400, { message: "Invalid JSON" });
      }
    });
    return;
  }

  // PUT /api/students/:id
  if (req.method === "PUT") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const student = students.find((s) => s.id === id);
      if (!student) return sendJson(res, 404, { message: "Student not found" });
      try {
        const data = JSON.parse(body);
        student.name = data.name || student.name;
        student.course = data.course || student.course;
        sendJson(res, 200, student);
      } catch (error) {
        sendJson(res, 400, { message: "Invalid JSON" });
      }
    });
    return;
  }

  // DELETE /api/students/:id
  if (req.method === "DELETE") {
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) return sendJson(res, 404, { message: "Student not found" });
    students.splice(index, 1);
    return sendJson(res, 200, { message: "Student deleted" });
  }

  sendJson(res, 405, { message: "Method not allowed" });
}

// the middleware chain: logger -> jsonHeader -> handleRequest
const server = http.createServer((req, res) => {
  logger(req, res, () => {
    jsonHeader(req, res, () => {
      handleRequest(req, res);
    });
  });
});

server.listen(8000, () => {
  console.log("=== N6 Middleware - Mariel Viray ===");
  console.log("API running on http://localhost:8000/api/students");
});