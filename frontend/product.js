/* ═══════════════════════════════════════════════════════════════════
   CLOUDÉ PERFUMES — Luxury Product Detail Page
   Immersive fragrance storytelling experience
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s || '');

  // ── Extended Fragrance Metadata ──────────────────────────────────
  // Rich storytelling data for each product ID
  const fragranceData = {
    1: {
      tagline: "A whisper of roses at dawn",
      story: `<p>L'Air Rosé was born in the quiet hours before sunrise, when dew-kissed petals release their most intimate fragrance. Our master perfumer spent three years in the rose fields of Grasse, capturing the exact moment when Damask roses exhale their first breath of the day.</p><p>This is not merely a floral perfume — it is the distillation of a feeling: the tender warmth of early morning light filtering through garden mist, the soft brush of silk against skin, the unspoken promise of a beautiful day ahead.</p>`,
      storyQuote: "Every petal tells a story. L'Air Rosé listens.",
      pyramid: { top: ["Damask Rose", "Pink Pepper", "Bergamot"], heart: ["Peony", "Magnolia", "Lily of the Valley"], base: ["White Musk", "Cashmere Wood", "Ambrette"] },
      mood: ["Romantic", "Elegant", "Dreamy", "Feminine"],
      allMoods: ["Romantic", "Elegant", "Dreamy", "Feminine", "Bold", "Mysterious", "Fresh", "Royal"],
      performance: { longevity: 8, sillage: 7, projection: 6 },
      seasons: ["Spring", "Summer"],
      allSeasons: ["Spring", "Summer", "Autumn", "Winter"],
      dayNight: "Day",
      occasions: [{ icon: "💕", text: "Date Night" }, { icon: "🌸", text: "Garden Party" }, { icon: "💒", text: "Wedding" }, { icon: "🌅", text: "Brunch" }, { icon: "✨", text: "Daily Elegance" }],
      personality: "Crafted for the romantic soul who finds poetry in petals and elegance in simplicity. She doesn't chase attention — she simply blooms, and the world takes notice.",
      reviews: [
        { name: "Aria M.", rating: 5, text: "This is the most beautiful rose fragrance I've ever worn. It's not your grandmother's rose — it's modern, airy, and utterly romantic. My husband can't stop complimenting me.", verified: true, date: "2024-11-15" },
        { name: "Priya S.", rating: 5, text: "Received this as a gift and I'm absolutely obsessed. The longevity is incredible — I can still smell it on my scarf the next day. Pure luxury in a bottle.", verified: true, date: "2024-10-22" },
        { name: "Elena K.", rating: 4, text: "Gorgeous scent that evolves beautifully throughout the day. The dry-down is warm and comforting. Only wish it projected a tiny bit more.", verified: true, date: "2024-09-18" }
      ],
      pairings: [5, 3]
    },
    2: {
      tagline: "The scent of velvet midnight",
      story: `<p>Velvet Oud is a journey through the ancient oud palaces of the Middle East, reimagined through a contemporary French lens. Our atelier selected the rarest Assam oud, aged for over a decade, and married it with the warm embrace of sandalwood and amber.</p><p>This fragrance doesn't whisper — it commands. Yet its power lies not in volume, but in depth. Like a velvet curtain drawn across a moonlit window, it reveals and conceals in equal measure, leaving an indelible impression on everyone who encounters it.</p>`,
      storyQuote: "True luxury speaks softly but is never forgotten.",
      pyramid: { top: ["Saffron", "Cardamom", "Bergamot"], heart: ["Assam Oud", "Bulgarian Rose", "Iris"], base: ["Sandalwood", "Amber", "Vanilla Absolute"] },
      mood: ["Royal", "Mysterious", "Bold", "Confident"],
      allMoods: ["Romantic", "Elegant", "Dreamy", "Feminine", "Bold", "Mysterious", "Fresh", "Royal", "Confident"],
      performance: { longevity: 9, sillage: 9, projection: 8 },
      seasons: ["Autumn", "Winter"],
      allSeasons: ["Spring", "Summer", "Autumn", "Winter"],
      dayNight: "Night",
      occasions: [{ icon: "🌙", text: "Evening Gala" }, { icon: "👔", text: "Black Tie" }, { icon: "🏛️", text: "Opera Night" }, { icon: "🥂", text: "Luxury Events" }, { icon: "💎", text: "Special Occasions" }],
      personality: "Designed for the man who understands that true power is quiet. He enters a room and the energy shifts — not because he demands attention, but because his presence is undeniable.",
      reviews: [
        { name: "Rahul V.", rating: 5, text: "Beast mode longevity. I sprayed this at 8 AM and was still getting compliments at dinner. The oud is smooth, not harsh at all. Masterpiece.", verified: true, date: "2024-12-01" },
        { name: "James T.", rating: 5, text: "Finally, an oud fragrance that doesn't smell medicinal. This is rich, warm, and incredibly sophisticated. Worth every penny.", verified: true, date: "2024-11-10" },
        { name: "Omar H.", rating: 4, text: "The opening is a bit strong but give it 15 minutes and it transforms into the most beautiful warm woody scent. A compliment magnet.", verified: true, date: "2024-10-05" }
      ],
      pairings: [4, 8]
    },
    3: {
      tagline: "Ocean breeze meets garden serenity",
      story: `<p>Azur Haze captures the ephemeral moment where the Mediterranean Sea meets a coastal garden in full bloom. We distilled the crisp energy of Calabrian bergamot, the mineral freshness of sea salt crystals, and the gentle sweetness of water lily into a fragrance that feels like a deep breath of pure freedom.</p><p>This is the scent of barefoot mornings on sun-warmed stone, of linen curtains dancing in a salt-tinged breeze, of that perfect hour when the world feels infinite and anything is possible.</p>`,
      storyQuote: "Freedom has a fragrance. This is it.",
      pyramid: { top: ["Bergamot", "Sea Salt", "Green Apple"], heart: ["Water Lily", "Jasmine Sambac", "White Tea"], base: ["Driftwood", "Ambergris", "Skin Musk"] },
      mood: ["Fresh", "Energetic", "Free-Spirited", "Uplifting"],
      allMoods: ["Romantic", "Elegant", "Dreamy", "Bold", "Fresh", "Energetic", "Free-Spirited", "Uplifting"],
      performance: { longevity: 6, sillage: 6, projection: 7 },
      seasons: ["Spring", "Summer"],
      allSeasons: ["Spring", "Summer", "Autumn", "Winter"],
      dayNight: "Day",
      occasions: [{ icon: "🏖️", text: "Beach Day" }, { icon: "☀️", text: "Summer Brunch" }, { icon: "🚗", text: "Road Trip" }, { icon: "🧘", text: "Yoga Retreat" }, { icon: "🌿", text: "Casual Everyday" }],
      personality: "For the free spirit who wakes up with the sunrise and finds joy in simplicity. They carry lightness wherever they go — effortlessly cool, naturally magnetic.",
      reviews: [
        { name: "Maya L.", rating: 5, text: "My absolute go-to summer scent. It's fresh without being basic — there's depth and character. I get asked what I'm wearing constantly.", verified: true, date: "2024-11-28" },
        { name: "Arjun P.", rating: 4, text: "Clean, sophisticated, perfect for the office or casual outings. Not as long-lasting as some heavier scents but the quality is undeniable.", verified: true, date: "2024-10-15" },
        { name: "Sofia R.", rating: 5, text: "This smells like happiness in a bottle. Light, breezy, but with enough complexity to keep it interesting. My partner loves it too!", verified: true, date: "2024-09-30" }
      ],
      pairings: [1, 7]
    }
  };

  // ── Default fallback for products without specific data ──────────
  function getDefaultFragranceData(product) {
    const familyMap = {
      floral: { tagline: "A garden of eternal elegance", mood: ["Romantic", "Elegant", "Feminine"], seasons: ["Spring", "Summer"], dayNight: "Day", pyramid: { top: ["Rose", "Bergamot"], heart: ["Jasmine", "Peony"], base: ["Musk", "Sandalwood"] } },
      oriental: { tagline: "Warmth woven into whispers", mood: ["Mysterious", "Sensual", "Bold"], seasons: ["Autumn", "Winter"], dayNight: "Night", pyramid: { top: ["Cinnamon", "Saffron"], heart: ["Amber", "Incense"], base: ["Vanilla", "Oud"] } },
      oud: { tagline: "Ancient luxury, modern soul", mood: ["Royal", "Bold", "Confident"], seasons: ["Autumn", "Winter"], dayNight: "Night", pyramid: { top: ["Saffron", "Cardamom"], heart: ["Oud", "Rose"], base: ["Sandalwood", "Amber"] } },
      fresh: { tagline: "The breath of pure freedom", mood: ["Fresh", "Energetic", "Uplifting"], seasons: ["Spring", "Summer"], dayNight: "Day", pyramid: { top: ["Bergamot", "Citrus"], heart: ["Green Tea", "Lily"], base: ["White Musk", "Cedar"] } },
      sweet: { tagline: "Indulgence distilled into dreams", mood: ["Playful", "Sweet", "Warm"], seasons: ["Autumn", "Winter"], dayNight: "Night", pyramid: { top: ["Caramel", "Bergamot"], heart: ["Vanilla", "Praline"], base: ["Tonka Bean", "Amber"] } },
      woody: { tagline: "Rooted in strength, crowned in grace", mood: ["Confident", "Grounded", "Elegant"], seasons: ["Autumn", "Winter"], dayNight: "Both", pyramid: { top: ["Pepper", "Bergamot"], heart: ["Cedar", "Vetiver"], base: ["Sandalwood", "Leather"] } }
    };
    const family = familyMap[product.family] || familyMap.floral;
    const notes = (product.notes || '').split('·').map(n => n.trim()).filter(Boolean);
    return {
      tagline: family.tagline,
      story: `<p>${esc(product.name)} is a signature creation from the Cloudé Atelier, capturing the essence of ${product.family || 'luxury'} perfumery at its finest. Each ingredient has been meticulously sourced and blended to create a fragrance that transcends the ordinary.</p><p>This is more than a perfume — it is an invitation to discover a world of sensory elegance, where every note tells a story and every spray reveals a new chapter.</p>`,
      storyQuote: `Where artistry meets essence, ${esc(product.name)} is born.`,
      pyramid: notes.length >= 3 ? { top: [notes[0]], heart: [notes[1]], base: [notes[2]] } : family.pyramid,
      mood: family.mood,
      allMoods: ["Romantic", "Elegant", "Dreamy", "Feminine", "Bold", "Mysterious", "Fresh", "Royal"],
      performance: { longevity: 7, sillage: 6, projection: 6 },
      seasons: family.seasons,
      allSeasons: ["Spring", "Summer", "Autumn", "Winter"],
      dayNight: family.dayNight,
      occasions: [{ icon: "✨", text: "Special Occasions" }, { icon: "🌙", text: "Evening Out" }, { icon: "💼", text: "Office" }, { icon: "🌸", text: "Casual" }, { icon: "🎁", text: "Gift" }],
      personality: `This fragrance is designed for those who appreciate the finer things — who understand that true luxury lies not in excess, but in the art of subtle, unforgettable presence.`,
      reviews: [
        { name: "Cloudé Lover", rating: 5, text: "A stunning fragrance that perfectly captures the Cloudé essence. Premium quality and beautiful presentation.", verified: true, date: "2024-11-01" },
        { name: "Fragrance Fan", rating: 4, text: "Really impressed with the quality for the price. The scent evolves beautifully throughout the day.", verified: true, date: "2024-10-20" }
      ],
      pairings: []
    };
  }

  // ── Get Product from URL ────────────────────────────────────────
  function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id')) || 1;
  }

  function getProduct(id) {
    // Try localStorage first (current data source)
    const stored = localStorage.getItem('cloud_products');
    if (stored) {
      const products = JSON.parse(stored);
      const found = products.find(p => p.id === id);
      if (found) return found;
    }
    return null;
  }

  function getAllProducts() {
    const stored = localStorage.getItem('cloud_products');
    return stored ? JSON.parse(stored) : [];
  }

  // ── Render Hero ─────────────────────────────────────────────────
  function renderHero(product, fData) {
    document.getElementById('pd-name').textContent = product.name;
    document.getElementById('pd-tagline').textContent = fData.tagline;
    document.getElementById('pd-price').textContent = `$${product.price.toFixed(2)}`;

    const img = document.getElementById('pd-bottle-img');
    img.src = product.image;
    img.alt = product.name;

    // Badge
    const badgeText = document.getElementById('pd-badge-text');
    if (product.isBestseller) badgeText.textContent = 'Bestseller';
    else if (product.isNew) badgeText.textContent = 'New Arrival';
    else badgeText.textContent = product.family ? product.family.charAt(0).toUpperCase() + product.family.slice(1) : 'Signature';

    // Meta tags
    const metaEl = document.getElementById('pd-meta');
    metaEl.innerHTML = '';
    [product.type, product.size, product.family ? product.family.charAt(0).toUpperCase() + product.family.slice(1) : ''].filter(Boolean).forEach(tag => {
      metaEl.insertAdjacentHTML('beforeend', `<span class="pd-meta-tag">${esc(tag)}</span>`);
    });

    // Page title
    document.title = `${product.name} | Cloudé Perfumes`;

    // Particles
    createParticles();

    // Cart badge
    updateCartBadge();

    // Buttons
    document.getElementById('pd-add-cart').addEventListener('click', () => addToCart(product));
    document.getElementById('pd-buy-now').addEventListener('click', () => buyNow(product));
  }

  function createParticles() {
    const container = document.getElementById('pd-particles');
    for (let i = 0; i < 12; i++) {
      const p = document.createElement('div');
      p.className = 'pd-particle';
      p.style.left = (20 + Math.random() * 60) + '%';
      p.style.top = (20 + Math.random() * 60) + '%';
      p.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      p.style.setProperty('--dy', (Math.random() * 60 - 30) + 'px');
      p.style.animationDelay = (Math.random() * 8) + 's';
      p.style.animationDuration = (5 + Math.random() * 5) + 's';
      p.style.width = (2 + Math.random() * 4) + 'px';
      p.style.height = p.style.width;
      container.appendChild(p);
    }
  }

  // ── Render Story ────────────────────────────────────────────────
  function renderStory(fData) {
    document.getElementById('pd-story-text').innerHTML = fData.story;
    document.getElementById('pd-story-quote').textContent = fData.storyQuote;
  }

  // ── Render Pyramid ──────────────────────────────────────────────
  function renderPyramid(fData) {
    const grid = document.getElementById('pd-pyramid-grid');
    const levels = [
      { key: 'top', label: 'Top Notes', sublabel: 'The Opening Impression', icon: '🌟' },
      { key: 'heart', label: 'Heart Notes', sublabel: 'The Fragrance Personality', icon: '💗' },
      { key: 'base', label: 'Base Notes', sublabel: 'The Lasting Signature', icon: '🌿' }
    ];
    grid.innerHTML = levels.map((l, i) => `
      <div class="pd-pyramid-card ${l.key} pd-reveal pd-reveal-delay-${i + 1}">
        <div class="pd-pyramid-icon">${l.icon}</div>
        <div class="pd-pyramid-level">${l.label}</div>
        <div class="pd-pyramid-sublabel">${l.sublabel}</div>
        <div class="pd-note-tags">
          ${(fData.pyramid[l.key] || []).map(n => `<span class="pd-note-tag">${esc(n)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  // ── Render Mood Profile ─────────────────────────────────────────
  function renderMood(fData) {
    const grid = document.getElementById('pd-mood-grid');
    const allMoods = fData.allMoods || ["Romantic", "Elegant", "Dreamy", "Feminine", "Bold", "Mysterious", "Fresh", "Royal"];
    grid.innerHTML = allMoods.map(m => {
      const isActive = (fData.mood || []).includes(m);
      return `<span class="pd-mood-tag ${isActive ? 'active' : 'inactive'}">${esc(m)}</span>`;
    }).join('');
  }

  // ── Render Performance ──────────────────────────────────────────
  function renderPerformance(fData) {
    const barsEl = document.getElementById('pd-perf-bars');
    const tagsEl = document.getElementById('pd-perf-tags');
    const perf = fData.performance || {};
    const bars = [
      { name: 'Longevity', value: perf.longevity || 7 },
      { name: 'Sillage', value: perf.sillage || 6 },
      { name: 'Projection', value: perf.projection || 6 }
    ];
    barsEl.innerHTML = bars.map(b => `
      <div class="pd-perf-item">
        <div class="pd-perf-label">
          <span class="pd-perf-name">${b.name}</span>
          <span class="pd-perf-value">${b.value}/10</span>
        </div>
        <div class="pd-perf-track">
          <div class="pd-perf-fill" style="--fill-width:${b.value * 10}%"></div>
        </div>
      </div>
    `).join('');

    // Season + Day/Night tags
    const allSeasons = fData.allSeasons || ["Spring", "Summer", "Autumn", "Winter"];
    const activeSeasons = fData.seasons || [];
    const dayNight = fData.dayNight || "Day";

    tagsEl.innerHTML = `
      <div class="pd-perf-tag-group">
        <div class="pd-perf-tag-title">Best Seasons</div>
        <div class="pd-perf-tag-pills">
          ${allSeasons.map(s => `<span class="pd-perf-pill ${activeSeasons.includes(s) ? 'active' : 'inactive'}">${esc(s)}</span>`).join('')}
        </div>
      </div>
      <div class="pd-perf-tag-group">
        <div class="pd-perf-tag-title">Ideal Time</div>
        <div class="pd-perf-tag-pills">
          ${["Day", "Night", "Both"].map(t => `<span class="pd-perf-pill ${dayNight === t ? 'active' : 'inactive'}">${t === 'Both' ? '☀️ Day & 🌙 Night' : t === 'Day' ? '☀️ Day' : '🌙 Night'}</span>`).join('')}
        </div>
      </div>
    `;
  }

  // ── Render Occasions ────────────────────────────────────────────
  function renderOccasions(fData) {
    const grid = document.getElementById('pd-occasion-grid');
    grid.innerHTML = (fData.occasions || []).map(o => `
      <div class="pd-occasion-card">
        <div class="pd-occasion-icon">${o.icon}</div>
        <div class="pd-occasion-text">${esc(o.text)}</div>
      </div>
    `).join('');
  }

  // ── Render Personality ──────────────────────────────────────────
  function renderPersonality(fData) {
    const el = document.getElementById('pd-personality');
    el.innerHTML = `
      <div class="pd-section-label" style="justify-content:center">Scent Identity</div>
      <div class="pd-personality-quote">${esc(fData.personality)}</div>
      <div class="pd-personality-for">— Who This Fragrance Is For</div>
    `;
  }

  // ── Render Reviews ──────────────────────────────────────────────
  function renderReviews(fData) {
    const reviews = fData.reviews || [];
    if (reviews.length === 0) {
      document.getElementById('pd-reviews-section').style.display = 'none';
      return;
    }

    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    const avgEl = document.getElementById('pd-avg-rating');
    avgEl.innerHTML = `
      <span class="pd-avg-score">${avgRating.toFixed(1)}</span>
      <div>
        <div class="pd-avg-stars">${'★'.repeat(Math.round(avgRating))}${'☆'.repeat(5 - Math.round(avgRating))}</div>
        <div class="pd-avg-count">${reviews.length} review${reviews.length !== 1 ? 's' : ''}</div>
      </div>
    `;

    const grid = document.getElementById('pd-reviews-grid');
    grid.innerHTML = reviews.map(r => `
      <div class="pd-review-card">
        <div class="pd-review-top">
          <div class="pd-reviewer">
            <div class="pd-reviewer-avatar">${esc(r.name.charAt(0))}</div>
            <div>
              <div class="pd-reviewer-name">${esc(r.name)}</div>
              ${r.verified ? '<span class="pd-reviewer-badge">✓ Verified Purchase</span>' : ''}
            </div>
          </div>
          <div class="pd-review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        </div>
        <div class="pd-review-text">${esc(r.text)}</div>
        <div class="pd-review-date">${new Date(r.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
      </div>
    `).join('');
  }

  // ── Render Recommendations ──────────────────────────────────────
  function renderRecommendations(product, fData) {
    const allProducts = getAllProducts();

    // Pairings — specific product IDs
    const pairingIds = fData.pairings || [];
    const pairings = pairingIds.map(id => allProducts.find(p => p.id === id)).filter(Boolean);

    const pairingsEl = document.getElementById('pd-pairings-scroll');
    if (pairings.length === 0) {
      document.getElementById('pd-pairings-section').style.display = 'none';
    } else {
      pairingsEl.innerHTML = pairings.map(p => buildRecoCard(p)).join('');
    }

    // "You May Also Love" — same family, different product
    const reco = allProducts.filter(p => p.id !== product.id && p.family === product.family).slice(0, 6);
    const extraReco = reco.length < 4 ? allProducts.filter(p => p.id !== product.id && !reco.includes(p)).slice(0, 4 - reco.length) : [];
    const allReco = [...reco, ...extraReco];

    const recoEl = document.getElementById('pd-reco-scroll');
    if (allReco.length === 0) {
      document.getElementById('pd-reco-section').style.display = 'none';
    } else {
      recoEl.innerHTML = allReco.map(p => buildRecoCard(p)).join('');
    }
  }

  function buildRecoCard(p) {
    return `
      <a href="product.html?id=${p.id}" class="pd-reco-card">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" class="pd-reco-img" onerror="this.style.background='linear-gradient(135deg,var(--pink),var(--lavender))'">
        <div class="pd-reco-info">
          <div class="pd-reco-brand">CLOUDÉ</div>
          <div class="pd-reco-name">${esc(p.name)}</div>
          <div class="pd-reco-notes">${esc(p.notes)}</div>
          <div class="pd-reco-price">$${p.price.toFixed(2)}</div>
        </div>
      </a>
    `;
  }

  // ── Cart Functions ──────────────────────────────────────────────
  function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];
    cart.push({
      cartId: Date.now(),
      name: product.name,
      type: product.type,
      size: product.size,
      price: parseFloat(product.price),
      image: product.image,
      notes: product.notes
    });
    localStorage.setItem('cloud_cart', JSON.stringify(cart));
    updateCartBadge();

    // Toast
    showToast(`${product.name} added to your collection`);
  }

  function buyNow(product) {
    addToCart(product);
    window.location.href = 'checkout.html';
  }

  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];
    const badge = document.getElementById('pd-cart-badge');
    if (badge) {
      badge.textContent = cart.length;
      badge.style.display = cart.length > 0 ? 'flex' : 'none';
    }
  }

  function showToast(message) {
    const existing = document.getElementById('pd-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'pd-toast';
    toast.textContent = message;
    toast.style.cssText = 'position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,rgba(255,255,255,0.95),rgba(250,240,245,0.95));backdrop-filter:blur(20px);padding:1rem 2.5rem;border-radius:50px;box-shadow:0 10px 40px rgba(180,140,160,0.25);border:1px solid rgba(220,180,195,0.3);z-index:9999;font-size:0.85rem;color:#5a404b;font-weight:500;';
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.4s'; setTimeout(() => toast.remove(), 400); }, 2500);
  }

  // ── Scroll Animations ───────────────────────────────────────────
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Animate performance bars
          if (entry.target.id === 'pd-perf-section') {
            setTimeout(() => {
              document.querySelectorAll('.pd-perf-fill').forEach(bar => bar.classList.add('animated'));
            }, 300);
          }
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.pd-reveal').forEach(el => observer.observe(el));
  }

  // ── Initialize ──────────────────────────────────────────────────
  function init() {
    const productId = getProductId();
    const product = getProduct(productId);

    if (!product) {
      document.body.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:'Cormorant Garamond',serif;">
          <div style="text-align:center;">
            <h1 style="font-size:2.5rem;color:#5a404b;margin-bottom:1rem;">Fragrance Not Found</h1>
            <p style="color:#8c6071;margin-bottom:2rem;">This fragrance may have been discontinued or doesn't exist.</p>
            <a href="shop.html" style="padding:1rem 2.5rem;background:#5a404b;color:#fff;border-radius:50px;font-size:.85rem;letter-spacing:.08em;text-transform:uppercase;">Explore Collection</a>
          </div>
        </div>
      `;
      return;
    }

    // Get extended fragrance data (specific or generated default)
    const fData = fragranceData[productId] || getDefaultFragranceData(product);

    // Render all sections
    renderHero(product, fData);
    renderStory(fData);
    renderPyramid(fData);
    renderMood(fData);
    renderPerformance(fData);
    renderOccasions(fData);
    renderPersonality(fData);
    renderReviews(fData);
    renderRecommendations(product, fData);

    // Start scroll animations
    initScrollAnimations();

    // Init carousel scroll buttons (desktop)
    initScrollButtons();
  }

  // ── Carousel Scroll Buttons (Desktop) ──────────────────────────
  function initScrollButtons() {
    document.querySelectorAll('.pd-scroll-btn').forEach(btn => {
      const scrollId = btn.dataset.scroll;
      const dir = btn.dataset.dir;
      const scrollEl = document.getElementById(scrollId);
      if (!scrollEl) return;

      btn.addEventListener('click', () => {
        const cardWidth = scrollEl.querySelector('.pd-reco-card')?.offsetWidth || 240;
        const scrollAmount = cardWidth + 24; // card + gap
        scrollEl.scrollBy({ left: dir === 'right' ? scrollAmount : -scrollAmount, behavior: 'smooth' });
      });

      // Update button visibility on scroll
      const updateBtnVisibility = () => {
        const wrapper = scrollEl.closest('.pd-reco-wrapper');
        if (!wrapper) return;
        const leftBtn = wrapper.querySelector('.pd-scroll-left');
        const rightBtn = wrapper.querySelector('.pd-scroll-right');
        if (leftBtn) leftBtn.classList.toggle('hidden', scrollEl.scrollLeft <= 5);
        if (rightBtn) rightBtn.classList.toggle('hidden', scrollEl.scrollLeft + scrollEl.clientWidth >= scrollEl.scrollWidth - 5);
      };

      scrollEl.addEventListener('scroll', updateBtnVisibility, { passive: true });
      // Initial check after a short delay (content may not be laid out yet)
      setTimeout(updateBtnVisibility, 100);
    });
  }

  // Run
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
