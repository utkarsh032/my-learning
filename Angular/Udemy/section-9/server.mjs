// Small backend for the section 9 lessons (no packages needed).
// Start it with "npm run server", then run "ng serve" in a second terminal.
// ng serve sends every /api request here (see proxy.conf.json).
// Data lives in memory, so saved changes reset when the server restarts.
import { createServer } from 'node:http';

const PORT = 3000;

const courses = [
  { id: 1, title: 'Serverless Angular with Firebase Course' },
  { id: 2, title: 'Signals in Depth' },
  { id: 3, title: 'Angular HTTP Client' },
  { id: 4, title: 'Angular Testing In Depth (Signals Edition)' },
  { id: 5, title: 'Angular Testing Course' },
];

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
  }
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

const server = createServer(async (req, res) => {
  console.log(req.method, req.url);

  const { pathname } = new URL(req.url, `http://localhost:${PORT}`);

  const match = pathname.match(/^\/api\/courses(?:\/(\d+))?$/);
  if (!match) {
    return send(res, 404, { message: 'Not found' });
  }

  // GET /api/courses -> all courses
  if (!match[1]) {
    if (req.method === 'GET') {
      return send(res, 200, courses);
    }
    return send(res, 405, { message: 'Method not allowed' });
  }

  const id = Number(match[1]);
  const course = courses.find((c) => c.id === id);
  if (!course) {
    return send(res, 404, { message: `Course ${id} not found` });
  }

  // GET /api/courses/1 -> one course
  if (req.method === 'GET') {
    return send(res, 200, course);
  }

  // PUT /api/courses/1 with { title } -> saves the changes and returns the course
  if (req.method === 'PUT') {
    Object.assign(course, await readJson(req), { id });
    return send(res, 200, course);
  }

  send(res, 405, { message: 'Method not allowed' });
});

server.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}/api/courses`);
});
