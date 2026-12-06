// Name: Mariel Viray
// Section: IV-BSIT B
// Activity: N5 - REST-style API
// Date: December 6, 2026

const http = require("http");

// data kept in an array (no database)
let students = [
  { id: 1, name: "Mariel Viray", course: "BSIT" },
  { id: 2, name: "Margie Viray", course: "BTVTED" },
  { id: 3, name: "Mario Viray", course: "BIT" },
];

// send a JSON response with a status code
function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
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
});

server.listen(8000, () => {
  console.log("=== N5 Students API - Mariel Viray ===");
  console.log("API running on http://localhost:8000/api/students");
});