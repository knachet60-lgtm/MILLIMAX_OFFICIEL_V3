const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname);
const dataDir = path.join(root, 'data');
const portValue = Number(process.env.PORT || 8080);
const port = Number.isInteger(portValue) && portValue > 0 && portValue < 65536 ? portValue : 8080;
const host = process.env.HOST || '127.0.0.1';
const STUDIES_FILE = path.join(dataDir, 'studies.json');
const MAX_JSON_BYTES = 1_000_000;

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy': [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "img-src 'self' data:",
    "font-src 'self' https://fonts.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "script-src 'self' 'unsafe-inline'",
    "connect-src 'self' https: http://127.0.0.1:* http://localhost:*",
    "form-action 'self'"
  ].join('; ')
};

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.xml':  'application/xml',
  '.txt':  'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json'
};

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

ensureDataDir();

function httpError(message, statusCode = 400) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function readStudies() {
  try {
    if (!fs.existsSync(STUDIES_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(STUDIES_FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStudies(studies) {
  ensureDataDir();
  const tempFile = `${STUDIES_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(studies, null, 2), 'utf8');
  fs.renameSync(tempFile, STUDIES_FILE);
}

function send(res, status, headers = {}, body = '') {
  res.writeHead(status, { ...securityHeaders, ...headers });
  res.end(body);
}

function sendJson(res, status, payload) {
  const body = status === 204 ? '' : JSON.stringify(payload);
  send(res, status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  }, body);
}

function sendJsonError(res, err) {
  sendJson(res, err.statusCode || 400, { ok: false, error: err.message || 'Bad request' });
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    let rejected = false;

    const contentType = req.headers['content-type'] || '';
    if (contentType && !contentType.toLowerCase().includes('application/json')) {
      req.resume();
      reject(httpError('Content-Type must be application/json', 415));
      return;
    }

    req.on('data', chunk => {
      if (rejected) return;
      body += chunk;
      if (Buffer.byteLength(body, 'utf8') > MAX_JSON_BYTES) {
        rejected = true;
        req.destroy();
        reject(httpError('Payload too large', 413));
      }
    });
    req.on('end', () => {
      if (rejected) return;
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(cleanPlainObject(JSON.parse(body)));
      } catch (err) {
        reject(httpError('Invalid JSON', 400));
      }
    });
    req.on('error', reject);
  });
}

function cleanPlainObject(value, depth = 0) {
  if (depth > 6) return null;
  if (Array.isArray(value)) return value.slice(0, 100).map(item => cleanPlainObject(item, depth + 1));
  if (!value || typeof value !== 'object') {
    return typeof value === 'string' ? value.slice(0, 5000) : value;
  }

  const clean = {};
  for (const [key, item] of Object.entries(value)) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    clean[key.slice(0, 80)] = cleanPlainObject(item, depth + 1);
  }
  return clean;
}

function asBoundedNumber(value, fallback, label, min, max) {
  const number = value === undefined || value === null || value === '' ? fallback : Number(value);
  if (!Number.isFinite(number) || number < min || number > max) {
    throw httpError(`${label} invalide`, 422);
  }
  return number;
}

function asBoundedInteger(value, fallback, label, min, max) {
  return Math.round(asBoundedNumber(value, fallback, label, min, max));
}

function asText(value, maxLength = 500) {
  return String(value ?? '').trim().slice(0, maxLength);
}

function sanitizeContact(payload = {}) {
  return {
    nom: asText(payload.nom, 120),
    prenom: asText(payload.prenom, 120),
    email: asText(payload.email, 180),
    societe: asText(payload.societe, 180),
    sujet: asText(payload.sujet, 120),
    message: asText(payload.message, 3000),
    date: asText(payload.date, 80) || new Date().toISOString()
  };
}

function calculateMax(payload = {}) {
  const dryCost = asBoundedNumber(payload.dryCost, 582500, 'dryCost', 1, 1_000_000_000);
  const coeff = asBoundedNumber(payload.coeff, 1.35, 'coeff', 1, 3);
  const strategy = payload.strategy || 'balanced';
  const strategyCoeff = {
    smart: 1.32,
    creative: 1.25,
    balanced: coeff,
    aggressive: Math.max(1.18, Math.min(coeff, 1.24)),
    premium: Math.max(coeff, 1.5),
    'expert-manager': 1.42
  };
  const targetCoeff = strategyCoeff[strategy] || coeff;
  const total = Math.round(dryCost * targetCoeff);
  const overhead = Math.round(dryCost * 0.12);
  const netProfit = total - dryCost - overhead;
  const margin = Number((((total - dryCost) / total) * 100).toFixed(1));

  return {
    ok: true,
    strategy,
    coeff: Number(targetCoeff.toFixed(2)),
    dryCost,
    overhead,
    netProfit,
    total,
    margin
  };
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  const rawTarget = String(req.url || '');
  const rawPathname = rawTarget.split(/[?#]/)[0];
  let pathname;
  let rawClean;

  try {
    rawClean = decodeURIComponent(rawPathname);
  } catch {
    send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad request');
    return;
  }

  if (rawClean.replace(/\\/g, '/').split('/').includes('..')) {
    send(res, 403, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Forbidden');
    return;
  }

  try {
    pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;
  } catch {
    send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad request');
    return;
  }

  let clean;
  try {
    clean = decodeURIComponent(pathname);
  } catch {
    send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad request');
    return;
  }

  if (clean.includes('\0')) {
    send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad request');
    return;
  }

  if (method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (clean === '/api/health' && method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      service: 'MILLIMAX local API',
      time: new Date().toISOString()
    });
    return;
  }

  if (clean === '/api/contact' && method === 'POST') {
    readJson(req)
      .then(payload => sendJson(res, 200, {
        ok: true,
        type: 'contact',
        message: 'Contact received locally',
        received: sanitizeContact(payload)
      }))
      .catch(err => sendJsonError(res, err));
    return;
  }

  if (clean === '/api/analysis' && method === 'POST') {
    readJson(req)
      .then(payload => sendJson(res, 200, {
        ok: true,
        type: 'analysis',
        summary: {
          analysedLines: asBoundedInteger(payload.analysedLines, 145, 'analysedLines', 0, 100000),
          anomalies: asBoundedInteger(payload.anomalies, 12, 'anomalies', 0, 100000),
          missingUnitPrices: asBoundedInteger(payload.missingUnitPrices, 3, 'missingUnitPrices', 0, 100000),
          dryCost: asBoundedNumber(payload.dryCost, 582500, 'dryCost', 1, 1_000_000_000)
        }
      }))
      .catch(err => sendJsonError(res, err));
    return;
  }

  if (clean === '/api/max' && method === 'POST') {
    readJson(req)
      .then(payload => sendJson(res, 200, calculateMax(payload)))
      .catch(err => sendJsonError(res, err));
    return;
  }

  // GET /api/studies — list all saved studies
  if (clean === '/api/studies' && method === 'GET') {
    sendJson(res, 200, { ok: true, studies: readStudies() });
    return;
  }

  // POST /api/studies — save a new study
  if (clean === '/api/studies' && method === 'POST') {
    readJson(req)
      .then(payload => {
        const studies = readStudies();
        const study = {
          id: Date.now(),
          savedAt: new Date().toISOString(),
          ...payload
        };
        studies.unshift(study);
        if (studies.length > 200) studies.splice(200);
        writeStudies(studies);
        sendJson(res, 201, { ok: true, study });
      })
      .catch(err => sendJsonError(res, err));
    return;
  }

  // DELETE /api/studies/:id — remove one study
  const deleteMatch = clean.match(/^\/api\/studies\/(\d+)$/);
  if (deleteMatch && method === 'DELETE') {
    const id = Number(deleteMatch[1]);
    const studies = readStudies().filter(s => s.id !== id);
    writeStudies(studies);
    sendJson(res, 200, { ok: true, deleted: id });
    return;
  }

  if (clean.startsWith('/api/')) {
    sendJson(res, 404, { ok: false, error: 'API route not found' });
    return;
  }

  if (method !== 'GET' && method !== 'HEAD') {
    send(res, 405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' }, 'Method not allowed');
    return;
  }

  const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
  const file = path.resolve(root, rel);
  const rootWithSep = root.endsWith(path.sep) ? root : `${root}${path.sep}`;

  if (file !== root && !file.startsWith(rootWithSep)) {
    send(res, 403, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Forbidden');
    return;
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not found');
      return;
    }

    send(res, 200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream'
    }, method === 'HEAD' ? '' : data);
  });
});

server.on('error', (err) => {
  console.error(`MILLIMAX server error: ${err.message}`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`MILLIMAX running on http://${host}:${port}/app.html`);
});

// Keep the process alive when launched from IDE/task runners that close stdio.
setInterval(() => {}, 60 * 60 * 1000);
