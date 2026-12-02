import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const PRAYERS_FILE = path.join(DATA_DIR, 'prayers.json');

export interface PrayerEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  ameenCount: number;
  createdAt: string;
  isOpeningDua?: boolean;
}

const OPENING_PRAYERS: PrayerEntry[] = [
  {
    id: 'opening-nikkah-dua',
    name: 'Safiyanu (Sapeefy)',
    relation: 'Groom · Opening Prayer for Salima',
    message:
      'May Allah bless our journey towards January 2nd, 2027, make our Nikkah easy, put endless Barakah in our union, and make our marriage a source of Sakinah, Mawaddah and Rahmah. Ameen.',
    ameenCount: 1,
    createdAt: '2026-11-23T00:00:00.000Z',
    isOpeningDua: true,
  },
];

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(PRAYERS_FILE);
  } catch {
    await fs.writeFile(PRAYERS_FILE, JSON.stringify(OPENING_PRAYERS, null, 2), 'utf8');
  }
}

async function readPrayers(): Promise<PrayerEntry[]> {
  await ensureDataFile();
  try {
    const raw = await fs.readFile(PRAYERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...OPENING_PRAYERS];
    }
    return parsed as PrayerEntry[];
  } catch {
    return [...OPENING_PRAYERS];
  }
}

async function savePrayers(prayers: PrayerEntry[]): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await ensureDataFile();
    const tmpFile = `${PRAYERS_FILE}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(prayers, null, 2), 'utf8');
    await fs.rename(tmpFile, PRAYERS_FILE);
  });
  await writeQueue;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/prayers', async (_req, res) => {
    try {
      const prayers = await readPrayers();
      const sorted = [...prayers].sort((a, b) => {
        if (a.isOpeningDua && !b.isOpeningDua) return 1;
        if (!a.isOpeningDua && b.isOpeningDua) return -1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
      res.json({ prayers: sorted });
    } catch {
      res.status(500).json({ error: 'Unable to load prayers right now.' });
    }
  });

  app.post('/api/prayers', async (req, res) => {
    try {
      const name = sanitizeText(req.body?.name, 80);
      const relation = sanitizeText(req.body?.relation, 80) || 'Well-Wisher';
      const message = sanitizeText(req.body?.message, 600);

      if (name.length < 2) {
        res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
        return;
      }
      if (message.length < 5) {
        res.status(400).json({ error: 'Please write a short prayer or blessing (at least 5 characters).' });
        return;
      }

      const newPrayer: PrayerEntry = {
        id: crypto.randomUUID(),
        name,
        relation,
        message,
        ameenCount: 1,
        createdAt: new Date().toISOString(),
      };

      const existing = await readPrayers();
      const updated = [newPrayer, ...existing].slice(0, 500);
      await savePrayers(updated);

      res.status(201).json({ prayer: newPrayer });
    } catch {
      res.status(500).json({ error: 'Could not save your prayer. Please try again.' });
    }
  });

  app.post('/api/prayers/:id/ameen', async (req, res) => {
    try {
      const targetId = sanitizeText(req.params.id, 100);
      if (!targetId) {
        res.status(400).json({ error: 'Invalid prayer reference.' });
        return;
      }

      const prayers = await readPrayers();
      const index = prayers.findIndex((p) => p.id === targetId);
      if (index === -1) {
        res.status(404).json({ error: 'Prayer entry not found.' });
        return;
      }

      const updatedEntry: PrayerEntry = {
        ...prayers[index],
        ameenCount: (prayers[index].ameenCount || 0) + 1,
      };
      prayers[index] = updatedEntry;
      await savePrayers(prayers);

      res.json({ prayer: updatedEntry });
    } catch {
      res.status(500).json({ error: 'Could not record Ameen right now.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
