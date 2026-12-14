// Small backend for the section 8 lessons (no packages needed).
// Start it with "npm run server", then run "ng serve" in a second terminal.
// ng serve sends every /api request here (see proxy.conf.json).
// Data lives in memory, so saved changes reset when the server restarts.
import { createServer } from 'node:http';
import { Readable } from 'node:stream';

const PORT = 3000;

// Uploaded files, by file name
const uploads = new Map();

// Uploads are kept in memory, and Node's form reader fails on files over about 2 GB,
// so bigger files get a 413 error instead
const MAX_UPLOAD_MB = 200;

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

// Reads a multipart/form-data body (what FormData sends) with the built-in Request class
function readForm(req) {
  return new Request(`http://localhost:${PORT}`, {
    method: 'POST',
    headers: { 'content-type': req.headers['content-type'] ?? '' },
    body: Readable.toWeb(req),
    duplex: 'half',
  })
    .formData()
    .catch(() => null);
}

async function handleUploads(req, res, name) {
  // POST /api/uploads with FormData { file } -> keeps the file and returns its url
  if (!name && req.method === 'POST') {
    const size = Number(req.headers['content-length'] ?? 0);
    if (size > MAX_UPLOAD_MB * 1024 * 1024) {
      // Read and throw away the body first, so the browser finishes sending and gets the error
      req.resume();
      req.on('end', () => send(res, 413, { message: `File is too large (max ${MAX_UPLOAD_MB} MB)` }));
      return;
    }

    const form = await readForm(req);
    if (!form) {
      return send(res, 400, { message: 'Could not read the upload' });
    }
    const file = form.get('file');
    if (!(file instanceof File)) {
      return send(res, 400, { message: 'Send the file in a "file" field' });
    }
    uploads.set(file.name, file);
    return send(res, 201, { url: `/api/uploads/${encodeURIComponent(file.name)}` });
  }

  // GET /api/uploads/photo.png -> the uploaded file
  if (name && req.method === 'GET') {
    const file = uploads.get(decodeURIComponent(name));
    if (!file) {
      return send(res, 404, { message: 'File not found' });
    }
    res.writeHead(200, { 'Content-Type': file.type || 'application/octet-stream' });
    return res.end(Buffer.from(await file.arrayBuffer()));
  }

  send(res, 405, { message: 'Method not allowed' });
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

  // GET /api/echo -> sends back the Authorization header this request arrived with
  if (pathname === '/api/echo') {
    return send(res, 200, { authorization: req.headers.authorization ?? null });
  }

  const upload =pathname.match(/^\/api\/uploads(?:\/(.+))?$/);
  if (upload) {
    return handleUploads(req, res, upload[1]);
  }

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
