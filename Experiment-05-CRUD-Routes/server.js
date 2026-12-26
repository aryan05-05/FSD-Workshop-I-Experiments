const http = require('http');

let students = [{ id: 1, name: 'Aarav', age: 20 }];

const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};

const parseBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk.toString()));
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
  });

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // GET /students
  if (method === 'GET' && url === '/students') {
    return sendJSON(res, 200, students);
  }

  // POST /students
  if (method === 'POST' && url === '/students') {
    try {
      const { name, age } = await parseBody(req);
      if (!name || typeof age !== 'number') {
        return sendJSON(res, 400, { error: 'Valid name and age are required' });
      }
      const newStudent = { id: Date.now(), name, age };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch {
      return sendJSON(res, 400, { error: 'Invalid JSON body' });
    }
  }

  // Match /students/:id
  const idMatch = url.match(/^\/students\/(\d+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }

    // PUT /students/:id
    if (method === 'PUT') {
      try {
        const { name, age } = await parseBody(req);
        if (!name || typeof age !== 'number') {
          return sendJSON(res, 400, { error: 'Valid name and age are required' });
        }
        students[index] = { id, name, age };
        return sendJSON(res, 200, students[index]);
      } catch {
        return sendJSON(res, 400, { error: 'Invalid JSON body' });
      }
    }

    // DELETE /students/:id
    if (method === 'DELETE') {
      students.splice(index, 1);
      return sendJSON(res, 200, { message: 'Student deleted' });
    }
  }

  // Fallback 404
  return sendJSON(res, 404, { error: 'Route not found' });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});