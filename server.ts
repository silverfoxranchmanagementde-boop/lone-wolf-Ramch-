import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(express.json({ limit: '25mb' }));

// In-memory Posse Fan Registry
interface PosseMember {
  id: string;
  badgeNumber: string;
  email: string;
  fullName: string;
  alias: string;
  favoriteBrother: string;
  hometown: string;
  role: string;
  personalMotto: string;
  joinDate: string;
}

const posseRegistry: PosseMember[] = [
  {
    id: 'posse-1',
    badgeNumber: 'LW-7701-AZ',
    email: 'sarah.creek@azoutdoors.org',
    fullName: 'Sarah Jenkins',
    alias: 'Cactus Wren',
    favoriteBrother: 'Wyatt Lone-Wolf',
    hometown: 'Sedona, Arizona',
    role: 'Range Scout',
    personalMotto: 'Keep your boots oiled and your powder dry.',
    joinDate: '2026-11-14',
  },
  {
    id: 'posse-2',
    badgeNumber: 'LW-7702-TX',
    email: 'cody.m@lone-star-rodeo.com',
    fullName: 'Cody McCallister',
    alias: 'Dust Devil',
    favoriteBrother: 'Travis Lone-Wolf',
    hometown: 'Fort Worth, Texas',
    role: 'Bronc Wrangler',
    personalMotto: 'Ride the rough ones first.',
    joinDate: '2026-11-20',
  },
  {
    id: 'posse-3',
    badgeNumber: 'LW-7703-TN',
    email: 'elena.strings@nashvilleacoustic.com',
    fullName: 'Elena Vance',
    alias: 'Songbird',
    favoriteBrother: 'Jesse Lone-Wolf',
    hometown: 'Nashville, Tennessee',
    role: 'Campfire Bard',
    personalMotto: 'There ain’t a heartache a guitar can’t soothe.',
    joinDate: '2026-12-02',
  },
  {
    id: 'posse-4',
    badgeNumber: 'LW-7704-MT',
    email: 'hunter.m@bigskytrails.net',
    fullName: 'Marcus Reid',
    alias: 'Shadow Elk',
    favoriteBrother: 'Dallas Lone-Wolf',
    hometown: 'Bozeman, Montana',
    role: 'Wilderness Tracker',
    personalMotto: 'The quiet hunter eats the fattest game.',
    joinDate: '2026-12-06',
  },
];

