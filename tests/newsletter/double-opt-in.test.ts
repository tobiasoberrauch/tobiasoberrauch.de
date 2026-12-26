import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CONFIRM_TTL_MS, createConfirmToken, parseSignup, readConfirmToken } from '../../src/lib/newsletter/token';
import { addContact } from '../../src/lib/newsletter/resend';
import { POST } from '../../src/pages/api/subscribe';

const signup = { email: 'a@example.test', locale: 'de', topic: 'pharma' } as const;
const call = (body: unknown) =>
  POST({ request: new Request('http://x/', { method: 'POST', body: JSON.stringify(body) }) } as never) as Promise<Response>;

beforeEach(() => {
  vi.stubEnv('NEWSLETTER_SECRET', 'test-secret');
  vi.stubEnv('RESEND_API_KEY', 're_test');
  vi.stubEnv('RESEND_AUDIENCE_ID', 'aud');
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('Bestätigungs-Token', () => {
  it('ist lesbar, solange er gilt', () => {
    expect(readConfirmToken(createConfirmToken(signup))).toEqual(signup);
  });
  it('enthält die Adresse nicht im Klartext', () => {
    expect(Buffer.from(createConfirmToken(signup), 'base64url').toString('latin1')).not.toContain('example');
  });
  it('wird abgelaufen, verändert oder mit anderem Schlüssel abgelehnt', () => {
    const token = createConfirmToken(signup, 0);
    expect(readConfirmToken(token, CONFIRM_TTL_MS + 1)).toBeNull();
    const buf = Buffer.from(createConfirmToken(signup), 'base64url');
    buf[30] ^= 1;
    expect(readConfirmToken(buf.toString('base64url'))).toBeNull();
    const good = createConfirmToken(signup);
    vi.stubEnv('NEWSLETTER_SECRET', 'other');
    expect(readConfirmToken(good)).toBeNull();
    expect(readConfirmToken('')).toBeNull();
  });
  it('prüft Eingaben', () => {
    expect(parseSignup({ email: 'kaputt' })).toBeNull();
    expect(parseSignup({ email: ' A@B.de ', locale: 'xx', topic: 'x' })).toEqual({ email: 'a@b.de', locale: 'de', topic: 'general' });
  });
});

describe('Anmeldung', () => {
  it('verschickt nur die Mail und trägt noch niemanden ein', async () => {
    const f = vi.fn(async (_url: string, _init: RequestInit) => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', f);
    expect((await call(signup)).status).toBe(200);
    expect(f.mock.calls.map((c) => c[0])).toEqual(['https://api.resend.com/emails']);
    const token = /t=([\w-]+)/.exec(JSON.parse(String(f.mock.calls[0][1].body)).text)![1];
    expect(readConfirmToken(token)).toEqual(signup);
  });
  it('meldet fehlende Konfiguration', async () => {
    vi.stubEnv('NEWSLETTER_SECRET', '');
    vi.stubEnv('COMMUNITAS_SESSION_SECRET', '');
    expect((await call(signup)).status).toBe(503);
  });
  it('aktiviert bestehende Kontakte wieder', async () => {
    const f = vi.fn(async (_url: string, init: RequestInit) => new Response('{}', { status: init.method === 'PATCH' ? 200 : 409 }));
    vi.stubGlobal('fetch', f);
    expect(await addContact(signup)).toBe(true);
    expect(f.mock.calls[1][1].method).toBe('PATCH');
  });
});
