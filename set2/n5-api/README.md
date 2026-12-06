# N5 - Students REST API

| Method | Endpoint | What it does |
|--------|----------|--------------|
| GET | /api/students | Returns all students |
| GET | /api/students/:id | Returns one student, or 404 if not found |
| POST | /api/students | Adds a student from the JSON body (returns 201) |
| PUT | /api/students/:id | Updates an existing student |
| DELETE | /api/students/:id | Removes a student |

Run: `node index.js` (port 8000)