/* ===== Cloudé Perfumes — Luxury Silk Curtain Frame-Sequence Reveal ===== */
/* Exact-frame-based opening animation using real curtain image sequence    */
/* Autoplay every time Shop page opens · No loop · No repeat · Premium UX  */
(function () {
  'use strict';

  /* ---------- CONFIGURATION ---------- */
  const isMobile          = window.innerWidth <= 768;
  const FRAME_RATE        = isMobile ? 45 : 30;      // smooth luxury pacing (FPS), faster on mobile
  const HOLD_FIRST_FRAME  = isMobile ? 0.5 : 0.8;     // seconds to hold closed curtain
  const DISSOLVE_DURATION = isMobile ? 1.0 : 1.6;     // seconds for final fade-out
  const FINAL_HOLD        = isMobile ? 0.2 : 0.4;     // seconds to hold last frame before dissolve

  /* ---------- EXACT FRAME MANIFEST ---------- */
  /* Every frame that actually exists in the "curtain animation" folder */
  const FRAME_NUMBERS = [
    1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,
    21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,
    41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,
    61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,
    81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,
    101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,
    121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,
    141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,
    161, /* 162 missing */
    163,164,165,166,167,168,169,170,171,
    /* 172 missing */
    173,
    /* 174-177 missing */
    178,179,180,
    /* 181 missing */
    182,
    /* 183 missing */
    184,
    /* 185 missing */
    186,187,188,189,190,191,192,193,194,195
  ];

  const TOTAL_FRAMES = FRAME_NUMBERS.length; // 186 frames
  const FRAME_DIR = 'curtain animation';

  function getFramePath(num) {
    return `${FRAME_DIR}/ezgif-frame-${String(num).padStart(3, '0')}.webp`;
  }

  /* ---------- STATE ---------- */
  let canvas, ctx, overlay, logoEl;
  let loadedImages = [];
  let currentFrame = 0;
  let phase = 'preload'; // preload → hold → playing → finalhold → dissolve → done
  let phaseStart = 0;
  let animFrameId = null;
  let disposed = false;

  /* ---------- LOADING SCREEN INTEGRATION ---------- */
  let loaderEl = null;
  let loaderFill = null;

  /* ============================================================
     PRELOAD ALL FRAMES
     Uses Promise.all with concurrent loading for speed
  ============================================================ */
  function preloadFrames(onProgress) {
    let loaded = 0;
    return Promise.all(
      FRAME_NUMBERS.map((num, index) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            loaded++;
            if (onProgress) onProgress(loaded / TOTAL_FRAMES);
            resolve({ index, img });
          };
          img.onerror = () => {
            loaded++;
            if (onProgress) onProgress(loaded / TOTAL_FRAMES);
            // On error, resolve with null — we'll use previous frame
            resolve({ index, img: null });
          };
          img.src = getFramePath(num);
        });
      })
    ).then(results => {
      // Sort by index and extract images
      results.sort((a, b) => a.index - b.index);
      return results.map(r => r.img);
    });
  }

  /* ============================================================
     CANVAS SETUP — full-screen overlay
  ============================================================ */
  function createOverlay() {
    // Main overlay container
    overlay = document.createElement('div');
    overlay.id = 'shop-curtain-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 10000;
      background: #f2dde2;
      pointer-events: all;
      opacity: 1;
    `;

    // Canvas for frame rendering
    canvas = document.createElement('canvas');
    canvas.id = 'shop-curtain-canvas';
    canvas.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: block;
    `;

    // Centered CLOUDÉ logo on top of curtain
    logoEl = document.createElement('div');
    logoEl.id = 'curtain-logo';
    logoEl.innerHTML = `
      <div style="
        font-family: 'Cormorant Garamond', 'Georgia', serif;
        font-weight: 400;
        letter-spacing: 0.35em;
        text-align: center;
        user-select: none;
        pointer-events: none;
        white-space: nowrap;
      ">
        <div style="
          font-size: clamp(1.6rem, 6vw, 3.8rem);
          color: #3b2a33;
          line-height: 1.1;
          text-shadow: 0 2px 15px rgba(60, 35, 45, 0.15), 0 0 40px rgba(255, 220, 230, 0.4);
          white-space: nowrap;
          letter-spacing: clamp(0.18em, 1.2vw, 0.35em);
        ">C L O U D É</div>
        <div style="
          font-size: clamp(0.45rem, 1.8vw, 0.85rem);
          color: #8a6070;
          letter-spacing: clamp(0.25em, 2vw, 0.5em);
          margin-top: 0.6rem;
          font-weight: 300;
          text-shadow: 0 1px 8px rgba(60, 35, 45, 0.1);
          white-space: nowrap;
        ">P E R F U M E S</div>
      </div>
    `;
    logoEl.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.92);
      z-index: 10;
      opacity: 0;
      transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                  transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      filter: drop-shadow(0 4px 20px rgba(180, 120, 140, 0.25));
      width: 90vw;
      max-width: 600px;
      text-align: center;
      overflow: visible;
    `;

    overlay.appendChild(canvas);
    overlay.appendChild(logoEl);
    document.body.prepend(overlay);
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Prevent scroll during curtain
    document.body.style.overflow = 'hidden';
  }

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Redraw current frame if we have images
    if (loadedImages.length > 0 && currentFrame < loadedImages.length && loadedImages[currentFrame]) {
      drawFrame(loadedImages[currentFrame]);
    }
  }

  /* ============================================================
     DRAW FRAME — cover-fit to full screen (preserves aspect ratio)
  ============================================================ */
  function drawFrame(image) {
    if (!image || !ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;

    ctx.clearRect(0, 0, cw, ch);

    // Fill background to prevent any flash
    ctx.fillStyle = '#f2dde2';
    ctx.fillRect(0, 0, cw, ch);

    // Cover-fit calculation (like CSS object-fit: cover)
    const imgRatio = image.width / image.height;
    const canvasRatio = cw / ch;

    let drawW, drawH, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      // Image is wider — fit by height, crop sides
      drawH = ch;
      drawW = image.width * (drawH / image.height);
      offsetX = (cw - drawW) / 2;
      offsetY = 0;
    } else {
      // Image is taller — fit by width, crop top/bottom
      drawW = cw;
      drawH = image.height * (drawW / image.width);
      offsetX = 0;
      offsetY = (ch - drawH) / 2;
    }

    ctx.drawImage(image, offsetX, offsetY, drawW, drawH);
  }

  /* ============================================================
     SOFT BLOOM OVERLAY — pastel luxury glow during late frames
  ============================================================ */
  function drawBloom(progress) {
    if (!ctx || progress < 0.3) return;
    const intensity = Math.min(1, (progress - 0.3) * 1.5);
    const alpha = intensity * 0.06;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.max(canvas.width, canvas.height) * 0.6;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, `rgba(255, 230, 240, ${alpha})`);
    grad.addColorStop(0.5, `rgba(248, 215, 225, ${alpha * 0.5})`);
    grad.addColorStop(1, `rgba(242, 200, 215, 0)`);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  /* ============================================================
     DISSOLVE — final curtain fade-out to reveal shop page
  ============================================================ */
  function startDissolve() {
    phase = 'dissolve';
    phaseStart = performance.now();

    overlay.style.transition = `opacity ${DISSOLVE_DURATION}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
    overlay.style.opacity = '0';

    setTimeout(() => {
      dispose();
    }, DISSOLVE_DURATION * 1000 + 100);
  }

  /* ============================================================
     DISPOSE — clean up and unlock the shop page
  ============================================================ */
  function dispose() {
    if (disposed) return;
    disposed = true;

    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    window.removeEventListener('resize', resizeCanvas);

    if (overlay && overlay.parentNode) {
      overlay.remove();
    }

    document.body.style.overflow = '';

    // Free memory
    loadedImages = [];
    canvas = null;
    ctx = null;

    // Trigger shop page entrance animations
    const evt = new CustomEvent('curtainRevealed');
    window.dispatchEvent(evt);
  }

  /* ============================================================
     MAIN ANIMATION LOOP
  ============================================================ */
  function animate(timestamp) {
    if (disposed) return;
    animFrameId = requestAnimationFrame(animate);

    const elapsed = (timestamp - phaseStart) / 1000;

    switch (phase) {
      case 'hold':
        // Hold first frame for dramatic pause
        if (loadedImages[0]) drawFrame(loadedImages[0]);

        // Fade in logo during hold
        if (logoEl && elapsed > 0.15) {
          logoEl.style.opacity = '1';
          logoEl.style.transform = 'translate(-50%, -50%) scale(1)';
        }

        if (elapsed >= HOLD_FIRST_FRAME) {
          phase = 'playing';
          phaseStart = timestamp;
          currentFrame = 0;
        }
        break;

      case 'playing': {
        // Calculate which frame to show based on elapsed time and frame rate
        const frameIndex = Math.floor(elapsed * FRAME_RATE);

        if (frameIndex < TOTAL_FRAMES) {
          // Only redraw if frame changed
          if (frameIndex !== currentFrame) {
            currentFrame = frameIndex;
            const img = loadedImages[currentFrame];
            if (img) {
              drawFrame(img);
              // Add subtle bloom in later frames
              const progress = currentFrame / TOTAL_FRAMES;
              drawBloom(progress);
            }
          }

          // --- LAST 22 FRAMES: translucent opacity dissolve ---
          const FADE_FRAME_COUNT = 22;
          const fadeStartFrame = TOTAL_FRAMES - FADE_FRAME_COUNT; // frame 164 of 186

          if (frameIndex >= fadeStartFrame) {
            // Progress 0→1 across the final 22 frames
            const fadeProgress = (frameIndex - fadeStartFrame) / (FADE_FRAME_COUNT - 1);
            // Ease-out curve for smooth deceleration
            const easedFade = 1 - Math.pow(1 - fadeProgress, 2.5);
            const overlayOpacity = 1 - easedFade;

            overlay.style.opacity = String(Math.max(0, overlayOpacity));
          }

          // Fade out logo during the latter portion of animation
          if (logoEl) {
            const progress = frameIndex / TOTAL_FRAMES;
            if (progress > 0.45) {
              // Graceful fade out between 45%-70% of animation
              const fadeProgress = Math.min(1, (progress - 0.45) / 0.25);
              const logoOpacity = 1 - fadeProgress;
              const logoScale = 1 + fadeProgress * 0.08;
              logoEl.style.transition = 'none';
              logoEl.style.opacity = String(logoOpacity);
              logoEl.style.transform = `translate(-50%, -50%) scale(${logoScale})`;
            }
          }
        } else {
          // All frames played — overlay is already faded out, clean up
          dispose();
          return;
        }
        break;
      }

      case 'dissolve':
        // CSS transition handles the fade — nothing to do
        break;
    }
  }

  /* ============================================================
     INIT — Entry point
  ============================================================ */
  async function init() {

    // Get references to loader elements
    loaderEl = document.getElementById('loader');
    loaderFill = document.querySelector('.loader-fill');

    // Create the curtain overlay
    createOverlay();

    // Preload all frames with progress tracking
    try {
      loadedImages = await preloadFrames((progress) => {
        // Update loader bar if available
        if (loaderFill) {
          loaderFill.style.width = `${progress * 100}%`;
        }
      });

      // Fill in any null images (failed loads) with previous valid frame
      for (let i = 1; i < loadedImages.length; i++) {
        if (!loadedImages[i]) {
          loadedImages[i] = loadedImages[i - 1];
        }
      }

      // If first frame failed, abort gracefully
      if (!loadedImages[0]) {
        console.warn('[Curtain] Failed to load first frame, aborting animation');
        dispose();
        if (loaderEl) loaderEl.classList.add('hide');
        return;
      }

      // Draw the first frame immediately
      drawFrame(loadedImages[0]);

      // Hide the page loader — curtain takes over
      if (loaderEl) {
        loaderEl.classList.add('hide');
      }

      // Start curtain animation after loader fade
      setTimeout(() => {
        phase = 'hold';
        phaseStart = performance.now();
        animFrameId = requestAnimationFrame(animate);
      }, 400);

    } catch (err) {
      console.error('[Curtain] Preload failed:', err);
      dispose();
      if (loaderEl) loaderEl.classList.add('hide');
    }
  }

  /* ============================================================
     BOOT — Wait for DOM then initialize
  ============================================================ */
  if (document.readyState === 'complete') {
    init();
  } else {
    window.addEventListener('load', () => {
      setTimeout(init, 200);
    });
  }

})();