// Helper to get GoogleGenAI client
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API: Register Fan / Posse Member
app.post('/api/fans/register', (req, res) => {
  try {
    const { email, fullName, alias, favoriteBrother, hometown, role, personalMotto } = req.body;

    if (!email || !fullName) {
      return res.status(400).json({ error: 'Email and Full Name are required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const stateAbbr = hometown && hometown.includes(',')
      ? hometown.split(',')[1].trim().slice(0, 2).toUpperCase()
      : 'AZ';
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const badgeNumber = `LW-${randNum}-${stateAbbr || 'AZ'}`;

    const newMember: PosseMember = {
      id: `posse-${Date.now()}`,
      badgeNumber,
      email: String(email).trim(),
      fullName: String(fullName).trim(),
      alias: alias ? String(alias).trim() : 'Wild Frontier',
      favoriteBrother: favoriteBrother || 'Wyatt Lone-Wolf',
      hometown: hometown ? String(hometown).trim() : 'Phoenix, Arizona',
      role: role || 'Honorary Ranch Hand',
      personalMotto: personalMotto ? String(personalMotto).trim() : 'Honor the land, defend the herd.',
      joinDate: new Date().toISOString().split('T')[0],
    };

    posseRegistry.unshift(newMember);

    return res.status(201).json({
      success: true,
      member: newMember,
      totalCount: posseRegistry.length,
    });
  } catch (err: any) {
    console.error('Error in /api/fans/register:', err);
    return res.status(500).json({ error: 'Failed to complete registration.' });
  }
});

// API: List Posse Members
app.get('/api/fans/list', (_req, res) => {
  return res.json({
    members: posseRegistry,
    totalCount: posseRegistry.length,
  });
});

// API: Generate Custom AI Cowboy with Thinking Mode (gemini-4-carbon + ThinkingLevel.HIGH)
app.post('/api/gemini/create-cowboy', async (req, res) => {
  try {
    const {
      name,
      archetype,
      lifestyle,
      horseName,
      horseBreed,
      weaponOrTool,
      customTrait,
    } = req.body;

    const ai = getGenAI();

    const prompt = `You are the chief chronicler at the legendary Lone Wolf Western Ranch in Phoenix, Arizona (foothills of the Superstition Mountains).
Craft an authentic, deeply atmospheric, and legendary 8th Western Cowboy character profile to ride alongside the 7 Lone Wolf Brothers.

Inputs provided by the user:
- Desired Cowboy Name / Moniker: ${name || 'Choose a rugged frontier name'}
- Archetype: ${archetype || 'Frontier Drifter / Outlaw Hunter'}
- Lifestyle / Passion: ${lifestyle || 'Acoustic frontier balladry & wild mustangs'}
- Companion Horse Name: ${horseName || 'Legendary Steed'}
- Horse Breed: ${horseBreed || 'Arizona Dun Mustang'}
- Signature Tool / Weapon: ${weaponOrTool || 'Custom Lever-Action Winchester 1873 & Silver Spur'}
- Special Trait / Background: ${customTrait || 'Known for surviving a three-day Sonoran dust storm alone'}

Requirements:
Return ONLY a valid JSON object with the following schema:
{
  "name": string (full cowboy name),
  "moniker": string (legendary nickname, e.g. "The Ghost of Superstition"),
  "archetype": string,
  "lifestyle": string,
  "horse": {
    "name": string,
    "breed": string,
    "coatColor": string,
    "temperament": string,
    "specialBond": string (1-2 sentences on how they ride together in the Arizona desert)
  },
  "wardrobeAndGear": {
    "hat": string (e.g. "Charcoal 10X Beaver Stetson with rattlesnake band"),
    "coatOrVest": string,
    "boots": string,
    "signatureTool": string
  },
  "legendaryBackstory": string (3-4 vivid sentences detailing their origin, how they earned their reputation, and why they came to the Lone Wolf Cabin in Phoenix, Arizona),
  "campfireQuote": string (authentic western quote spoken around the hearth fire),
  "brotherSynergy": string (which of the 7 Lone Wolf brothers they ride closest with, e.g. Wyatt, Jesse, Travis, Dallas, Colton, Levi, or Beau, and why),
  "desertSurvivalSecret": string (an Arizona Sonoran desert trick they swear by)
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-carbon',
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    let cowboyData;
    try {
      cowboyData = JSON.parse(text);
    } catch {
      const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      cowboyData = JSON.parse(cleaned);
    }

    return res.json({ success: true, cowboy: cowboyData });
  } catch (err: any) {
    console.error('Error in /api/gemini/create-cowboy:', err);
    return res.status(500).json({
      error: err.message || 'Failed to generate cowboy with Gemini AI.',
    });
  }
});

// API: Audio Transcription (gemini-3.5-transcribe)
app.post('/api/gemini/transcribe', async (req, res) => {
  try {
    const { audioBase64, mimeType, noteTitle } = req.body;

    if (!audioBase64) {
      return res.status(400).json({ error: 'audioBase64 is required.' });
    }

    const ai = getGenAI();

    const audioPart = {
      inlineData: {
        mimeType: mimeType || 'audio/webm',
        data: audioBase64,
      },
    };

    const promptText = `You are the campfire scribe at the Lone Wolf Western Ranch in Phoenix, Arizona.
Transcribe this cowboy audio dispatch word-for-word with exact clarity.
Title of note: ${noteTitle || 'Campfire Voice Dispatch'}.
Return the precise transcript of what was spoken, capturing the natural cowboy tone and dialogue accurately.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [audioPart, { text: promptText }],
      },
    });

    return res.json({
      success: true,
      transcription: response.text || '(No speech detected)',
      timestamp: new Date().toLocaleTimeString(),
    });
  } catch (err: any) {
    console.error('Error in /api/gemini/transcribe:', err);
    return res.status(500).json({
      error: err.message || 'Failed to transcribe audio.',
    });
  }
});

// Clean @vite/client shim when HMR is disabled so Vite never attempts WebSocket connections
const NO_HMR_VITE_CLIENT_SHIM = `
const sheetsMap = new Map();
const linkSheetsMap = new Map();
if ("document" in globalThis) {
  document.querySelectorAll("style[data-vite-dev-id]").forEach((el) => {
    sheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
}
let lastInsertedStyle;
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement("afterend", style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]').forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    invalidate: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== "." && url[0] !== "/") return url;
  const pathname = url.replace(/[?#].*$/, "");
  const { search, hash } = new URL(url, "http://vite.dev");
  return pathname + "?" + queryToInject + (search ? "&" + search.slice(1) : "") + (hash || "");
}
export class ErrorOverlay extends HTMLElement {}
`;

// Vite middleware in dev or static serving in production
async function startServer() {
  const httpServer = http.createServer(app);
  const hmrDisabled = process.env.DISABLE_HMR === 'true';

  if (process.env.NODE_ENV !== 'production') {
    if (hmrDisabled) {
      app.get('/@vite/client', (_req, res) => {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.send(NO_HMR_VITE_CLIENT_SHIM);
      });
    }

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        ws: hmrDisabled ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Lone Wolf Western Ranch server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
