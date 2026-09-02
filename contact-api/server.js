import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const {
  PORT = 3456,
  MAILGUN_API_KEY,
  MAILGUN_DOMAIN,
  MAILGUN_API_URL = 'https://api.mailgun.net',
  CONTACT_TO = 'service@jacitadel.com',
  CONTACT_FROM,
  TURNSTILE_SECRET_KEY,
} = process.env;

const app = express();
app.use(cors());
app.use(express.json({ limit: '32kb' }));

function isConfigured() {
  return Boolean(MAILGUN_API_KEY && MAILGUN_DOMAIN);
}

async function verifyTurnstile(token, remoteip) {
  if (!TURNSTILE_SECRET_KEY) {
    return false;
  }

  const body = new URLSearchParams();
  body.append('secret', TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (remoteip) {
    body.append('remoteip', remoteip);
  }

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const data = await res.json();
  return data.success === true;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    mailgun: isConfigured(),
    turnstile: Boolean(TURNSTILE_SECRET_KEY),
  });
});

app.post('/api/contact', async (req, res) => {
  if (!isConfigured()) {
    return res.status(503).json({ message: 'Mailgun is not configured on the server.' });
  }

  if (!TURNSTILE_SECRET_KEY) {
    return res.status(503).json({ message: 'Turnstile is not configured on the server.' });
  }

  const { firstName, lastName, email, phone, branch, service, message, turnstileToken } = req.body ?? {};

  if (!turnstileToken) {
    return res.status(400).json({ message: 'Please complete the security check.' });
  }

  const turnstileValid = await verifyTurnstile(turnstileToken, req.ip);
  if (!turnstileValid) {
    return res.status(400).json({ message: 'Security check failed. Please try again.' });
  }

  if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !phone?.trim() || !branch || !service || !message?.trim()) {
    return res.status(400).json({ message: 'Please fill in all required fields.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  const from = CONTACT_FROM || `CITADEL Website <noreply@${MAILGUN_DOMAIN}>`;
  const subject = `New Contact Form: ${service} — ${firstName.trim()} ${lastName.trim()}`;
  const text = [
    'New contact form submission from jacitadel.com',
    '',
    `Name: ${firstName.trim()} ${lastName.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Preferred Branch: ${branch}`,
    `Service of Interest: ${service}`,
    '',
    'Message:',
    message.trim(),
  ].join('\n');

  const form = new FormData();
  form.append('from', from);
  form.append('to', CONTACT_TO);
  form.append('subject', subject);
  form.append('text', text);
  form.append('h:Reply-To', email.trim());

  try {
    const mailgunRes = await fetch(`${MAILGUN_API_URL}/v3/${MAILGUN_DOMAIN}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`api:${MAILGUN_API_KEY}`).toString('base64')}`,
      },
      body: form,
    });

    if (!mailgunRes.ok) {
      const errBody = await mailgunRes.text();
      console.error('Mailgun error:', mailgunRes.status, errBody);
      return res.status(502).json({ message: 'Failed to send your message. Please try again or call us directly.' });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error('Contact API error:', err);
    res.status(500).json({ message: 'Unable to send your message. Please call us at (876) 979-9590.' });
  }
});

app.listen(PORT, () => {
  console.log(`Contact API listening on http://localhost:${PORT}`);
  if (!isConfigured()) {
    console.warn('Warning: MAILGUN_API_KEY or MAILGUN_DOMAIN is missing. Copy .env.example to .env');
  }
  if (!TURNSTILE_SECRET_KEY) {
    console.warn('Warning: TURNSTILE_SECRET_KEY is missing. Copy .env.example to .env');
  }
});
