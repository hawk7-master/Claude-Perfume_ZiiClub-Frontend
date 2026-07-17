/* ═══════════════════════════════════════════════════════════════════
   CLOUDÉ PERFUMES — Security Utilities
   XSS Protection, Input Sanitization, Form Validation
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ── HTML Escaping ────────────────────────────────────────────────
  // Converts special characters to HTML entities to prevent XSS
  function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;',
      '`': '&#96;'
    };
    return str.replace(/[&<>"'`/]/g, ch => map[ch]);
  }

  // ── Sanitize Input ──────────────────────────────────────────────
  // Strips dangerous patterns from user input before processing
  function sanitizeInput(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
      .replace(/javascript\s*:/gi, '')
      .replace(/data\s*:\s*text\/html/gi, '')
      .trim();
  }

  // ── Safe innerHTML Setter ───────────────────────────────────────
  // Use this instead of raw innerHTML — escapes all dynamic values
  // Usage: safeHTML(element, `<div>${esc(userInput)}</div>`)
  //   where esc = CloudeSecurity.escapeHTML
  function safeSetHTML(element, html) {
    if (!element) return;
    // Parse and re-serialize to strip dangerous content
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Remove dangerous elements
    const dangerous = doc.querySelectorAll('script, iframe, object, embed, form[action], link[rel="import"]');
    dangerous.forEach(el => el.remove());

    // Remove dangerous attributes from all elements
    const allEls = doc.body.querySelectorAll('*');
    allEls.forEach(el => {
      // Remove event handler attributes
      Array.from(el.attributes).forEach(attr => {
        if (attr.name.startsWith('on') || attr.value.match(/javascript\s*:/i)) {
          el.removeAttribute(attr.name);
        }
      });
    });

    element.innerHTML = doc.body.innerHTML;
  }

  // ── Form Validators ─────────────────────────────────────────────

  function validateEmail(email) {
    if (!email || typeof email !== 'string') return { valid: false, message: 'Email is required.' };
    const trimmed = email.trim();
    if (trimmed.length > 254) return { valid: false, message: 'Email is too long.' };
    const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!re.test(trimmed)) return { valid: false, message: 'Please enter a valid email address.' };
    return { valid: true, value: trimmed };
  }

  function validatePhone(phone) {
    if (!phone || typeof phone !== 'string') return { valid: false, message: 'Phone number is required.' };
    const digits = phone.replace(/[\s\-\(\)\+]/g, '');
    if (digits.length < 10 || digits.length > 15) return { valid: false, message: 'Please enter a valid phone number (10-15 digits).' };
    if (!/^\d+$/.test(digits)) return { valid: false, message: 'Phone number must contain only digits.' };
    return { valid: true, value: phone.trim() };
  }

  function validateName(name) {
    if (!name || typeof name !== 'string') return { valid: false, message: 'Name is required.' };
    const trimmed = name.trim();
    if (trimmed.length < 2) return { valid: false, message: 'Name must be at least 2 characters.' };
    if (trimmed.length > 100) return { valid: false, message: 'Name is too long.' };
    // Block obvious injection patterns
    if (/<|>|script|javascript|on\w+=/i.test(trimmed)) return { valid: false, message: 'Name contains invalid characters.' };
    return { valid: true, value: trimmed };
  }

  function validateAddress(address) {
    if (!address || typeof address !== 'string') return { valid: false, message: 'Address is required.' };
    const trimmed = address.trim();
    if (trimmed.length < 5) return { valid: false, message: 'Please enter a complete address.' };
    if (trimmed.length > 500) return { valid: false, message: 'Address is too long.' };
    if (/<script|javascript:|on\w+=/i.test(trimmed)) return { valid: false, message: 'Address contains invalid characters.' };
    return { valid: true, value: trimmed };
  }

  function validatePassword(password) {
    if (!password || typeof password !== 'string') return { valid: false, message: 'Password is required.' };
    if (password.length < 8) return { valid: false, message: 'Password must be at least 8 characters.' };
    if (password.length > 128) return { valid: false, message: 'Password is too long.' };
    if (!/[A-Z]/.test(password)) return { valid: false, message: 'Password must contain at least one uppercase letter.' };
    if (!/[a-z]/.test(password)) return { valid: false, message: 'Password must contain at least one lowercase letter.' };
    if (!/[0-9]/.test(password)) return { valid: false, message: 'Password must contain at least one number.' };
    return { valid: true };
  }

  function validatePincode(pin) {
    if (!pin || typeof pin !== 'string') return { valid: false, message: 'PIN code is required.' };
    const trimmed = pin.trim();
    if (!/^\d{5,6}$/.test(trimmed)) return { valid: false, message: 'Please enter a valid PIN code (5-6 digits).' };
    return { valid: true, value: trimmed };
  }

  // ── Rate Limiter (Client-Side) ──────────────────────────────────
  // Prevents rapid-fire form submissions
  const rateLimits = {};
  function rateLimit(key, intervalMs = 2000) {
    const now = Date.now();
    if (rateLimits[key] && (now - rateLimits[key]) < intervalMs) {
      return false; // Rate limited
    }
    rateLimits[key] = now;
    return true; // Allowed
  }

  // ── Public API ──────────────────────────────────────────────────
  window.CloudeSecurity = {
    escapeHTML,
    sanitizeInput,
    safeSetHTML,
    validateEmail,
    validatePhone,
    validateName,
    validateAddress,
    validatePassword,
    validatePincode,
    rateLimit
  };
})();
