const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = Number(process.env.PORT || 8080);
const STUDIES_FILE = path.join(__dirname, 'data', 'studies.json');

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

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

function readStudies() {
  try {
    return JSON.parse(fs.readFileSync(STUDIES_FILE, 'utf8'));
  } catch { return []; }
}

function writeStudies(studies) {
  fs.writeFileSync(STUDIES_FILE, JSON.stringify(studies, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function calculateMax(payload = {}) {
  const dryCost = Number(payload.dryCost || 108010);
  const coeff = Number(payload.coeff || 1.35);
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
  const clean = decodeURIComponent(req.url.split('?')[0]);

  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (clean === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      service: 'MILLIMAX local API',
      time: new Date().toISOString()
    });
    return;
  }

  if (clean === '/api/contact' && req.method === 'POST') {
    readJson(req)
      .then(payload => sendJson(res, 200, {
        ok: true,
        type: 'contact',
        message: 'Contact received locally',
        received: payload
      }))
      .catch(err => sendJson(res, 400, { ok: false, error: err.message }));
    return;
  }

  if (clean === '/api/analysis' && req.method === 'POST') {
    readJson(req)
      .then(payload => sendJson(res, 200, {
        ok: true,
        type: 'analysis',
        summary: {
          analysedLines: payload.analysedLines || 145,
          anomalies: payload.anomalies || 12,
          missingUnitPrices: payload.missingUnitPrices || 3,
          dryCost: payload.dryCost || 108010
        }
      }))
      .catch(err => sendJson(res, 400, { ok: false, error: err.message }));
    return;
  }

  if (clean === '/api/max' && req.method === 'POST') {
    readJson(req)
      .then(payload => sendJson(res, 200, calculateMax(payload)))
      .catch(err => sendJson(res, 400, { ok: false, error: err.message }));
    return;
  }

  // GET /api/studies — list all saved studies
  if (clean === '/api/studies' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, studies: readStudies() });
    return;
  }

  // POST /api/studies — save a new study
  if (clean === '/api/studies' && req.method === 'POST') {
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
      .catch(err => sendJson(res, 400, { ok: false, error: err.message }));
    return;
  }

  // DELETE /api/studies/:id — remove one study
  const deleteMatch = clean.match(/^\/api\/studies\/(\d+)$/);
  if (deleteMatch && req.method === 'DELETE') {
    const id = Number(deleteMatch[1]);
    const studies = readStudies().filter(s => s.id !== id);
    writeStudies(studies);
    sendJson(res, 200, { ok: true, deleted: id });
    return;
  }

  const rel = clean === '/' ? '/index.html' : clean;
  const file = path.normalize(path.join(root, rel));

  if (!file.startsWith(root)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream'
    });
    res.end(data);
  });
});

server.on('error', (err) => {
  console.error(`MILLIMAX server error: ${err.message}`);
  process.exitCode = 1;
});

server.listen(port, '0.0.0.0', () => {
  console.log(`MILLIMAX running on http://localhost:${port}/app.html`);
});

// Keep the process alive when launched from IDE/task runners that close stdio.
setInterval(() => {}, 60 * 60 * 1000);
