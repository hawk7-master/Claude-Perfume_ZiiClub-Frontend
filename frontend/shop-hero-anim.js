/* ===== Cloudé Perfumes — Shop Hero Animation ===== */
/* 3-Part cycling animation controlled by Left/Right scroll buttons */
/*
 * PART 1: frames 1–33   (stops at 33)
 * PART 2: frames 34–80  (stops at 80)   — left-entry: 59–80
 * PART 3: frames 81–142 (stops at 142)  — exit: 143–165
 *
 * RIGHT clicks:  Part1→Part2 (34-80)  |  Part2→Part3 (81-142)  |  Part3→Part1 (1-33)
 * LEFT  clicks:  Part3→Part2 (143-165 then 59-80)  |  Part2→Part1 (1-33)  |  Part1→Part3 (81-142)
 */
(function () {
  'use strict';

  /* ---------- CONFIG ---------- */
  const isMobile   = window.innerWidth <= 768;
  const FRAME_RATE = isMobile ? 45 : 30;
  const TOTAL_FRAMES = 165;
  const FRAME_DIR  = 'shop hero section animation';

  /* The 3 parts and their stop-frames (0-indexed internally) */
  const PARTS = [
    { id: 1, stopFrame: 32 },   // frame 33 → index 32
    { id: 2, stopFrame: 79 },   // frame 80 → index 79
    { id: 3, stopFrame: 141 }   // frame 142 → index 141
  ];

  /* ---------- SPOTLIGHT CARD DATA ---------- */
  const SPOTLIGHT_DATA = [
    {
      img:   'first part img.png',
      alt:   'Pomme Rouge — Cloudé Signature Fragrance',
      tag:   'SIGNATURE',
      name:  'Pomme Rouge',
      desc:  'A bold fusion of crisp red apple, warm cinnamon & smoky amber — daring elegance redefined.',
      price: '$220'
    },
    {
      img:   'second part img.png',
      alt:   "L'Or Divin — Cloudé Luxury Fragrance",
      tag:   'EXCLUSIVE',
      name:  "L'Or Divin",
      desc:  'Liquid gold captured in glass — rich saffron, honeyed oud & velvety sandalwood for the connoisseur.',
      price: '$295'
    },
    {
      img:   'third part img.png',
      alt:   'Rêve Rosé — Cloudé Limited Edition',
      tag:   'LIMITED EDITION',
      name:  'Rêve Rosé',
      desc:  'A dreamy cascade of peony blush, raspberry nectar & soft musk — bottled twilight.',
      price: '$245'
    }
  ];

  let currentPart = 0;  // index into PARTS (0=Part1, 1=Part2, 2=Part3)

  /* ---------- SPOTLIGHT CARD UPDATE ---------- */
  function updateSpotlightCard(partIndex) {
    const card = document.getElementById('hero-product-spotlight');
    if (!card) return;

    const data = SPOTLIGHT_DATA[partIndex];
    if (!data) return;

    // Animate out
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) scale(0.97)';

    setTimeout(() => {
      // Swap content
      const img  = document.getElementById('spotlight-img');
      const tag  = document.getElementById('spotlight-tag');
      const name = document.getElementById('spotlight-name');
      const desc = document.getElementById('spotlight-desc');
      const price = document.getElementById('spotlight-price');

      if (img)   { img.src = data.img; img.alt = data.alt; }
      if (tag)   tag.textContent  = data.tag;
      if (name)  name.textContent = data.name;
      if (desc)  desc.textContent = data.desc;
      if (price) price.textContent = data.price;

      // Animate in
      requestAnimationFrame(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      });
    }, 300);
  }

  function getFramePath(num) {
    return `${FRAME_DIR}/ezgif-frame-${String(num).padStart(3, '0')}.webp`;
  }

  /* ---------- STATE ---------- */
  let canvas, ctx;
  let loadedImages = [];   // 0-indexed: loadedImages[0] = frame 001
  let currentFrame = 0;
  let animating = false;   // true while a segment is playing
  let curtainDone = false;

  /* ---------- CURTAIN SYNC ---------- */
  window.addEventListener('curtainRevealed', () => {
    curtainDone = true;
    if (loadedImages.length > 0 && !animating) {
      playSegment(0, 32);  // Auto-play Part 1 on reveal
    }
  });

  /* ---------- PRELOAD ---------- */
  async function preloadFrames() {
    const promises = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      promises.push(new Promise((resolve) => {
        const img = new Image();
        img.onload  = () => resolve({ index: i, img });
        img.onerror = () => resolve({ index: i, img: null });
        img.src = getFramePath(i);
      }));
    }
    const results = await Promise.all(promises);
    results.sort((a, b) => a.index - b.index);
    return results.map(r => r.img);
  }

  /* ---------- CANVAS SETUP ---------- */
  function setupCanvas() {
    const heroSection = document.getElementById('shop-hero');
    if (!heroSection) return;

    canvas = document.createElement('canvas');
    canvas.id = 'shop-hero-anim-canvas';
    canvas.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      display: block;
      pointer-events: none;
    `;

    heroSection.appendChild(canvas);
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  function resizeCanvas() {
    if (!canvas) return;
    const heroSection = document.getElementById('shop-hero');
    canvas.width  = heroSection.offsetWidth;
    canvas.height = heroSection.offsetHeight;
    if (loadedImages[currentFrame]) {
      drawFrame(loadedImages[currentFrame]);
    }
  }

  /* ---------- DRAW ---------- */
  function drawFrame(image) {
    if (!image || !ctx) return;
    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);

    const imgRatio    = image.width / image.height;
    const canvasRatio = cw / ch;
    let drawW, drawH, offsetX, offsetY;

    // Use contain-fit on mobile so the bottle doesn't get cut off
    const isMobileView = window.innerWidth <= 768;
    const fitMode = isMobileView ? 'contain' : 'cover';

    if (fitMode === 'cover') {
      if (imgRatio > canvasRatio) {
        drawH   = ch;
        drawW   = image.width * (drawH / image.height);
        offsetX = (cw - drawW) / 2;
        offsetY = 0;
      } else {
        drawW   = cw;
        drawH   = image.height * (drawW / image.width);
        offsetX = 0;
        offsetY = (ch - drawH) / 2;
      }
    } else {
      // Contain-fit
      if (imgRatio > canvasRatio) {
        drawW   = cw;
        drawH   = image.height * (drawW / image.width);
        offsetX = 0;
        // Stick to top (plus safe area / header padding) to remove top empty space
        offsetY = 60;
      } else {
        drawH   = ch;
        drawW   = image.width * (drawH / image.height);
        offsetX = (cw - drawW) / 2;
        offsetY = 60;
      }
    }

    ctx.drawImage(image, offsetX, offsetY, drawW, drawH);
  }

  /* ==========================================================
     PLAY SEGMENT — plays frames from startIdx to endIdx
     Supports chaining multiple segments via a queue.
     ========================================================== */
  let segmentQueue = [];

  function playSegment(startIdx, endIdx, onDone) {
    animating = true;
    currentFrame = startIdx;

    if (loadedImages[currentFrame]) {
      drawFrame(loadedImages[currentFrame]);
    }

    const frameDuration = 1000 / FRAME_RATE;
    let lastFrameTime = performance.now();

    function step(timestamp) {
      if (!animating) return;

      const delta = timestamp - lastFrameTime;
      if (delta >= frameDuration) {
        lastFrameTime = timestamp - (delta % frameDuration);
        currentFrame++;

        if (currentFrame > endIdx) {
          // Segment finished — show end frame
          currentFrame = endIdx;
          if (loadedImages[currentFrame]) {
            drawFrame(loadedImages[currentFrame]);
          }

          // Check if there are more segments queued
          if (segmentQueue.length > 0) {
            const next = segmentQueue.shift();
            playSegment(next.start, next.end, next.onDone);
          } else {
            animating = false;
            if (onDone) onDone();
          }
          return;
        }

        if (loadedImages[currentFrame]) {
          drawFrame(loadedImages[currentFrame]);
        }
      }

      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  /**
   * Play multiple segments in sequence.
   * segments: array of { start, end } objects (0-indexed frame indices)
   */
  function playSegments(segments) {
    if (animating || segments.length === 0) return;

    // Put all but the first into the queue
    segmentQueue = segments.slice(1).map(s => ({ start: s.start, end: s.end, onDone: null }));

    // Play the first segment
    playSegment(segments[0].start, segments[0].end);
  }

  /* ==========================================================
     RIGHT CLICK — cycle forward
     ========================================================== */
  function handleRight() {
    if (animating) return;

    if (currentPart === 0) {
      // Part 1 → Part 2: play frames 34–80 (indices 33–79)
      currentPart = 1;
      updateSpotlightCard(1);
      playSegments([{ start: 33, end: 79 }]);
    }
    else if (currentPart === 1) {
      // Part 2 → Part 3: play frames 81–142 (indices 80–141)
      currentPart = 2;
      updateSpotlightCard(2);
      playSegments([{ start: 80, end: 141 }]);
    }
    else if (currentPart === 2) {
      // Part 3 → Part 1 (wrap): play frames 1–33 (indices 0–32)
      currentPart = 0;
      updateSpotlightCard(0);
      playSegments([{ start: 0, end: 32 }]);
    }
  }

  /* ==========================================================
     LEFT CLICK — cycle backward
     ========================================================== */
  function handleLeft() {
    if (animating) return;

    if (currentPart === 2) {
      // Part 3 → Part 2: play frames 143–165 (exit), then 59–80 (Part 2 entry)
      // Indices: 142–164, then 58–79
      currentPart = 1;
      updateSpotlightCard(1);
      playSegments([
        { start: 142, end: 164 },
        { start: 58, end: 79 }
      ]);
    }
    else if (currentPart === 1) {
      // Part 2 → Part 1: play frames 1–33 (indices 0–32)
      currentPart = 0;
      updateSpotlightCard(0);
      playSegments([{ start: 0, end: 32 }]);
    }
    else if (currentPart === 0) {
      // Part 1 → Part 3 (wrap): play frames 81–142 (indices 80–141)
      currentPart = 2;
      updateSpotlightCard(2);
      playSegments([{ start: 80, end: 141 }]);
    }
  }

  /* ---------- INIT ---------- */
  async function init() {
    setupCanvas();
    loadedImages = await preloadFrames();

    // Fill in any null images with the previous valid frame
    for (let i = 1; i < loadedImages.length; i++) {
      if (!loadedImages[i]) loadedImages[i] = loadedImages[i - 1];
    }

    // Show first frame immediately
    if (loadedImages[0]) {
      drawFrame(loadedImages[0]);
    }

    // Hide default static bg
    const heroBg = document.querySelector('.shop-hero-bg');
    if (heroBg) {
      heroBg.style.transition = 'opacity 0.5s ease';
      heroBg.style.opacity = '0';
    }

    // Start Part 1 auto-play if curtain is already done
    if (curtainDone) {
      playSegment(0, 32);
    }
  }

  if (document.readyState === 'complete') {
    init();
  } else {
    window.addEventListener('load', () => {
      setTimeout(init, 100);
    });
  }

  /* ---------- BUTTON LISTENERS ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const btnLeft  = document.getElementById('hero-scroll-left');
    const btnRight = document.getElementById('hero-scroll-right');

    if (btnLeft)  btnLeft.addEventListener('click', handleLeft);
    if (btnRight) btnRight.addEventListener('click', handleRight);

    // Auto-scroll hero on mobile every 2s
    let heroAutoScrollTimer;
    function startHeroAutoScroll() {
      if (window.innerWidth <= 640) {
        heroAutoScrollTimer = setInterval(() => {
          if (typeof animating !== 'undefined' && !animating) {
             handleRight();
          }
        }, 3000);
      }
    }
    startHeroAutoScroll();

    window.addEventListener('resize', () => {
      clearInterval(heroAutoScrollTimer);
      startHeroAutoScroll();
    });

    /* ---------- NAV ICONS + NAVBAR GLASS VISIBILITY ---------- */
    const navIcons = document.querySelector('.nav-icons');
    const shopHero = document.getElementById('shop-hero');
    const navbar   = document.getElementById('navbar');

    /* ---------- TOUCH SWIPE FOR HERO ---------- */
    if (shopHero) {
      let touchStartX = 0;
      let touchEndX = 0;

      shopHero.addEventListener('touchstart', (e) => {
        if (window.innerWidth <= 640) {
          touchStartX = e.changedTouches[0].screenX;
          clearInterval(heroAutoScrollTimer);
        }
      }, {passive: true});

      shopHero.addEventListener('touchend', (e) => {
        if (window.innerWidth <= 640) {
          touchEndX = e.changedTouches[0].screenX;
          handleSwipe();
          startHeroAutoScroll();
        }
      }, {passive: true});

      function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
          if (typeof animating !== 'undefined' && !animating) handleRight();
        }
        if (touchEndX > touchStartX + threshold) {
          if (typeof animating !== 'undefined' && !animating) handleLeft();
        }
      }
    }

    if (shopHero && navbar) {
      function updateShopNav() {
        const heroBottom = shopHero.getBoundingClientRect().bottom;
        const pastHero = heroBottom < 80;

        // Toggle nav icons
        if (navIcons) {
          navIcons.classList.toggle('visible', pastHero);
        }

        // Toggle navbar glass — override the generic scrolled class
        navbar.classList.toggle('scrolled', pastHero);
        navbar.classList.toggle('hero-passed', pastHero);
      }
      window.addEventListener('scroll', updateShopNav, { passive: true });
      updateShopNav(); // initial check
    }
  });

})();
