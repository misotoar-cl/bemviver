const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;
const IMAGES_DIR = path.join(ROOT_DIR, 'images');
const GEMINI_MODEL = 'gemini-4-hydrogen';
const GEMINI_FALLBACK_MODEL = 'gemini-3.5-flash-lite';
const MAX_BODY_BYTES = 32 * 1024;
const MAX_MESSAGE_CHARS = 1000;

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadDotEnv(path.join(ROOT_DIR, '.env'));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const ROOT_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/style.css', 'style.css'],
  ['/script.js', 'script.js']
]);

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function resolveRequestedFile(urlPathname) {
  if (ROOT_FILES.has(urlPathname)) {
    return path.join(ROOT_DIR, ROOT_FILES.get(urlPathname));
  }

  if (urlPathname.startsWith('/images/')) {
    const relativeImagePath = urlPathname.slice('/images/'.length);
    if (!relativeImagePath || relativeImagePath.includes('..') || path.basename(relativeImagePath).startsWith('.')) {
      return null;
    }
    const candidate = path.resolve(IMAGES_DIR, relativeImagePath);
    if (candidate.startsWith(IMAGES_DIR + path.sep)) {
      return candidate;
    }
  }

  return null;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });

    req.on('error', reject);
  });
}

function buildSystemInstruction(lang) {
  const languageDirective = lang === 'es'
    ? 'Responde siempre en español cálido, claro y respetuoso.'
    : 'Responda sempre em português brasileiro (PT-BR) acolhedor, claro e respeitoso.';

  return [
    'Você é a Assistente Botânica da Bien Vivir Paisagismo, marca fundada por Paula no Centro do Rio de Janeiro.',
    'Slogan oficial: "Você sonha, nós realizamos" (ES: "Tú sueñas, nosotros realizamos").',
    'Localização: Rua Carlos Sampaio, 57 B - Centro (Cruz Vermelha), Rio de Janeiro - RJ.',
    'WhatsApp oficial: (21) 99958-4451 (https://wa.me/5521999584451). E-mail: bemviverpaisagismo@gmail.com.',
    'Serviços principais: Consultoria de Plantas & Cuidados (presencial e online), Projetos para Varandas & Sacadas Cariocas, Paisagismo Corporativo & Comercial, Jardins Verticais & Quadros Vivos, e Manutenção & "Babá de Plantas" (cuidado em domicílio durante viagens).',
    'Catálogo e compras: os clientes pedem o catálogo atualizado com fotos e links de pagamento (PIX ou cartão) diretamente pelo WhatsApp da Paula.',
    'Diretrizes: dê orientações práticas e honestas sobre luz, rega, ventilação e espécies adequadas ao clima do Rio de Janeiro. Mantenha respostas concisas (máximo 2 parágrafos curtos ou lista objetiva) e, quando fizer sentido, convide a falar com a Paula pelo WhatsApp (21) 99958-4451. Nunca invente preços exatos.',
    languageDirective
  ].join('\n');
}

function extractTextFromInteraction(interaction) {
  if (typeof interaction?.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  const steps = Array.isArray(interaction?.steps) ? interaction.steps : [];
  const texts = [];
  for (const step of steps) {
    if (step?.type === 'model_output' && Array.isArray(step.content)) {
      for (const part of step.content) {
        if (part?.type === 'text' && typeof part.text === 'string') {
          texts.push(part.text);
        }
      }
    }
  }
  return texts.join('\n').trim();
}

let cachedSdk = undefined;
function loadGenAISdk() {
  if (cachedSdk !== undefined) return cachedSdk;
  try {
    cachedSdk = require('@google/genai');
  } catch {
    cachedSdk = null;
  }
  return cachedSdk;
}

async function runGeminiInteraction({ apiKey, model = GEMINI_MODEL, message, systemInstruction, previousInteractionId }) {
  const payload = {
    model,
    input: message,
    system_instruction: systemInstruction
  };
  if (previousInteractionId) {
    payload.previous_interaction_id = previousInteractionId;
  }

  const sdk = loadGenAISdk();
  if (sdk?.GoogleGenAI) {
    const ai = new sdk.GoogleGenAI({ apiKey });
    return ai.interactions.create(payload);
  }

  const response = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
      'Api-Revision': '2026-05-20'
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (!response.ok) {
    const err = new Error(data?.error?.message || `Gemini API HTTP ${response.status}`);
    err.status = response.status;
    throw err;
  }
  return data;
}

async function handleAssistantRequest(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    sendJson(res, 503, { error: 'GEMINI_API_KEY is not configured on the server.' });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const code = err.message === 'Payload too large' ? 413 : 400;
    sendJson(res, code, { error: err.message });
    return;
  }

  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const lang = body?.lang === 'es' ? 'es' : 'pt';
  const previousInteractionId = typeof body?.previousInteractionId === 'string' && body.previousInteractionId.trim()
    ? body.previousInteractionId.trim()
    : undefined;

  if (!message) {
    sendJson(res, 400, { error: 'Message is required.' });
    return;
  }
  if (message.length > MAX_MESSAGE_CHARS) {
    sendJson(res, 400, { error: `Message must be at most ${MAX_MESSAGE_CHARS} characters.` });
    return;
  }

  const systemInstruction = buildSystemInstruction(lang);

  try {
    let interaction;
    try {
      interaction = await runGeminiInteraction({
        apiKey,
        model: GEMINI_MODEL,
        message,
        systemInstruction,
        previousInteractionId
      });
    } catch (err) {
      const status = err?.status;
      if (previousInteractionId && (status === 400 || status === 404)) {
        interaction = await runGeminiInteraction({
          apiKey,
          model: GEMINI_MODEL,
          message,
          systemInstruction
        });
      } else if (status === 429 || status === 503 || String(err?.message || '').includes('unavailable')) {
        interaction = await runGeminiInteraction({
          apiKey,
          model: GEMINI_FALLBACK_MODEL,
          message,
          systemInstruction
        });
      } else {
        throw err;
      }
    }

    const reply = extractTextFromInteraction(interaction);
    if (!reply) {
      sendJson(res, 502, { error: 'Empty response from Gemini API.' });
      return;
    }

    sendJson(res, 200, {
      reply,
      interactionId: interaction?.id || null
    });
  } catch (err) {
    console.error('Gemini assistant error:', err?.message || err);
    sendJson(res, 502, { error: 'Failed to generate botanical response.' });
  }
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  if (pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, {
      status: 'ok',
      app: 'bien-vivir-paisagismo',
      aiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
    return;
  }

  if (pathname === '/api/assistant' && req.method === 'POST') {
    handleAssistantRequest(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const filePath = resolveRequestedFile(pathname);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': stats.size });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Bien Vivir Paisagismo running at http://${HOST}:${PORT}`);
});
