/* ============================================================
   CLOUDÉ PERFUMES — MOBILE NAVIGATION SYSTEM
   Premium luxury mobile-only navigation controller
   ============================================================ */
(function () {
  'use strict';

  /* Only run on mobile */
  if (window.innerWidth > 768) return;

  /* ── Inject Mobile Navigation HTML ── */
  function injectMobileNav() {
    /* Detect current page */
    const path = window.location.pathname;
    const isShop = path.includes('shop');
    const isCart = path.includes('cart');
    const isCheckout = path.includes('checkout');
    const isAccount = path.includes('account');
    const isAdmin = path.includes('admin');
    const isHome = !isShop && !isCart && !isCheckout && !isAccount && !isAdmin;

    /* ── Mobile Header ── */
    const header = document.createElement('header');
    header.className = 'cloude-mobile-header';
    header.id = 'cloude-mobile-header';
    header.innerHTML = `
      <button class="m-header-btn" id="m-hamburger-btn" aria-label="Open Menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <line x1="4" y1="7" x2="20" y2="7"/>
          <line x1="4" y1="12" x2="16" y2="12"/>
          <line x1="4" y1="17" x2="12" y2="17"/>
        </svg>
      </button>
      <a href="index.html" class="m-header-logo">
        <span class="logo-text">CLOUDÉ</span>
        <span class="logo-sub">PERFUMES</span>
      </a>
      <button class="m-header-btn" style="position:relative" onclick="window.location.href='cart.html'" aria-label="Cart">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
          <path d="M3 6h18"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span class="m-header-cart-badge" id="m-header-cart-badge" style="display:none">0</span>
      </button>
    `;

    /* ── Bottom Dock ── */
    const dock = document.createElement('nav');
    dock.className = 'cloude-bottom-dock';
    dock.id = 'cloude-bottom-dock';
    dock.innerHTML = `
      <div class="dock-container">
        <button class="dock-tab ${isHome ? 'active' : ''}" data-tab="home" onclick="window.location.href='index.html'" aria-label="Home">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          </svg>
          <span class="dock-tab-label">Home</span>
        </button>
        <button class="dock-tab ${isShop ? 'active' : ''}" data-tab="shop" onclick="window.location.href='shop.html'" aria-label="Shop">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span class="dock-tab-label">Shop</span>
        </button>
        <button class="dock-tab" data-tab="ai" id="dock-ai-placeholder" aria-label="Ask AI" style="position: relative;">
          <!-- Concierge orb will be moved here -->
        </button>
        <button class="dock-tab ${path.includes('favorites') ? 'active' : ''}" data-tab="wishlist" onclick="window.location.href='favorites.html'" aria-label="Wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
          </svg>
          <span class="dock-tab-label">Wishlist</span>
          <span class="dock-badge" id="dock-wishlist-badge">0</span>
        </button>
        <button class="dock-tab" data-tab="search" id="dock-search-btn" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <span class="dock-tab-label">Search</span>
        </button>
      </div>
    `;

    /* ── Drawer Menu ── */
    const drawer = document.createElement('div');
    drawer.className = 'cloude-drawer-overlay';
    drawer.id = 'cloude-drawer-overlay';
    drawer.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <div class="drawer-panel">
        <div class="drawer-header">
          <div class="drawer-logo">
            <span class="logo-text">CLOUDÉ</span>
            <span class="logo-sub">PERFUMES</span>
          </div>
          <button class="drawer-close-btn" id="drawer-close-btn" aria-label="Close Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>
        <nav class="drawer-nav">
          <a href="index.html" class="drawer-nav-item ${isHome ? 'active-link' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
              <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            </svg>
            Home
          </a>
          <a href="shop.html" class="drawer-nav-item ${isShop ? 'active-link' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
              <path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Shop
          </a>
          <a href="index.html#categories" class="drawer-nav-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/>
              <path d="M8.5 2h7"/><path d="M14 15.5a2.5 2.5 0 0 1-5 0"/>
            </svg>
            Collections
          </a>
          <a href="shop.html" class="drawer-nav-item" id="drawer-categories-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/>
              <rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>
            </svg>
            Categories
            <svg class="chevron-icon" id="cat-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto; width:16px; height:16px; transition: transform 0.3s ease; display: none;">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </a>
          <div class="drawer-categories-submenu" id="drawer-categories-submenu" style="display: none; padding: 0.5rem 1rem;"></div>
          <div class="drawer-divider"></div>
          <a href="favorites.html" class="drawer-nav-item ${path.includes('favorites') ? 'active-link' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
            Wishlist
          </a>
          <a href="cart.html" class="drawer-nav-item ${isCart ? 'active-link' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
            </svg>
            Orders
          </a>
          <a href="account.html" class="drawer-nav-item ${isAccount ? 'active-link' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            Account
          </a>
          <a href="index.html#footer" class="drawer-nav-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"/>
              <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/>
            </svg>
            Contact
          </a>
        </nav>
        <div class="drawer-footer">
          <div class="drawer-social">
            <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            <a href="#" aria-label="Twitter"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
            <a href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
          </div>
          <p class="drawer-footer-text">© 2026 Cloudé Perfumes</p>
        </div>
      </div>
    `;

    /* Inject into DOM */
    document.body.prepend(header);
    document.body.appendChild(dock);
    document.body.appendChild(drawer);
  }

  /* ── Initialize after DOM is ready ── */
  function initMobileNav() {
    injectMobileNav();

    const mHeader = document.getElementById('cloude-mobile-header');
    const dock = document.getElementById('cloude-bottom-dock');
    const drawerOverlay = document.getElementById('cloude-drawer-overlay');
    const hamburgerBtn = document.getElementById('m-hamburger-btn');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const searchBtn = document.getElementById('dock-search-btn');

    /* ── Header scroll glass effect ── */
    let lastScrollY = 0;
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          /* Header glass */
          if (mHeader) {
            mHeader.classList.toggle('scrolled', scrollY > 40);
          }

          /* Dock auto-hide on scroll down, show on scroll up */
          if (dock) {
            if (scrollY > lastScrollY && scrollY > 200) {
              dock.classList.add('dock-hidden');
            } else {
              dock.classList.remove('dock-hidden');
            }
          }

          lastScrollY = scrollY;
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    /* ── Drawer open/close ── */
    function openDrawer() {
      drawerOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawerOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    /* Close on Escape */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerOverlay.classList.contains('open')) {
        closeDrawer();
      }
    });

    /* ── Categories Submenu Logic ── */
    const path = window.location.pathname;
    const isShop = path.includes('shop');
    const catBtn = document.getElementById('drawer-categories-btn');
    const catSub = document.getElementById('drawer-categories-submenu');
    const catChevron = document.getElementById('cat-chevron');

    if (catBtn && catSub) {
      if (isShop) {
        if (catChevron) catChevron.style.display = 'block';
        
        setTimeout(() => {
          const shopControls = document.querySelector('.shop-controls-container');
          if (shopControls) {
            shopControls.style.width = '100%';
            shopControls.style.boxSizing = 'border-box';
            shopControls.style.margin = '0';
            shopControls.style.boxShadow = 'none';
            shopControls.style.padding = '1.5rem 1rem';
            shopControls.style.background = 'rgba(255, 255, 255, 0.4)';
            catSub.appendChild(shopControls);
          }
        }, 10);

        catBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const isExpanded = catSub.style.display === 'block';
          catSub.style.display = isExpanded ? 'none' : 'block';
          if (catChevron) {
            catChevron.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
          }
        });
      }
    }

    /* ── Dock tab active state ── */
    const dockTabs = document.querySelectorAll('.dock-tab');
    dockTabs.forEach(tab => {
      tab.addEventListener('click', function () {
        /* Don't change active on navigation tabs — they navigate away */
        /* Just add tap feedback */
        this.style.transform = 'scale(0.88)';
        setTimeout(() => {
          this.style.transform = '';
        }, 150);
      });
    });

    /* ── Search integration ── */
    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        if (typeof window.openSearch === 'function') {
          window.openSearch();
        }
      });
    }

    /* ── Cart badge sync ── */
    function updateMobileCartBadge() {
      const cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];
      const headerBadge = document.getElementById('m-header-cart-badge');
      if (headerBadge) {
        headerBadge.textContent = cart.length;
        headerBadge.style.display = cart.length > 0 ? 'flex' : 'none';
      }
    }

    updateMobileCartBadge();
    /* Re-check periodically for cart changes */
    setInterval(updateMobileCartBadge, 2000);

    /* Listen for storage changes (from other tabs) */
    window.addEventListener('storage', updateMobileCartBadge);

    /* ── Move Concierge Orb into Dock ── */
    const checkOrb = setInterval(() => {
      const aiOrb = document.getElementById('concierge-orb');
      const placeholder = document.getElementById('dock-ai-placeholder');
      if (aiOrb && placeholder) {
        clearInterval(checkOrb);
        aiOrb.style.position = 'absolute';
        aiOrb.style.bottom = 'auto';
        aiOrb.style.top = '-14px';
        aiOrb.style.right = 'auto';
        aiOrb.style.left = '50%';
        aiOrb.style.transform = 'translateX(-50%)';
        aiOrb.style.margin = '0';
        placeholder.insertBefore(aiOrb, placeholder.firstChild);
        
        const orbLabel = aiOrb.querySelector('.orb-label');
        if(orbLabel) orbLabel.style.display = 'none';
      }
    }, 200);
  }

  /* ── Boot ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
  } else {
    initMobileNav();
  }

})();
