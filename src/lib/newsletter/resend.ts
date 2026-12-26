import { createHash } from 'node:crypto';
import { createConfirmToken, type Signup } from './token';
import { texts } from './texts';

const RESEND_API = 'https://api.resend.com';

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return {
    authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    'content-type': 'application/json',
    ...extra,
  };
}

/** Verschickt die Bestätigungsmail. Eingetragen wird hier noch niemand. */
export async function sendConfirmation(signup: Signup): Promise<boolean> {
  const site = process.env.SITE_URL ?? 'https://tobiasoberrauch.de';
  const url = `${site}/newsletter/bestaetigen?t=${createConfirmToken(signup)}`;
  const c = texts[signup.locale];
  // Höchstens eine Mail je Adresse in zehn Minuten, damit niemand Fremde zuschütten kann.
  const slot = Math.floor(Date.now() / 600_000);
  const idempotency = createHash('sha256').update(`${signup.email}|${slot}`).digest('hex');

  const res = await fetch(`${RESEND_API}/emails`, {
    method: 'POST',
    headers: headers({ 'Idempotency-Key': `newsletter-${idempotency}` }),
    body: JSON.stringify({
      from: process.env.NEWSLETTER_FROM_EMAIL ?? 'Tobias Oberrauch <newsletter@tobiasoberrauch.de>',
      to: [signup.email],
      subject: c.subject,
      text: `${c.mail}\n\n${url}\n\n${c.mailIgnore}`,
      html: `<p>${c.mail}</p><p><a href="${url}">${c.button}</a></p><p>${c.mailIgnore}</p>`,
    }),
  });
  // 409: In diesem Zeitfenster ging schon eine Mail an diese Adresse.
  return res.ok || res.status === 409;
}

/** Trägt eine bestätigte Adresse ein oder aktiviert sie wieder. */
export async function addContact(signup: Signup): Promise<boolean> {
  const base = `${RESEND_API}/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`;
  // Resend kennt hier nur Namensfelder: first_name trägt die Sprache, last_name das Thema.
  const fields = {
    unsubscribed: false,
    first_name: signup.locale,
    ...(signup.topic === 'pharma' ? { last_name: 'pharma' } : {}),
  };
  const res = await fetch(base, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email: signup.email, ...fields }),
  });
  if (res.status !== 409) return res.ok;
  const patch = await fetch(`${base}/${encodeURIComponent(signup.email)}`, {
    method: 'PATCH',
    headers: headers(),
    body: JSON.stringify(fields),
  });
  return patch.ok;
}
