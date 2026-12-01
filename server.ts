import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

type InquirySource = 'footer_form' | 'hire_modal';
type InquiryStatus = 'new' | 'read' | 'replied';

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  source: InquirySource;
  status: InquiryStatus;
  createdAt: string;
}

const PORT = Number(process.env.PORT) || 3000;
const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET?.trim() || EPHEMERAL_SESSION_SECRET;

const DATA_DIR = path.resolve(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'inquiries.json');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      exp: Date.now() + TOKEN_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): { sub: string; exp: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!timingSafeEqualString(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { sub?: unknown; exp?: unknown };
    if (
      typeof parsed.sub !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp < Date.now()
    ) {
      return null;
    }
    return { sub: parsed.sub, exp: parsed.exp };
  } catch {
    return null;
  }
}

async function readInquiries(): Promise<StoredInquiry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function writeInquiries(items: StoredInquiry[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const session = verifyToken(token);
  if (!session) {
    res.status(401).json({ error: 'Invalid or expired session' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const configuredPassword = process.env.ADMIN_PASSWORD;
    if (!configuredPassword) {
      res.status(503).json({
        error:
          'ADMIN_PASSWORD is not configured on the server. Set ADMIN_USERNAME and ADMIN_PASSWORD in environment variables, or sign in with Google below.',
      });
      return;
    }

    const configuredUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
    const body = req.body as { username?: unknown; password?: unknown };
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (
      !timingSafeEqualString(username, configuredUsername) ||
      !timingSafeEqualString(password, configuredPassword)
    ) {
      res.status(401).json({ error: 'Invalid username or password.' });
      return;
    }

    const token = signToken(username);
    res.json({ token, username });
  });

  app.get('/api/admin/session', requireAdmin, (_req: Request, res: Response) => {
    const configuredUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
    res.json({ authenticated: true, username: configuredUsername });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const id =
        typeof body.id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(body.id)
          ? body.id
          : crypto.randomUUID();
      const name =
        typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
      const email =
        typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
      const subject =
        typeof body.subject === 'string'
          ? body.subject.trim().slice(0, 160)
          : '';
      const message =
        typeof body.message === 'string'
          ? body.message.trim().slice(0, 2000)
          : '';
      const source: InquirySource =
        body.source === 'hire_modal' ? 'hire_modal' : 'footer_form';

      if (!name || email.length < 5 || !EMAIL_REGEX.test(email) || !subject || !message) {
        res.status(400).json({ error: 'Invalid inquiry payload.' });
        return;
      }

      const record: StoredInquiry = {
        id,
        name,
        email,
        subject,
        message,
        source,
        status: 'new',
        createdAt: new Date().toISOString(),
      };

      const existing = await readInquiries();
      const next = [record, ...existing.filter((item) => item.id !== id)];
      await writeInquiries(next);

      res.status(201).json({ id: record.id });
    } catch (error) {
      console.error('Failed to save inquiry:', error);
      res.status(500).json({ error: 'Failed to save inquiry.' });
    }
  });

  app.get(
    '/api/admin/inquiries',
    requireAdmin,
    async (_req: Request, res: Response) => {
      try {
        const inquiries = await readInquiries();
        res.json({ inquiries });
      } catch (error) {
        console.error('Failed to load inquiries:', error);
        res.status(500).json({ error: 'Failed to load inquiries.' });
      }
    }
  );

  app.patch(
    '/api/admin/inquiries/:id',
    requireAdmin,
    async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        const rawStatus = (req.body as { status?: unknown }).status;
        if (
          rawStatus !== 'new' &&
          rawStatus !== 'read' &&
          rawStatus !== 'replied'
        ) {
          res.status(400).json({ error: 'Invalid status.' });
          return;
        }
        const nextStatus: InquiryStatus = rawStatus;
        const inquiries = await readInquiries();
        let found = false;
        const next: StoredInquiry[] = inquiries.map((item) => {
          if (item.id === id) {
            found = true;
            return { ...item, status: nextStatus };
          }
          return item;
        });
        if (!found) {
          res.status(404).json({ error: 'Inquiry not found.' });
          return;
        }
        await writeInquiries(next);
        res.json({ ok: true });
      } catch (error) {
        console.error('Failed to update inquiry:', error);
        res.status(500).json({ error: 'Failed to update inquiry.' });
      }
    }
  );

  app.delete(
    '/api/admin/inquiries/:id',
    requireAdmin,
    async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        const inquiries = await readInquiries();
        const next = inquiries.filter((item) => item.id !== id);
        await writeInquiries(next);
        res.json({ ok: true });
      } catch (error) {
        console.error('Failed to delete inquiry:', error);
        res.status(500).json({ error: 'Failed to delete inquiry.' });
      }
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
