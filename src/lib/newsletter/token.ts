/**
 * Zustandslose Bestätigungs-Token für das Double-Opt-in.
 *
 * Der Inhalt ist mit AES-256-GCM verschlüsselt, damit die E-Mail-Adresse nicht
 * lesbar in Links und Server-Logs steht. Format: b64url(iv | tag | ciphertext).
 */
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

export const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000;

export const NEWSLETTER_LOCALES = ['de', 'en', 'la', 'grc'] as const;
export type NewsletterLocale = (typeof NEWSLETTER_LOCALES)[number];
export type NewsletterTopic = 'general' | 'pharma';

export interface Signup {
  email: string;
  locale: NewsletterLocale;
  topic: NewsletterTopic;
}

function getSecret(): string | undefined {
  return process.env.NEWSLETTER_SECRET || process.env.COMMUNITAS_SESSION_SECRET || undefined;
}

export function hasSecret(): boolean {
  return Boolean(getSecret());
}

function key(): Buffer {
  const secret = getSecret();
  if (!secret) throw new Error('NEWSLETTER_SECRET is not set.');
  // Präfix trennt diesen Schlüssel von anderen Verwendungen desselben Geheimnisses.
  return createHash('sha256').update(`newsletter-confirm:${secret}`).digest();
}

export function parseSignup(input: unknown): Signup | null {
  if (!input || typeof input !== 'object') return null;
  const raw = input as Record<string, unknown>;
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return null;
  const locale = NEWSLETTER_LOCALES.find((l) => l === raw.locale) ?? 'de';
  return { email, locale, topic: raw.topic === 'pharma' ? 'pharma' : 'general' };
}

export function createConfirmToken(signup: Signup, now: number = Date.now()): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key(), iv);
  const body = JSON.stringify({ ...signup, exp: now + CONFIRM_TTL_MS });
  const data = Buffer.concat([cipher.update(body, 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64url');
}

/** Liefert null bei jedem Fehler: verändert, abgelaufen oder unlesbar. */
export function readConfirmToken(token: string, now: number = Date.now()): Signup | null {
  try {
    const buf = Buffer.from(token, 'base64url');
    if (buf.length < 29) return null;
    const decipher = createDecipheriv('aes-256-gcm', key(), buf.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(buf.subarray(12, 28));
    const body = Buffer.concat([decipher.update(buf.subarray(28)), decipher.final()]).toString('utf8');
    const parsed = JSON.parse(body) as { exp?: unknown };
    if (typeof parsed.exp !== 'number' || parsed.exp < now) return null;
    return parseSignup(parsed);
  } catch {
    return null;
  }
}
