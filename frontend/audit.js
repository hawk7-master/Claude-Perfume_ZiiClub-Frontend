/* ═══════════════════════════════════════════════════════════════════
   CLOUDÉ PERFUMES — Audit Logging System
   Tracks security-relevant actions in Supabase
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /**
   * Log a security-relevant action.
   * @param {string} action - e.g. 'admin_login', 'order_status_change', 'product_edit'
   * @param {object} details - metadata about the action
   */
  async function log(action, details = {}) {
    try {
      const supabase = window.supabaseClient;
      if (!supabase) return;

      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id || null;
      const userEmail = session?.user?.email || 'anonymous';

      const logEntry = {
        user_id: userId,
        user_email: userEmail,
        action: action,
        details: JSON.stringify(details),
        ip_address: null, // populated server-side if needed
        created_at: new Date().toISOString()
      };

      // Insert into audit_logs table (fire-and-forget, don't block UI)
      supabase.from('audit_logs').insert([logEntry]).then(({ error }) => {
        if (error) console.warn('Audit log failed:', error.message);
      });
    } catch (e) {
      // Audit logging should never break the app
      console.warn('Audit log error:', e.message);
    }
  }

  // ── Public API ──────────────────────────────────────────────────
  window.CloudeAudit = { log };
})();
