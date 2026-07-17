// ═══════════════════════════════════════════════
// ✨ CLOUDÉ — Frontend Auth System (Supabase)
// ═══════════════════════════════════════════════
(function () {
  'use strict';

  // ───── State ─────
  let currentUser = null;
  let authToken = null;
  const supabase = window.supabaseClient;

  // ───── Create Auth Modal HTML ─────
  function createAuthModal() {
    const modal = document.createElement('div');
    modal.className = 'auth-modal-backdrop';
    modal.id = 'auth-modal-backdrop';
    modal.innerHTML = `
      <div class="auth-modal">
        <div class="auth-modal-header">
          <div class="auth-brand">CLOUDÉ</div>
          <div class="auth-brand-sub">PERFUMES</div>
          <h2 class="auth-title" id="auth-modal-title">Welcome</h2>
          <p class="auth-subtitle">Enter your email to unlock the Cloudé fragrance world</p>
        </div>
        <div class="auth-divider"></div>
        <div class="auth-modal-body">
          <div class="auth-tabs">
            <button class="auth-tab active" data-tab="login" id="tab-login">Login</button>
            <button class="auth-tab" data-tab="signup" id="tab-signup">Create Account</button>
          </div>

          <div class="auth-message" id="auth-message"></div>

          <!-- LOGIN FORM -->
          <form class="auth-form" id="login-form">
            <div class="auth-form-group">
              <label>Email Address</label>
              <input type="email" id="login-email" placeholder="your@email.com" required autocomplete="email" />
            </div>
            <div class="auth-form-group">
              <label>Password</label>
              <input type="password" id="login-password" placeholder="Enter your password" required autocomplete="current-password" />
            </div>
            <button type="submit" class="auth-submit-btn" id="login-btn">Enter the World of Cloudé</button>
          </form>

          <!-- SIGNUP FORM -->
          <form class="auth-form" id="signup-form" style="display:none;">
            <div class="auth-form-group">
              <label>Email Address</label>
              <input type="email" id="signup-email" placeholder="your@email.com" required autocomplete="email" />
            </div>
            <div class="auth-form-group">
              <label>Create Password</label>
              <input type="password" id="signup-password" placeholder="Min 6 characters" required minlength="6" autocomplete="new-password" />
            </div>
            <div class="auth-extra-fields visible">
              <div class="auth-form-group">
                <label>Full Name (Optional)</label>
                <input type="text" id="signup-name" placeholder="Your name" autocomplete="name" />
              </div>
              <div class="auth-row">
                <div class="auth-form-group">
                  <label>Phone (Optional)</label>
                  <input type="tel" id="signup-phone" placeholder="+91..." autocomplete="tel" />
                </div>
                <div class="auth-form-group">
                  <label>Gender (Optional)</label>
                  <select id="signup-gender">
                    <option value="">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
            <button type="submit" class="auth-submit-btn" id="signup-btn">Create My Account</button>
          </form>

          <button class="auth-skip" id="auth-skip-btn">Continue as guest →</button>

          <p class="auth-footer-text">
            By continuing, you agree to Cloudé's Terms of Service<br>and Privacy Policy. Your data is encrypted and secure.
          </p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // ───── Create User Badge ─────
  function createUserBadge(user) {
    // Remove any existing badge
    const existing = document.getElementById('auth-user-badge');
    if (existing) existing.remove();

    const fullName = user?.user_metadata?.full_name || '';
    const email    = user?.email || 'User';

    const initials = (fullName || email)
      .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    const displayName = fullName || email.split('@')[0];

    // Escape dynamic values to prevent XSS
    const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => s;
    const safeInitials = esc(initials);
    const safeName = esc(displayName);

    const badge = document.createElement('div');
    badge.className = 'auth-user-badge';
    badge.id = 'auth-user-badge';
    badge.innerHTML = `
      <div class="auth-user-avatar">${safeInitials}</div>
      <span class="auth-user-name">${safeName}</span>
      <div class="auth-user-dropdown">
        <button class="auth-dropdown-item" onclick="window.CloudeAuth.showProfile()">My Profile</button>
        <button class="auth-dropdown-item" onclick="window.CloudeAuth.showOrders()">My Orders</button>
        <button class="auth-dropdown-item" onclick="window.CloudeAuth.showFeedback()">Give Feedback</button>
        <button class="auth-dropdown-item logout" onclick="window.CloudeAuth.logout()">Sign Out</button>
      </div>
    `;

    // Try to anchor inside the nav account wrapper; fallback to body
    const wrap = document.getElementById('nav-account-wrap');
    if (wrap) {
      wrap.style.position = 'relative';
      wrap.appendChild(badge);

      // Hook the account icon button to toggle dropdown (instead of navigate)
      const btn = document.getElementById('nav-account-btn');
      if (btn) {
        btn.onclick = (e) => {
          e.stopPropagation();
          badge.classList.toggle('open');
        };
      }
    } else {
      document.body.appendChild(badge);
      badge.addEventListener('click', (e) => {
        if (!e.target.closest('.auth-dropdown-item')) badge.classList.toggle('open');
      });
    }

    // ── Auto-hide after 3 seconds, then show on hover ──
    badge.classList.add('badge-visible');       // show immediately on login
    let autoHideTimer = setTimeout(() => {
      badge.classList.remove('badge-visible');  // hide after 3s
    }, 3000);

    // Show on hover over the account icon or badge itself
    const hoverTarget = document.getElementById('nav-account-wrap') || badge;
    hoverTarget.addEventListener('mouseenter', () => {
      clearTimeout(autoHideTimer);
      badge.classList.add('badge-visible');
    });
    hoverTarget.addEventListener('mouseleave', () => {
      if (!badge.classList.contains('open')) {
        badge.classList.remove('badge-visible');
      }
    });

    // Close dropdown + hide badge on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#nav-account-wrap') && !e.target.closest('.auth-user-badge')) {
        badge.classList.remove('open');
        badge.classList.remove('badge-visible');
      }
    });
  }

  // ───── Show/Hide Modal ─────
  function showAuthModal() {
    const backdrop = document.getElementById('auth-modal-backdrop');
    if (backdrop) {
      backdrop.classList.add('active');
    }
  }

  function hideAuthModal() {
    const backdrop = document.getElementById('auth-modal-backdrop');
    if (backdrop) {
      backdrop.classList.remove('active');
    }
  }

  // ───── Show Message ─────
  function showMessage(text, type = 'error') {
    const msg = document.getElementById('auth-message');
    if (!msg) return;
    msg.textContent = text;
    msg.className = `auth-message ${type}`;
    // Auto-hide after 5s
    setTimeout(() => { msg.className = 'auth-message'; }, 5000);
  }

  // ───── Tab Switching ─────
  function initTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const title = document.getElementById('auth-modal-title');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        if (tab.dataset.tab === 'login') {
          loginForm.style.display = 'flex';
          signupForm.style.display = 'none';
          title.textContent = 'Welcome Back';
        } else {
          loginForm.style.display = 'none';
          signupForm.style.display = 'flex';
          title.textContent = 'Join Cloudé';
        }

        // Clear messages
        const msg = document.getElementById('auth-message');
        if (msg) msg.className = 'auth-message';
      });
    });
  }

  // ───── Login Handler ─────
  function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('login-btn');
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;

      if (!email || !password) {
        showMessage('Please fill in all fields.');
        return;
      }

      btn.classList.add('loading');
      btn.disabled = true;

      try {
        if (!supabase) throw new Error("Supabase client is not configured.");
        
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        });

        if (error) throw error;

        currentUser = data.user;
        authToken = data.session.access_token;
        localStorage.removeItem('cloude_guest');

        showMessage('Welcome back!', 'success');

        setTimeout(() => {
          hideAuthModal();
          createUserBadge(currentUser);
        }, 800);

      } catch (err) {
        showMessage(err.message);
      } finally {
        btn.classList.remove('loading');
        btn.disabled = false;
      }
    });
  }

  // ───── Signup Handler ─────
  function initSignupForm() {
    const form = document.getElementById('signup-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('signup-btn');
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-password').value;
      const fullName = document.getElementById('signup-name').value.trim();
      const phone = document.getElementById('signup-phone').value.trim();
      const gender = document.getElementById('signup-gender').value;

      if (!email || !password) {
        showMessage('Email and password are required.');
        return;
      }

      // Strong password validation
      const pwCheck = window.CloudeSecurity ? window.CloudeSecurity.validatePassword(password) : { valid: password.length >= 8 };
      if (!pwCheck.valid) {
        showMessage(pwCheck.message || 'Password must be at least 8 characters with uppercase, lowercase, and a number.');
        return;
      }

      btn.classList.add('loading');
      btn.disabled = true;

      try {
        if (!supabase) throw new Error("Supabase client is not configured.");

        const { data, error } = await supabase.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              full_name: fullName,
              phone: phone,
              gender: gender
            }
          }
        });

        if (error) throw error;

        currentUser = data.user;
        authToken = data.session?.access_token || null;
        localStorage.removeItem('cloude_guest');

        showMessage('Account created successfully!', 'success');

        setTimeout(() => {
          hideAuthModal();
          createUserBadge(currentUser);
        }, 1000);

      } catch (err) {
        showMessage(err.message);
      } finally {
        btn.classList.remove('loading');
        btn.disabled = false;
      }
    });
  }

  // ───── Skip (Guest Mode) ─────
  function initSkipBtn() {
    const btn = document.getElementById('auth-skip-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        localStorage.setItem('cloude_guest', 'true');
        hideAuthModal();
      });
    }
  }

  // ───── Check Existing Session ─────
  async function checkSession() {
    if (!supabase) return false;

    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error || !session) return false;

      currentUser = session.user;
      authToken = session.access_token;
      createUserBadge(currentUser);
      return true;
    } catch (err) {
      return false;
    }
  }

  // ───── Logout ─────
  async function logout() {
    if (supabase) {
      await supabase.auth.signOut();
    }
    authToken = null;
    currentUser = null;
    localStorage.removeItem('cloude_guest');

    const badge = document.getElementById('auth-user-badge');
    if (badge) badge.remove();

    // Show login modal again
    showAuthModal();
  }

  // ───── Public API (for other scripts) ─────
  window.CloudeAuth = {
    getUser: () => currentUser,
    getToken: () => authToken,
    isLoggedIn: () => !!authToken && !!currentUser,
    showLogin: showAuthModal,
    logout: logout,

    showProfile: () => {
      if (!currentUser) return;
      const name = currentUser.user_metadata?.full_name || currentUser.email;
      window.location.href = 'account.html';
    },

    showOrders: async () => {
      if (!currentUser) { showAuthModal(); return; }
      const orders = window.CloudeDB
        ? await window.CloudeDB.getUserOrders(currentUser.id)
        : JSON.parse(localStorage.getItem('cloud_orders') || '[]').filter(o => o.user_id === currentUser.id || o.customer_email === currentUser.email);

      const existing = document.getElementById('cloude-orders-modal');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.id = 'cloude-orders-modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(80,50,60,0.4);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px;';

      // Escape dynamic order data to prevent XSS
      const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s);

      const rows = orders.length === 0
        ? '<p style="color:#8c6071;text-align:center;padding:2rem;">No orders yet.</p>'
        : orders.map(o => `
            <div style="background:rgba(255,255,255,0.6);border-radius:12px;padding:1rem;border:1px solid rgba(200,160,180,0.2);">
              <div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;">
                <strong style="color:#5a404b;">#${esc(o.order_number || o.id)}</strong>
                <span style="font-size:0.75rem;color:#8c6071;">${esc(new Date(o.created_at).toLocaleDateString())}</span>
              </div>
              <div style="font-size:0.82rem;color:#8c6071;">Status: <strong style="color:#c98595;">${esc(o.delivery_status || o.paymentStatus || 'Processing')}</strong></div>
              <div style="font-size:0.85rem;color:#5a404b;margin-top:0.3rem;">Total: <strong>$${esc((o.total_amount || o.total || 0).toFixed(2))}</strong> · ${esc(o.payment_type || o.paymentType || 'COD')}</div>
            </div>
          `).join('');

      modal.innerHTML = `
        <div style="background:linear-gradient(145deg,rgba(255,255,255,0.95),rgba(250,240,245,0.9));border-radius:24px;padding:2rem;max-width:460px;width:100%;max-height:80vh;overflow-y:auto;box-shadow:0 30px 60px rgba(180,140,160,0.25);border:1px solid rgba(255,255,255,0.8);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
            <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#5a404b;margin:0;">My Orders</h3>
            <button onclick="document.getElementById('cloude-orders-modal').remove()" style="background:none;border:none;font-size:1.2rem;cursor:pointer;color:#8c6071;">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.8rem;">${rows}</div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
    },

    showFeedback: async () => {
      // Custom modal instead of native prompt()
      const existing = document.getElementById('cloude-feedback-modal');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.id = 'cloude-feedback-modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(80,50,60,0.4);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px;';
      modal.innerHTML = `
        <div style="background:linear-gradient(145deg,rgba(255,255,255,0.95),rgba(250,240,245,0.9));border-radius:24px;padding:2rem;max-width:420px;width:100%;box-shadow:0 30px 60px rgba(180,140,160,0.25);border:1px solid rgba(255,255,255,0.8);">
          <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#5a404b;margin:0 0 0.5rem;">Share Your Thoughts</h3>
          <p style="font-size:0.82rem;color:#8c6071;margin:0 0 1rem;">We value your feedback about Cloudé</p>
          <textarea id="feedback-text" rows="4" maxlength="1000" placeholder="Tell us what you think..." style="width:100%;padding:0.8rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);resize:vertical;font-family:'Inter',sans-serif;box-sizing:border-box;"></textarea>
          <div id="feedback-msg" style="font-size:0.82rem;min-height:1.2rem;margin:0.5rem 0;"></div>
          <div style="display:flex;gap:0.8rem;">
            <button id="feedback-cancel" style="flex:1;padding:0.75rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;background:transparent;color:#8c6071;cursor:pointer;font-size:0.85rem;">Cancel</button>
            <button id="feedback-submit" style="flex:2;padding:0.75rem;border:none;border-radius:12px;background:linear-gradient(135deg,#c98595,#a87b8d);color:#fff;cursor:pointer;font-size:0.85rem;font-weight:600;">Submit Feedback</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('feedback-cancel').onclick = () => modal.remove();
      document.getElementById('feedback-submit').onclick = async () => {
        const text = document.getElementById('feedback-text').value.trim();
        const msgEl = document.getElementById('feedback-msg');
        if (!text) { msgEl.style.color = '#c94c4c'; msgEl.textContent = 'Please enter your feedback.'; return; }
        // Sanitize input
        const safeText = window.CloudeSecurity ? window.CloudeSecurity.sanitizeInput(text) : text;
        try {
          if (window.CloudeDB) {
            await window.CloudeDB.submitFeedback(safeText, 'feedback');
          } else if (supabase) {
            const { error } = await supabase.from('suggestions').insert([{ message: safeText, type: 'feedback', user_id: currentUser?.id || null }]);
            if (error) throw error;
          }
          msgEl.style.color = '#2a8a5f'; msgEl.textContent = 'Thank you for your feedback! 💌';
          setTimeout(() => modal.remove(), 1500);
        } catch (err) {
          msgEl.style.color = '#c94c4c'; msgEl.textContent = 'Failed to submit: ' + err.message;
        }
      };
      modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
    }
  };

  // ───── Session Security ─────
  function setupSessionMonitor() {
    if (!supabase) return;

    // Listen for auth state changes (expiry, sign out, etc.)
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') {
        if (!session) {
          // Session expired or user signed out
          currentUser = null;
          authToken = null;
          const badge = document.getElementById('auth-user-badge');
          if (badge) badge.remove();
        } else {
          // Token refreshed — update state
          currentUser = session.user;
          authToken = session.access_token;
        }
      }

      if (event === 'USER_UPDATED') {
        currentUser = session?.user || null;
      }
    });
  }

  // ───── Initialize ─────
  async function init() {
    createAuthModal();
    initTabs();
    initLoginForm();
    initSignupForm();
    initSkipBtn();

    // Check if user is already logged in
    const hasSession = await checkSession();

    // Setup session expiry monitoring
    setupSessionMonitor();

    if (!hasSession) {
      const isGuest = localStorage.getItem('cloude_guest');
      if (!isGuest) {
        // First visit or session expired — show auth modal after a brief delay
        setTimeout(showAuthModal, 1500);
      }
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
