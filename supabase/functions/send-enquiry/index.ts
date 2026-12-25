import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SERVICES = new Set([
  'Entry-Level Resume',
  'Professional Resume',
  'Management Resume',
  'Director / Executive Resume',
  'VP / C-Suite Package',
  'Board Resume Package',
  'Cover Letter',
  'LinkedIn Optimization',
  'Executive Biography',
  'Career Consultation',
  'Interview Preparation',
  'Career Coaching',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}

function clean(value: unknown, max: number) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

async function sha256(value: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes)).map(item => item.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json(405, { ok: false, error: 'Use POST to send an enquiry.' });

  const apiKey = Deno.env.get('RESEND_API_KEY') ?? '';
  if (!apiKey) {
    return json(503, {
      ok: false,
      error: 'Email delivery is not configured yet. The site owner still needs to add the Resend API key.',
    });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json(400, { ok: false, error: 'The enquiry could not be read.' });
  }

  if (clean(payload.company, 80)) {
    return json(200, { ok: true });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 254).toLowerCase();
  const phone = clean(payload.phone, 40);
  const service = clean(payload.service, 80);
  const message = String(payload.message ?? '').trim().slice(0, 2000);
  const consent = payload.consent === true;

  if (name.length < 2) return json(400, { ok: false, error: 'Enter your full name.' });
  if (!EMAIL_RE.test(email)) return json(400, { ok: false, error: 'Enter a valid email address.' });
  if (!SERVICES.has(service)) return json(400, { ok: false, error: 'Choose a service from the list.' });
  if (message.length < 10) return json(400, { ok: false, error: 'Tell us a little more about what you need.' });
  if (!consent) return json(400, { ok: false, error: 'Please confirm the privacy statement before sending.' });
  if ((message.match(/https?:\/\//gi) ?? []).length > 4) {
    return json(400, { ok: false, error: 'Please remove extra links from the message and try again.' });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  if (supabaseUrl && serviceKey) {
    const admin = createClient(supabaseUrl, serviceKey);
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const ipHash = await sha256(ip + '|ascendant-enquiry');
    const { data: existing } = await admin.from('enquiry_rate').select('window_start, count').eq('ip_hash', ipHash).maybeSingle();
    const now = Date.now();
    if (existing) {
      const started = new Date(existing.window_start).getTime();
      if (now - started < 60 * 60 * 1000 && existing.count >= 5) {
        return json(429, { ok: false, error: 'Too many enquiries were sent from this connection. Please email us directly.' });
      }
      if (now - started >= 60 * 60 * 1000) {
        await admin.from('enquiry_rate').update({ window_start: new Date().toISOString(), count: 1 }).eq('ip_hash', ipHash);
      } else {
        await admin.from('enquiry_rate').update({ count: existing.count + 1 }).eq('ip_hash', ipHash);
      }
    } else {
      await admin.from('enquiry_rate').insert({ ip_hash: ipHash, count: 1 });
    }
  }

  const from = Deno.env.get('ENQUIRY_FROM') || 'Ascendant Career <beth.t@example.com>';
  const to = 'contact@ascendantcareer.com';
  const text = [
    'New website enquiry',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + (phone || 'Not provided'),
    'Service: ' + service,
    '',
    message,
  ].join('\n');

  const send = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: 'Ascendant Career enquiry: ' + service,
      text,
    }),
  });

  const result = await send.json().catch(() => null) as { id?: string; message?: string } | null;
  if (!send.ok || !result?.id) {
    const detail = result?.message || 'The email service did not accept the enquiry.';
    return json(502, { ok: false, error: detail });
  }

  return json(200, { ok: true, id: result.id });
});
