/* ═══════════════════════════════════════════════════════════════════
   CLOUDÉ PERFUMES — Admin Authentication Guard
   Prevents unauthorized access to admin panel
   Must load BEFORE admin.js
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const ADMIN_GATE_ID = 'admin-auth-gate';
  const ADMIN_CONTENT_ID = 'admin-main-content';

  // ── Immediately hide all admin content ──────────────────────────
  // This runs synchronously before DOM renders visible content
  document.documentElement.style.visibility = 'hidden';

  // ── Build Login Gate UI ─────────────────────────────────────────
  function showLoginGate(message) {
    document.documentElement.style.visibility = 'visible';

    // Hide admin content
    const adminContent = document.getElementById(ADMIN_CONTENT_ID);
    if (adminContent) adminContent.style.display = 'none';

    // Remove existing gate if any
    const existing = document.getElementById(ADMIN_GATE_ID);
    if (existing) existing.remove();

    const gate = document.createElement('div');
    gate.id = ADMIN_GATE_ID;
    gate.style.cssText = `
      position: fixed; inset: 0; z-index: 99999;
      background: linear-gradient(135deg, #fdf6f8 0%, #f5eaf0 50%, #fdf0f5 100%);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Inter', sans-serif;
    `;
    gate.innerHTML = `
      <div style="background: rgba(255,255,255,0.9); backdrop-filter: blur(20px);
        border: 1px solid rgba(220,180,195,0.3); border-radius: 24px;
        padding: 3rem; max-width: 420px; width: 90%; text-align: center;
        box-shadow: 0 20px 60px rgba(180,140,160,0.15);">
        <div style="font-family: 'Cormorant Garamond', serif; font-size: 1.8rem;
          font-weight: 600; color: #5a404b; letter-spacing: 3px; margin-bottom: 0.3rem;">CLOUDÉ</div>
        <div style="font-size: 0.65rem; letter-spacing: 4px; color: #a87b8d;
          text-transform: uppercase; margin-bottom: 2rem;">ADMIN PANEL</div>
        <div id="admin-gate-msg" style="font-size: 0.85rem; color: #c94c4c;
          margin-bottom: 1rem; min-height: 1.2rem;">${message || ''}</div>
        <form id="admin-login-form" style="display: flex; flex-direction: column; gap: 1rem;">
          <input type="email" id="admin-login-email" placeholder="Admin email"
            autocomplete="email" required
            style="padding: 0.85rem 1.2rem; border: 1px solid rgba(200,160,180,0.4);
            border-radius: 14px; font-size: 0.9rem; outline: none;
            background: rgba(255,255,255,0.7); font-family: 'Inter', sans-serif;">
          <input type="password" id="admin-login-password" placeholder="Password"
            autocomplete="current-password" required
            style="padding: 0.85rem 1.2rem; border: 1px solid rgba(200,160,180,0.4);
            border-radius: 14px; font-size: 0.9rem; outline: none;
            background: rgba(255,255,255,0.7); font-family: 'Inter', sans-serif;">
          <button type="submit" id="admin-login-btn"
            style="padding: 0.9rem; border: none; border-radius: 14px;
            background: linear-gradient(135deg, #c98595, #a87b8d); color: #fff;
            font-size: 0.95rem; font-weight: 600; cursor: pointer;
            letter-spacing: 0.5px; font-family: 'Inter', sans-serif;
            transition: all 0.3s ease;">
            Sign In to Admin
          </button>
        </form>
        <a href="index.html" style="display: inline-block; margin-top: 1.5rem;
          font-size: 0.82rem; color: #8c6071; text-decoration: none;">
          ← Back to Store
        </a>
      </div>
    `;
    document.body.prepend(gate);

    // ── Handle Login ──
    document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('admin-login-btn');
      const msgEl = document.getElementById('admin-gate-msg');
      const email = document.getElementById('admin-login-email').value.trim();
      const password = document.getElementById('admin-login-password').value;

      if (!email || !password) {
        msgEl.textContent = 'Please enter email and password.';
        return;
      }

      btn.textContent = 'Verifying…';
      btn.disabled = true;

      try {
        const supabase = window.supabaseClient;
        if (!supabase) throw new Error('Authentication service unavailable.');

        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        // Check admin role
        const role = data.user?.user_metadata?.role;
        if (role !== 'admin') {
          await supabase.auth.signOut();
          throw new Error('Access denied. Admin privileges required.');
        }

        // Success — log the admin login
        if (window.CloudeAudit) {
          window.CloudeAudit.log('admin_login', { email: data.user.email });
        }

        msgEl.style.color = '#2a8a5f';
        msgEl.textContent = 'Access granted. Loading dashboard…';

        setTimeout(() => {
          gate.remove();
          const adminContent = document.getElementById(ADMIN_CONTENT_ID);
          if (adminContent) adminContent.style.display = '';
          document.documentElement.style.visibility = 'visible';
        }, 600);

      } catch (err) {
        msgEl.style.color = '#c94c4c';
        msgEl.textContent = err.message || 'Authentication failed.';
        btn.textContent = 'Sign In to Admin';
        btn.disabled = false;

        // Log failed attempt
        if (window.CloudeAudit) {
          window.CloudeAudit.log('admin_login_failed', { email, error: err.message });
        }
      }
    });
  }

  // ── Verify Session on Load ──────────────────────────────────────
  async function verifyAdminSession() {
    try {
      const supabase = window.supabaseClient;
      if (!supabase) {
        showLoginGate('Authentication service not available.');
        return;
      }

      const { data: { session }, error } = await supabase.auth.getSession();

      if (error || !session) {
        showLoginGate('');
        return;
      }

      // Verify admin role from session user metadata
      const role = session.user?.user_metadata?.role;
      if (role !== 'admin') {
        await supabase.auth.signOut();
        showLoginGate('Access denied. Admin privileges required.');
        return;
      }

      // ── Session is valid and user is admin ──
      document.documentElement.style.visibility = 'visible';

      // Listen for session expiry
      supabase.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT' || !session) {
          showLoginGate('Session expired. Please sign in again.');
        }
      });

    } catch (err) {
      showLoginGate('Authentication error. Please try again.');
    }
  }

  // ── Initialize ──────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', verifyAdminSession);
  } else {
    verifyAdminSession();
  }
})();
