import { type FormEvent, useEffect, useRef, useState } from 'react';
import { branchOptions, serviceOptions } from '../data/content';

const CONTACT_API = import.meta.env.VITE_CONTACT_API || '/api/contact';
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('');
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    let interval: number | undefined;

    const renderWidget = () => {
      if (!TURNSTILE_SITE_KEY || !turnstileRef.current || !window.turnstile || widgetId.current) {
        return;
      }

      widgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      interval = window.setInterval(() => {
        if (window.turnstile) {
          renderWidget();
          window.clearInterval(interval);
        }
      }, 100);
    }

    return () => {
      if (interval) window.clearInterval(interval);
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, []);

  const resetTurnstile = () => {
    setTurnstileToken('');
    if (widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!turnstileToken) {
      setStatus('Please complete the security check before submitting.');
      setStatusType('error');
      return;
    }

    setSubmitting(true);
    setStatus('');
    setStatusType('');

    const payload = {
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value.trim(),
      lastName: (form.elements.namedItem('lastName') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('email') as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value.trim(),
      branch: (form.elements.namedItem('branch') as HTMLSelectElement).value,
      service: (form.elements.namedItem('service') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
      turnstileToken,
    };

    try {
      const res = await fetch(CONTACT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus('Thank you! A member of our team will reach out to you shortly.');
        setStatusType('success');
        form.reset();
        resetTurnstile();
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus(data.message || 'Something went wrong. Please try again or call us directly.');
        setStatusType('error');
        resetTurnstile();
      }
    } catch {
      setStatus('Unable to send your message. Please call us at (876) 979-9590.');
      setStatusType('error');
      resetTurnstile();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-form-section" id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="title-rule" />
      <p className="section-sub" style={{ textAlign: 'left', marginBottom: 24 }}>
        Complete the form and one of our team members will reach out to you shortly.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input type="text" id="firstName" name="firstName" required />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" id="lastName" name="lastName" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input type="tel" id="phone" name="phone" required />
          </div>
          <div className="form-group">
            <label htmlFor="branch">Preferred Branch</label>
            <select id="branch" name="branch" required defaultValue="">
              <option value="" disabled>
                Select a branch
              </option>
              {branchOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="service">Service of Interest</label>
            <select id="service" name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group full">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required />
          </div>
          {TURNSTILE_SITE_KEY && (
            <div className="form-group full turnstile-wrap">
              <div ref={turnstileRef} />
            </div>
          )}
        </div>
        <button
          type="submit"
          className="btn-submit"
          disabled={submitting || (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)}
        >
          {submitting ? 'Sending...' : 'Send Message'}
        </button>
        {status && (
          <p className={`form-status form-status--${statusType}`}>{status}</p>
        )}
      </form>
    </section>
  );
}
