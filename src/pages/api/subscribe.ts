import type { APIRoute } from 'astro';
import { hasSecret, parseSignup } from '../../lib/newsletter/token';
import { sendConfirmation } from '../../lib/newsletter/resend';

export const prerender = false;

function json(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

/** Schritt 1 des Double-Opt-in: nur die Bestätigungsmail verschicken. */
export const POST: APIRoute = async ({ request }) => {
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_AUDIENCE_ID || !hasSecret()) {
    return json({ ok: false, code: 'not_configured' }, 503);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, code: 'invalid_body' }, 400);
  }

  const signup = parseSignup(payload);
  if (!signup) return json({ ok: false, code: 'invalid_email' }, 400);

  // Die Antwort verrät bewusst nicht, ob eine Adresse schon eingetragen ist.
  const sent = await sendConfirmation(signup).catch(() => false);
  return sent ? json({ ok: true }, 200) : json({ ok: false, code: 'upstream_error' }, 502);
};
