/* =============================================================
   contact.js — Form Submission with mailto: fallback
   גיל סיטון — מטפלת רגשית
   ============================================================= */

// TODO: inject from build env
const SOURCE_TOKEN = "gil_therapy_secure_2026";

const WEBHOOK_URL = "https://hook.eu1.make.com/xac8wtpa12wjh2c3glfktolfowdvrbbw";
const MAILTO_TO = 'therapy@gilsitton.com';

const SUBJECT_LABELS = {
  'children': 'טיפול דיאדי ורגשי לילדים',
  'adults': 'טיפול רגשי למבוגרים',
  'zoom': 'טיפול בזום',
  'other': 'אחר'
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form);

    // Honeypot check
    const honeypot = form.querySelector('input[name="website"]')?.value || '';
    if (honeypot) {
      showSuccess(form, 'webhook');
      form.reset();
      return;
    }

    const payload = collect(form);
    if (!validate(form, payload)) return;

    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn?.textContent || 'לתיאום פגישה ראשונה';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'שולח...';
    }

    const webhookConfigured = WEBHOOK_URL && WEBHOOK_URL !== "YOUR_MAKE_WEBHOOK_URL_HERE";

    let mode = 'mailto';
    let webhookOk = false;

    if (webhookConfigured) {
      try {
        console.log("🚀 Sending payload to Make.com");
        
        // Send payload according to webhook-contract.md
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          console.log("✅ Webhook fetch succeeded");
          webhookOk = true;
          mode = 'webhook';

          // Track form submission success (GA4 & Meta Pixel) safely
          try {
            if (typeof gtag === 'function') {
              gtag('event', 'generate_lead', {
                'event_category': 'engagement',
                'event_label': 'contact_form'
              });
            }
          } catch (e) {
            console.error('[contact]', e.message);
          }
          try {
            if (typeof fbq === 'function') {
              fbq('track', 'Lead');
            }
          } catch (e) {
            console.error('[contact]', e.message);
          }
        } else {
          console.error("❌ Webhook fetch returned non-ok status");
        }
      } catch (err) {
        console.error('[contact]', err.message);
      }
    }

    // mailto fallback if webhook not configured OR failed
    if (!webhookOk) {
      try {
        window.location.href = buildMailto(payload);
      } catch (err) {
        console.error('[contact]', err.message);
      }
    }

    showSuccess(form, mode);
    form.reset();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});

/* ─── data ─── */

function collect(form) {
  const subjectKey = form.querySelector('#contact-subject')?.value || '';
  const now = new Date();
  
  // Format DD.MM.YYYY
  const dateStr = `${now.getDate()}.${now.getMonth() + 1}.${now.getFullYear()}`;
  // Format HH:MM
  const timeStr = now.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', hour12: false });

  return {
    site_source: "gil_therapy",
    name: form.querySelector('#contact-name')?.value.trim() || '',
    // Strip dashes and spaces so Make.com receives a clean dialable number
    phone: (form.querySelector('#contact-phone')?.value.trim() || '').replace(/[\-\s]/g, ''),
    email: form.querySelector('#contact-email')?.value.trim() || '',
    reason: SUBJECT_LABELS[subjectKey] || 'לא צוין',
    message: form.querySelector('#contact-message')?.value.trim() || '',
    date: dateStr,
    time: timeStr,
    source_token: SOURCE_TOKEN
  };
}

function validate(form, p) {
  let ok = true;
  if (!p.name) {
    showError('#contact-name', 'נא למלא שם מלא');
    ok = false;
  }
  if (!p.phone) {
    showError('#contact-phone', 'נא למלא מספר טלפון');
    ok = false;
  // Enforce Israeli prefix: +972 or 0, followed by digit 2-9 and 7-8 more digits
  } else if (!/^(?:\+?972|0)[2-9]\d{7,8}$/.test(p.phone)) {
    showError('#contact-phone', 'מספר הטלפון חייב להיות מספר ישראלי תקין');
    ok = false;
  }
  if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
    showError('#contact-email', 'כתובת האימייל אינה תקינה');
    ok = false;
  }
  return ok;
}

/* ─── mailto fallback ─── */

function buildMailto(p) {
  const subjectLine = `פנייה מהאתר — ${p.name}`;
  const lines = [
    `שם: ${p.name}`,
    `טלפון: ${p.phone}`
  ];
  if (p.email) lines.push(`אימייל: ${p.email}`);
  if (p.reason) lines.push(`סיבת הפנייה: ${p.reason}`);
  if (p.message) {
    lines.push('');
    lines.push('הודעה:');
    lines.push(p.message);
  }
  lines.push('');
  lines.push(`נשלח מהאתר בתאריך ${p.date} בשעה ${p.time}`);
  const body = lines.join('\n');
  return `mailto:${MAILTO_TO}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;
}

/* ─── UI helpers ─── */

function showError(selector, message) {
  const input = document.querySelector(selector);
  if (!input) return;
  const group = input.closest('.form-group');
  if (!group) return;
  group.classList.add('has-error');
  const errEl = group.querySelector('.form-error');
  if (errEl) errEl.textContent = message;
}

function clearErrors(form) {
  form.querySelectorAll('.form-group.has-error').forEach(g => {
    g.classList.remove('has-error');
    const errEl = g.querySelector('.form-error');
    if (errEl) errEl.textContent = '';
  });
}

function showSuccess(form, mode) {
  const container = form.closest('.contact-form')?.parentElement || form.parentElement;
  const successEl = container?.querySelector('.form-success') || document.querySelector('.form-success');
  if (!successEl) return;

  const textEl = successEl.querySelector('.form-success__text');
  const key = mode === 'mailto' ? 'msgMailto' : 'msgWebhook';
  if (textEl && successEl.dataset[key]) {
    textEl.textContent = successEl.dataset[key];
  }

  successEl.classList.add('is-visible');
  successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => successEl.classList.remove('is-visible'), 10000);
}
