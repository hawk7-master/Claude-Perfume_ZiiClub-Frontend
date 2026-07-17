/* ===== Cloudé Perfumes — Shop JS ===== */
(function(){
  /* --- Shop Products Data (10 per category = 40 total) --- */
  const CATALOG_VERSION = 2;
  const defaultProducts = [
    // ===== FOR HER (10) =====
    { id: 1,  name: "L'Air Rosé",       type: "Eau de Parfum",     size: "50ml",  price: 145, notes: "Rose · Peony · White Musk",       image: "assets/card-1-bottle.png",         gender: "her", family: "floral",   isNew: true,  isBestseller: false, stars: 5 },
    { id: 2,  name: "Velvet Oud",        type: "Eau de Parfum",     size: "50ml",  price: 185, notes: "Velvet Rose · Oud · Vanilla",     image: "assets/card-4-bottle.png",         gender: "her", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
    { id: 3,  name: "Petal Whisper",     type: "Eau de Parfum",     size: "75ml",  price: 165, notes: "Jasmine · Lily · Sandalwood",     image: "assets/perfume-rose.png",          gender: "her", family: "floral",   isNew: false, isBestseller: false, stars: 5 },
    { id: 4,  name: "Silk Reverie",      type: "Eau de Parfum",     size: "50ml",  price: 155, notes: "Vanilla · Caramel · Orchid",      image: "assets/perfume-velvet.png",        gender: "her", family: "sweet",    isNew: false, isBestseller: false, stars: 5 },
    { id: 5,  name: "Blossom Aura",      type: "Eau de Toilette",   size: "75ml",  price: 130, notes: "Cherry Blossom · Peach · Musk",   image: "assets/perfume-her-1.png",         gender: "her", family: "floral",   isNew: true,  isBestseller: false, stars: 4 },
    { id: 6,  name: "Rouge Désir",       type: "Extrait de Parfum", size: "30ml",  price: 245, notes: "Red Rose · Saffron · Amber",      image: "assets/perfume-her-2.png",         gender: "her", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
    { id: 7,  name: "Lune de Miel",      type: "Eau de Parfum",     size: "50ml",  price: 175, notes: "Honey · Neroli · Tonka Bean",     image: "assets/perfume-her-3.png",         gender: "her", family: "sweet",    isNew: false, isBestseller: false, stars: 5 },
    { id: 8,  name: "Jardin Secret",     type: "Eau de Toilette",   size: "100ml", price: 120, notes: "Gardenia · Green Tea · Moss",     image: "assets/perfume-floral.png",        gender: "her", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
    { id: 9,  name: "Éclat Doré",        type: "Eau de Parfum",     size: "75ml",  price: 195, notes: "Iris · Gold Amber · Sandalwood",  image: "new%20assets/p%20bottle%201.png",  gender: "her", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
    { id: 10, name: "Nuage Rose",        type: "Eau de Parfum",     size: "50ml",  price: 160, notes: "Pink Pepper · Magnolia · Cedar",  image: "new%20assets/p%20bottle%204.png",  gender: "her", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },

    // ===== FOR HIM (10) =====
    { id: 11, name: "Onyx Nuage",        type: "Extrait de Parfum", size: "75ml",  price: 210, notes: "Oud · Amber · Saffron",           image: "assets/card-2-bottle.png",         gender: "him", family: "oud",      isNew: false, isBestseller: true,  stars: 5 },
    { id: 12, name: "Midnight Ember",    type: "Eau de Parfum",     size: "100ml", price: 195, notes: "Leather · Tobacco · Cedarwood",   image: "assets/perfume-noir.png",          gender: "him", family: "oud",      isNew: false, isBestseller: false, stars: 4 },
    { id: 13, name: "Noir Absolut",      type: "Extrait de Parfum", size: "50ml",  price: 260, notes: "Black Oud · Vetiver · Smoke",     image: "assets/perfume-him-1.png",         gender: "him", family: "oud",      isNew: true,  isBestseller: false, stars: 5 },
    { id: 14, name: "Titan Musk",        type: "Eau de Parfum",     size: "100ml", price: 180, notes: "White Musk · Bergamot · Suede",   image: "assets/perfume-him-2.png",         gender: "him", family: "fresh",    isNew: false, isBestseller: true,  stars: 5 },
    { id: 15, name: "Storm Breaker",     type: "Eau de Toilette",   size: "75ml",  price: 135, notes: "Ozone · Sea Salt · Driftwood",    image: "assets/perfume-him-3.png",         gender: "him", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
    { id: 16, name: "Royal Agar",        type: "Extrait de Parfum", size: "30ml",  price: 290, notes: "Agarwood · Rose · Incense",       image: "assets/perfume-oud.png",           gender: "him", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
    { id: 17, name: "Cuir Sauvage",      type: "Eau de Parfum",     size: "75ml",  price: 205, notes: "Leather · Pepper · Patchouli",    image: "new%20assets/p%20bottle%202.png",  gender: "him", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
    { id: 18, name: "Bois Impérial",     type: "Eau de Parfum",     size: "50ml",  price: 175, notes: "Sandalwood · Cardamom · Moss",    image: "new%20assets/p%20bottle%203.png",  gender: "him", family: "oud",      isNew: false, isBestseller: false, stars: 4 },
    { id: 19, name: "Éclipse Noire",     type: "Eau de Toilette",   size: "100ml", price: 145, notes: "Grapefruit · Lavender · Cedar",   image: "new%20assets/p%20bottle%205.png",  gender: "him", family: "fresh",    isNew: false, isBestseller: false, stars: 5 },
    { id: 20, name: "Fumée d'Or",        type: "Extrait de Parfum", size: "30ml",  price: 320, notes: "Gold Amber · Myrrh · Tobacco",    image: "new%20assets/p%20bottle%206.png",  gender: "him", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },

    // ===== UNISEX (10) =====
    { id: 21, name: "Azur Haze",         type: "Eau de Toilette",   size: "100ml", price: 115, notes: "Bergamot · Sea Salt · Cedar",     image: "assets/card-3-bottle.png",         gender: "unisex", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
    { id: 22, name: "Cloud Nine",        type: "Eau de Toilette",   size: "50ml",  price: 125, notes: "White Tea · Cotton · Iris",        image: "assets/perfume-aqua.png",          gender: "unisex", family: "fresh",    isNew: true,  isBestseller: false, stars: 5 },
    { id: 23, name: "Golden Attar",      type: "Extrait de Parfum", size: "30ml",  price: 275, notes: "Royal Oud · Amber · Saffron",     image: "assets/perfume-oud.png",           gender: "unisex", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
    { id: 24, name: "Aether Blanc",      type: "Eau de Parfum",     size: "75ml",  price: 190, notes: "White Musk · Iris · Cedarwood",   image: "assets/perfume-unisex-1.png",      gender: "unisex", family: "fresh",    isNew: true,  isBestseller: false, stars: 5 },
    { id: 25, name: "Solstice",          type: "Eau de Parfum",     size: "50ml",  price: 170, notes: "Neroli · Jasmine · Amber",        image: "assets/card-1-bottle.png",         gender: "unisex", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
    { id: 26, name: "Terra Firma",       type: "Eau de Toilette",   size: "100ml", price: 140, notes: "Vetiver · Fig Leaf · Earth",       image: "assets/card-3-bottle.png",         gender: "unisex", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
    { id: 27, name: "Zen Garden",        type: "Eau de Parfum",     size: "75ml",  price: 185, notes: "Matcha · Bamboo · Hinoki",         image: "assets/perfume-aqua.png",          gender: "unisex", family: "fresh",    isNew: false, isBestseller: false, stars: 5 },
    { id: 28, name: "Ambre Céleste",     type: "Extrait de Parfum", size: "30ml",  price: 255, notes: "Amber · Labdanum · Vanilla",       image: "assets/perfume-velvet.png",        gender: "unisex", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
    { id: 29, name: "Brume Sacrée",      type: "Eau de Parfum",     size: "50ml",  price: 165, notes: "Frankincense · Rose · Musk",       image: "new%20assets/p%20bottle%201.png",  gender: "unisex", family: "oriental", isNew: false, isBestseller: false, stars: 4 },
    { id: 30, name: "Prisme",            type: "Eau de Parfum",     size: "75ml",  price: 200, notes: "Violet · Saffron · Sandalwood",    image: "new%20assets/p%20bottle%204.png",  gender: "unisex", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },

    // ===== GIFTS (10) =====
    { id: 31, name: "Signature Discovery Set",  type: "Gift Set", size: "4 x 15ml", price: 120, notes: "Curated collection of our bestsellers",  image: "assets/category-gifts.png",    gender: "gifts", family: "floral",   isNew: true,  isBestseller: true,  stars: 5 },
    { id: 32, name: "Floral Escape Trio",       type: "Gift Set", size: "3 x 30ml", price: 195, notes: "Rose · Jasmine · Peony trio",            image: "assets/perfume-gift-1.png",    gender: "gifts", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
    { id: 33, name: "Oud Connoisseur Set",      type: "Gift Set", size: "3 x 30ml", price: 280, notes: "Premium oud collection",                 image: "assets/perfume-gift-2.png",    gender: "gifts", family: "oud",      isNew: true,  isBestseller: false, stars: 5 },
    { id: 34, name: "Date Night Duo",           type: "Gift Set", size: "2 x 50ml", price: 250, notes: "His & Hers matching scents",             image: "assets/3-bottle-image.png",    gender: "gifts", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
    { id: 35, name: "Fresh Essentials Kit",     type: "Gift Set", size: "4 x 15ml", price: 110, notes: "Citrus · Aqua · Green Tea · Mint",       image: "assets/perfume-aqua.png",      gender: "gifts", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
    { id: 36, name: "Luxury Travel Collection", type: "Gift Set", size: "5 x 10ml", price: 165, notes: "Five bestsellers in travel size",        image: "assets/perfume-collection.png",gender: "gifts", family: "floral",   isNew: true,  isBestseller: false, stars: 5 },
    { id: 37, name: "Oriental Nights Set",      type: "Gift Set", size: "3 x 30ml", price: 240, notes: "Amber · Oud · Incense trio",             image: "assets/perfume-oud.png",       gender: "gifts", family: "oriental", isNew: false, isBestseller: false, stars: 5 },
    { id: 38, name: "Bridal Bliss Collection",  type: "Gift Set", size: "4 x 15ml", price: 185, notes: "Jasmine · Rose · Tuberose · Lily",       image: "assets/perfume-floral.png",    gender: "gifts", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
    { id: 39, name: "Sweet Indulgence Box",     type: "Gift Set", size: "3 x 30ml", price: 175, notes: "Vanilla · Caramel · Tonka Bean",         image: "assets/perfume-velvet.png",    gender: "gifts", family: "sweet",    isNew: true,  isBestseller: false, stars: 4 },
    { id: 40, name: "Ultimate Cloudé Vault",    type: "Gift Set", size: "8 x 10ml", price: 350, notes: "Complete house collection in luxury box", image: "assets/brand-story.png",       gender: "gifts", family: "oriental", isNew: true,  isBestseller: true,  stars: 5 }
  ];

  /* Always read fresh from localStorage with version check */
  function getProducts() {
    const storedVersion = localStorage.getItem('cloud_catalog_version');
    if (!localStorage.getItem('cloud_products') || storedVersion != CATALOG_VERSION) {
        localStorage.setItem('cloud_products', JSON.stringify(defaultProducts));
        localStorage.setItem('cloud_catalog_version', CATALOG_VERSION);
    }
    return JSON.parse(localStorage.getItem('cloud_products')) || [];
  }
  window.getProducts = getProducts;

  /* --- Render Products --- */
  const scrollHer = document.getElementById('scroll-her');
  const scrollHim = document.getElementById('scroll-him');
  const scrollUnisex = document.getElementById('scroll-unisex');
  const scrollGifts = document.getElementById('scroll-gifts');
  /* --- FAVORITES LOGIC --- */
  let favorites = JSON.parse(localStorage.getItem('cloud_favorites')) || [];

  window.toggleFavorite = function(id, btnElement) {
      const index = favorites.indexOf(id);
      if (index === -1) {
          favorites.push(id);
          btnElement.classList.add('filled');
          showToast("Saved to Favorites", "This item has been added to your favorites list.");
      } else {
          favorites.splice(index, 1);
          btnElement.classList.remove('filled');
          showToast("Removed from Favorites", "This item was removed from your favorites.");
      }
      localStorage.setItem('cloud_favorites', JSON.stringify(favorites));
  };

  const rowHer = document.getElementById('row-her');
  const rowHim = document.getElementById('row-him');
  const rowUnisex = document.getElementById('row-unisex');
  const rowGifts = document.getElementById('row-gifts');

  const noResults = document.getElementById('no-results');

  function createCardHTML(p) {
      let badges = '';
      if(p.isNew) badges += `<span class="luxury-badge new">New</span>`;
      if(p.isBestseller) badges += `<span class="luxury-badge bestseller">Bestseller</span>`;
      
      let starsHtml = '★'.repeat(p.stars) + '☆'.repeat(5-p.stars);

      let isFav = favorites.includes(p.id) ? 'filled' : '';
      return `
        <div class="premium-card" data-id="${p.id}">
            <div class="premium-card-inner">
                <div class="card-badges">${badges}</div>
                <button class="wishlist-icon ${isFav}" onclick="toggleFavorite(${p.id}, this)" aria-label="Add to wishlist"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
                <div class="card-image-wrap" onclick="window.location.href='product.html?id=${p.id}'" style="cursor:pointer">
                    <div class="card-glow"></div>
                    <img src="${p.image}" alt="${p.name}">
                </div>
                <div class="card-info">
                    <div class="card-stars">${starsHtml}</div>
                    <h3>${p.name}</h3>
                    <p class="card-notes">${p.notes}</p>
                    <p class="card-type">${p.type} · ${p.size}</p>
                    <div class="card-bottom">
                        <span class="card-price">$${p.price}</span>
                        <button class="add-btn" onclick="addToCart(${p.id})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg></button>
                    </div>
                    <button class="mobile-buy-now" onclick="window.location.href='product.html?id=${p.id}'">View Details</button>
                </div>
                
                <div class="card-quick-actions">
                    <button class="glass-btn primary" onclick="addToCart(${p.id})">Add to Cart</button>
                    <button class="glass-btn secondary" onclick="window.location.href='product.html?id=${p.id}'">View Details</button>
                </div>
            </div>
        </div>
      `;
  }
  window.createCardHTML = createCardHTML;

  /* --- CART LOGIC --- */
  let cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];
  updateCartBadge();

  window.addToCart = function(id) {
    const products = getProducts();
    const product = products.find(p => p.id === id);
    if (!product) return;

    cart.push({ ...product, cartId: Date.now() });
    localStorage.setItem('cloud_cart', JSON.stringify(cart));
    updateCartBadge();
    showToast("Added to Cart", `${product.name} has been added to your boutique collection.`);
  };

  window.buyNow = function(id) {
    const products = getProducts();
    const product = products.find(p => p.id === id);
    if (!product) return;
    // Store the single "buy now" product and redirect
    sessionStorage.setItem('cloude_buynow', JSON.stringify(product));
    window.location.href = 'checkout.html';
  };

  // Called by the modal's "Buy Now" button (no argument — uses currently open product)
  window.buyNowModal = function() {
    const img   = document.getElementById('modal-img')?.src || '';
    const name  = document.getElementById('modal-title')?.textContent || '';
    const price = parseFloat(document.getElementById('modal-price')?.textContent?.replace('$','')) || 0;
    const notes = document.getElementById('modal-notes')?.textContent || '';
    const type  = document.getElementById('modal-type')?.textContent || '';
    const size  = document.getElementById('modal-size')?.textContent || '';
    if (!name) return;
    sessionStorage.setItem('cloude_buynow', JSON.stringify({ name, price, notes, type, size, image: img }));
    window.location.href = 'checkout.html';
  };

  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
        b.textContent = cart.length;
        b.style.display = cart.length > 0 ? 'flex' : 'none';
    });
  }

  /* --- QUICK VIEW LOGIC --- */
  const modal = document.getElementById('product-modal');
  
  window.openQuickView = function(id) {
    const products = getProducts();
    const p = products.find(item => item.id === id);
    if (!p) return;

    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-price').textContent = `$${p.price}`;
    document.getElementById('modal-notes').textContent = p.notes;
    document.getElementById('modal-type').textContent = p.type;
    document.getElementById('modal-size').textContent = p.size;
    document.getElementById('modal-family').textContent = p.family.charAt(0).toUpperCase() + p.family.slice(1);
    document.getElementById('modal-stars').innerHTML = '★'.repeat(p.stars) + '☆'.repeat(5-p.stars);
    
    const badge = document.getElementById('modal-badge');
    if(p.isNew) {
        badge.textContent = 'New Arrival';
        badge.style.display = 'block';
    } else if(p.isBestseller) {
        badge.textContent = 'Bestseller';
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }

    // Populate thumbnails
    const thumbnailsContainer = document.getElementById('modal-thumbnails');
    if (thumbnailsContainer) {
        const thumb2 = 'assets/brand-story.png';
        const thumb3 = 'assets/category-gifts.png';
        thumbnailsContainer.innerHTML = `
            <img src="${p.image}" class="m-thumb active" onclick="changeModalImage(this.src, this)">
            <img src="${thumb2}" class="m-thumb" onclick="changeModalImage(this.src, this)">
            <img src="${thumb3}" class="m-thumb" onclick="changeModalImage(this.src, this)">
        `;
    }

    document.getElementById('modal-add-btn').onclick = () => {
        addToCart(p.id);
        closeQuickView();
    };

    // Populate Suggestions
    const suggestionsContainer = document.getElementById('modal-suggestions-container');
    const suggestionsGrid = document.getElementById('modal-suggestions');
    if (suggestionsContainer && suggestionsGrid) {
        const similar = products.filter(item => item.id !== id && (item.family === p.family || item.gender === p.gender)).slice(0, 2);
        if (similar.length > 0) {
            suggestionsGrid.innerHTML = similar.map(s => `
                <div class="m-suggestion-card" onclick="openQuickView(${s.id})" style="min-width: 120px; cursor: pointer; text-align: center;">
                    <div style="background:#f5f0fa; border-radius:12px; padding:1rem; margin-bottom:0.8rem;">
                        <img src="${s.image}" alt="${s.name}" style="width:100%; height:80px; object-fit:contain; drop-shadow(0 5px 10px rgba(0,0,0,0.1));">
                    </div>
                    <h5 style="font-family:var(--serif); font-size:1rem; font-weight:500; margin-bottom:0.2rem;">${s.name}</h5>
                    <p style="font-size:0.8rem; color:var(--text-light);">$${s.price}</p>
                </div>
            `).join('');
            suggestionsContainer.style.display = 'block';
        } else {
            suggestionsContainer.style.display = 'none';
        }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeQuickView = function() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  window.changeModalImage = function(src, element) {
      const mainImg = document.getElementById('modal-img');
      if (!mainImg) return;
      mainImg.style.opacity = '0';
      setTimeout(() => {
          mainImg.src = src;
          mainImg.style.opacity = '1';
      }, 150);

      const thumbs = document.querySelectorAll('.m-thumb');
      thumbs.forEach(t => t.classList.remove('active'));
      if (element) {
          element.classList.add('active');
      }
  };

  /* --- TOAST LOGIC --- */
  function showToast(title, message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <div class="toast-content">
            <h5>${title}</h5>
            <p>${message}</p>
        </div>
    `;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('active'), 100);
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
  }
  
  function renderProducts(items) {
    if (scrollHer) scrollHer.innerHTML = '';
    if (scrollHim) scrollHim.innerHTML = '';
    if (scrollUnisex) scrollUnisex.innerHTML = '';
    if (scrollGifts) scrollGifts.innerHTML = '';

    if(items.length === 0) {
        if(rowHer) rowHer.style.display = 'none';
        if(rowHim) rowHim.style.display = 'none';
        if(rowUnisex) rowUnisex.style.display = 'none';
        if(rowGifts) rowGifts.style.display = 'none';
        if(noResults) noResults.style.display = 'block';
        return;
    }
    if(noResults) noResults.style.display = 'none';

    let hasHer = false, hasHim = false, hasUnisex = false, hasGifts = false;

    items.forEach(p => {
        const cardHTML = createCardHTML(p);
        if (p.gender === 'her' && scrollHer) {
            scrollHer.innerHTML += cardHTML;
            hasHer = true;
        } else if (p.gender === 'him' && scrollHim) {
            scrollHim.innerHTML += cardHTML;
            hasHim = true;
        } else if (p.gender === 'unisex' && scrollUnisex) {
            scrollUnisex.innerHTML += cardHTML;
            hasUnisex = true;
        } else if (p.gender === 'gifts' && scrollGifts) {
            scrollGifts.innerHTML += cardHTML;
            hasGifts = true;
        }
    });

    if(rowHer) rowHer.style.display = hasHer ? 'block' : 'none';
    if(rowHim) rowHim.style.display = hasHim ? 'block' : 'none';
    if(rowUnisex) rowUnisex.style.display = hasUnisex ? 'block' : 'none';
    if(rowGifts) rowGifts.style.display = hasGifts ? 'block' : 'none';

    // Animate in
    gsap.to('.premium-card', {
        opacity: 1, y: 0, 
        duration: 0.8, stagger: 0.1, 
        ease: 'power3.out',
        clearProps: "transform"
    });
  }

  renderProducts(getProducts());

  /* --- Filtering Logic --- */
  const urlParams = new URLSearchParams(window.location.search);
  let currentGender = urlParams.get('gender') || 'all';
  let currentScent = urlParams.get('scent') || 'all';
  let currentSearch = urlParams.get('search') || '';
  let currentSort = urlParams.get('sort') || 'featured';

  // Initialize UI if params are present
  document.addEventListener("DOMContentLoaded", () => {
      if (currentGender !== 'all') {
          document.querySelectorAll('#filter-gender .filter-pill').forEach(b => b.classList.remove('active'));
          const btn = document.querySelector(`#filter-gender .filter-pill[data-filter="${currentGender}"]`);
          if (btn) btn.classList.add('active');
      }
      if (currentSearch !== '') {
          const searchInput = document.getElementById('shop-search');
          if (searchInput) searchInput.value = currentSearch;
      }
      // Apply initial filter
      if (currentGender !== 'all' || currentSearch !== '') {
          applyFilters();
      }
  });

  function applyFilters() {
      let filtered = getProducts().filter(p => {
          const matchGender = currentGender === 'all' || p.gender === currentGender;
          const matchScent = currentScent === 'all' || p.family === currentScent;
          const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase()) || p.notes.toLowerCase().includes(currentSearch.toLowerCase());
          return matchGender && matchScent && matchSearch;
      });

      if(currentSort === 'price-low') filtered.sort((a,b)=>a.price - b.price);
      else if(currentSort === 'price-high') filtered.sort((a,b)=>b.price - a.price);
      else if(currentSort === 'new') filtered.sort((a,b)=>b.isNew - a.isNew);
      else if(currentSort === 'bestseller') filtered.sort((a,b)=>b.isBestseller - a.isBestseller);

      // Hide current cards, then render new ones
      gsap.to('.premium-card', {
          opacity: 0, y: 20, duration: 0.3, 
          onComplete: () => renderProducts(filtered)
      });
  }

  document.querySelectorAll('#filter-gender .filter-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
          document.querySelectorAll('#filter-gender .filter-pill').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');
          currentGender = e.target.getAttribute('data-filter');
          applyFilters();
      });
  });

  document.querySelectorAll('#filter-scent .filter-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
          document.querySelectorAll('#filter-scent .filter-pill').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');
          currentScent = e.target.getAttribute('data-filter');
          applyFilters();
      });
  });

  document.getElementById('shop-search').addEventListener('input', (e) => {
      currentSearch = e.target.value;
      applyFilters();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
      currentSort = e.target.value;
      applyFilters();
  });

  document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      currentGender = 'all'; currentScent = 'all'; currentSearch = ''; currentSort = 'featured';
      document.querySelectorAll('.filter-pill').forEach(b=>b.classList.remove('active'));
      document.querySelector('#filter-gender .filter-pill[data-filter="all"]').classList.add('active');
      document.querySelector('#filter-scent .filter-pill[data-filter="all"]').classList.add('active');
      document.getElementById('shop-search').value = '';
      document.getElementById('sort-select').value = 'featured';
      applyFilters();
  });


  /* --- Animations --- */
  window.addEventListener('load', () => {
    setTimeout(()=>{
        // Hide the loader — curtain takes over
        document.getElementById('loader').classList.add('hide');
        
        gsap.registerPlugin(ScrollTrigger);

        // Hover Floating Accents with Mouse
        document.addEventListener('mousemove', e => {
            const cx = window.innerWidth/2, cy = window.innerHeight/2;
            const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
            gsap.to('.accent-1', {x: dx*30, y: dy*30, duration: 1});
            gsap.to('.accent-2', {x: dx*-40, y: dy*-40, duration: 1});
            gsap.to('.accent-3', {x: dx*20, y: dy*-20, duration: 1});
            gsap.to('.accent-4', {x: dx*-25, y: dy*25, duration: 1});
        });

        // Reveals
        gsap.utils.toArray('[data-reveal]').forEach(el => {
            gsap.fromTo(el, 
                {opacity: 0, y: 40},
                {opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: {
                    trigger: el, start: 'top 85%', once: true
                }}
            );
        });

        // Parallax Cinematic Bottle
        gsap.to('.cinema-bottle', {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
                trigger: '.cinematic-showcase',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        // Scent Experience Interaction
        const scentBtns = document.querySelectorAll('.scent-btn');
        const scentVisuals = document.querySelectorAll('.scent-visual');
        scentBtns.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                scentBtns.forEach(b => b.classList.remove('active'));
                scentVisuals.forEach(v => v.classList.remove('active'));
                btn.classList.add('active');
                const targetId = 'vis-' + btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });
        
    }, 1000);
  });

  /* --- Hero Entrance — triggered after curtain reveal --- */
  window.addEventListener('curtainRevealed', () => {
    // Hero content elements removed
  });

  /* --- Navbar scroll --- handled by shop-hero-anim.js (hero-based) */

  /* Particles (Reused) */
  const pc = document.getElementById('particles');
  for(let i=0; i<15; i++){
    const p = document.createElement('div'); p.className = 'particle';
    const s = Math.random()*3 + 1.5;
    p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;`;
    if(pc) pc.appendChild(p);
  }

  /* --- Drag and Wheel to scroll for side-scrolling containers --- */
  function enableDragScroll(selector) {
    const sliders = document.querySelectorAll(selector);
    sliders.forEach(slider => {
      let isDown = false;
      let startX;
      let scrollLeft;

      slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.style.cursor = 'grabbing';
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
      });
      slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.style.cursor = 'grab';
      });
      slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.style.cursor = 'grab';
      });
      slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // scroll speed
        slider.scrollLeft = scrollLeft - walk;
      });
      slider.style.cursor = 'grab';

      // Mouse wheel horizontal scrolling
      slider.addEventListener('wheel', (e) => {
        // If scrolling horizontally (trackpad), let native behavior happen
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        
        const isScrollingDown = e.deltaY > 0;
        const isScrollingUp = e.deltaY < 0;
        const atLeft = slider.scrollLeft <= 0;
        const atRight = Math.ceil(slider.scrollLeft + slider.clientWidth) >= slider.scrollWidth;

        // Prevent vertical page scroll if the slider hasn't reached its boundaries
        if ((isScrollingDown && !atRight) || (isScrollingUp && !atLeft)) {
            e.preventDefault();
            slider.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    });
  }

  window.addEventListener('load', () => {
    enableDragScroll('.side-scroll-container');
    enableDragScroll('.cat-carousel-track');
    enableDragScroll('.products-grid'); // in case it's used

    // Row scroll buttons for desktop
    document.querySelectorAll('.row-scroll-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const container = document.getElementById(targetId);
        if (container) {
          // Scroll amount can be adjusted. 320 is roughly one card + gap.
          const scrollAmount = btn.classList.contains('left') ? -320 : 320;
          gsap.to(container, {
            scrollLeft: container.scrollLeft + scrollAmount,
            duration: 0.5,
            ease: 'power2.out'
          });
        }
      });
    });

    // Mobile Auto-scroll
    function setupMobileAutoScroll() {
      const scrollContainers = document.querySelectorAll('.side-scroll-container, .cat-carousel-track');
      
      scrollContainers.forEach(container => {
        let scrollInterval;
        let isTouching = false;

        const startAutoScroll = () => {
          if (window.innerWidth > 768) return;
          clearInterval(scrollInterval);
          scrollInterval = setInterval(() => {
            if (isTouching || window.innerWidth > 768) return;
            
            const maxScroll = container.scrollWidth - container.clientWidth;
            if (container.scrollLeft >= maxScroll - 10) {
              container.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
              container.scrollBy({ left: 230, behavior: 'smooth' });
            }
          }, 3000);
        };

        container.addEventListener('touchstart', () => isTouching = true, {passive: true});
        container.addEventListener('touchend', () => {
          isTouching = false;
          startAutoScroll();
        }, {passive: true});
        
        window.addEventListener('resize', () => {
          if (window.innerWidth > 768) {
            clearInterval(scrollInterval);
          } else {
            startAutoScroll();
          }
        });

        startAutoScroll();
      });
    }
    setupMobileAutoScroll();

  });

})();
