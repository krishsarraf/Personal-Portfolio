import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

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

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_FILE = path.join(os.tmpdir(), 'ks-portfolio-inquiries.json');
const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  return configured || EPHEMERAL_SESSION_SECRET;
}

function getConfiguredCredentials(): {
  username: string;
  password: string;
} | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  const username = (process.env.ADMIN_USERNAME || 'admin').trim();
  return { username, password };
}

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
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): { sub: string; exp: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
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

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function authenticateRequest(req: Request): { sub: string; exp: number } | null {
  const header = req.headers.get('authorization');
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return verifyToken(token);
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
  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

async function parseJsonBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const parsed = (await req.json()) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const subPath =
    url.pathname
      .replace(/^\/\.netlify\/functions\/api/, '')
      .replace(/^\/api/, '') || '/';
  const method = req.method.toUpperCase();

  if (method === 'POST' && subPath === '/admin/login') {
    const creds = getConfiguredCredentials();
    if (!creds) {
      return jsonResponse(
        {
          error:
            'Admin credentials are not configured on Netlify. Set ADMIN_USERNAME and ADMIN_PASSWORD in Site Configuration → Environment Variables and redeploy, or sign in with Google below.',
        },
        503
      );
    }

    const body = await parseJsonBody(req);
    if (!body) {
      return jsonResponse({ error: 'Invalid request payload.' }, 400);
    }

    const username =
      typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (
      !timingSafeEqualString(username, creds.username) ||
      !timingSafeEqualString(password, creds.password)
    ) {
      return jsonResponse({ error: 'Invalid username or password.' }, 401);
    }

    const token = signToken(username);
    return jsonResponse({ token, username });
  }

  if (method === 'GET' && subPath === '/admin/session') {
    const session = authenticateRequest(req);
    if (!session) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }
    return jsonResponse({ authenticated: true, username: session.sub });
  }

  if (method === 'POST' && subPath === '/inquiries') {
    const body = await parseJsonBody(req);
    if (!body) {
      return jsonResponse({ error: 'Invalid inquiry payload.' }, 400);
    }

    const id =
      typeof body.id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(body.id)
        ? body.id
        : crypto.randomUUID();
    const name =
      typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const subject =
      typeof body.subject === 'string' ? body.subject.trim().slice(0, 160) : '';
    const message =
      typeof body.message === 'string'
        ? body.message.trim().slice(0, 2000)
        : '';
    const source: InquirySource =
      body.source === 'hire_modal' ? 'hire_modal' : 'footer_form';

    if (
      !name ||
      email.length < 5 ||
      !EMAIL_REGEX.test(email) ||
      !subject ||
      !message
    ) {
      return jsonResponse({ error: 'Invalid inquiry payload.' }, 400);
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

    try {
      const existing = await readInquiries();
      const next = [record, ...existing.filter((item) => item.id !== id)];
      await writeInquiries(next);
      return jsonResponse({ id: record.id }, 201);
    } catch {
      return jsonResponse({ error: 'Failed to save inquiry.' }, 500);
    }
  }

  if (method === 'GET' && subPath === '/admin/inquiries') {
    const session = authenticateRequest(req);
    if (!session) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }
    try {
      const inquiries = await readInquiries();
      return jsonResponse({ inquiries });
    } catch {
      return jsonResponse({ error: 'Failed to load inquiries.' }, 500);
    }
  }

  const inquiryMatch = subPath.match(/^\/admin\/inquiries\/([a-zA-Z0-9_-]{1,128})$/);
  if (inquiryMatch) {
    const session = authenticateRequest(req);
    if (!session) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }
    const id = inquiryMatch[1];

    if (method === 'PATCH') {
      const body = await parseJsonBody(req);
      const rawStatus = body?.status;
      if (
        rawStatus !== 'new' &&
        rawStatus !== 'read' &&
        rawStatus !== 'replied'
      ) {
        return jsonResponse({ error: 'Invalid status.' }, 400);
      }
      try {
        const inquiries = await readInquiries();
        let found = false;
        const next: StoredInquiry[] = inquiries.map((item) => {
          if (item.id === id) {
            found = true;
            return { ...item, status: rawStatus };
          }
          return item;
        });
        if (!found) {
          return jsonResponse({ error: 'Inquiry not found.' }, 404);
        }
        await writeInquiries(next);
        return jsonResponse({ ok: true });
      } catch {
        return jsonResponse({ error: 'Failed to update inquiry.' }, 500);
      }
    }

    if (method === 'DELETE') {
      try {
        const inquiries = await readInquiries();
        const next = inquiries.filter((item) => item.id !== id);
        await writeInquiries(next);
        return jsonResponse({ ok: true });
      } catch {
        return jsonResponse({ error: 'Failed to delete inquiry.' }, 500);
      }
    }
  }

  return jsonResponse({ error: 'Not found' }, 404);
}
