/* ============================================================
   CLOUDÉ PERFUMES — TOUCHLESS GESTURE CONTROL LAUNCHER
   Integrates the Hand Gesture & Eye Gaze Control system on desktop.
   - Start: 3 winks with Right Eye (anatomical right, screen left)
   - Stop: 3 winks with Left Eye (anatomical left, screen right)
   Persists activation state across page navigations.
   Interacts with hero section bubbles via virtual cursor hover.
   Allows manual camera start/stop via a navbar button.
   ============================================================ */
(function () {
  'use strict';

  // Only run on desktop/laptop screens (above the 768px mobile breakpoint)
  if (window.innerWidth <= 768) return;

  // Inject CSS to hide all gesture controls initially when in passive/listening mode
  // Also permanently hides the Gaze Calibration, Cursor Mode dropdowns, the main control panel,
  // and styles the navigation bar camera and settings toggle buttons.
  const style = document.createElement('style');
  style.textContent = `
    body.gcp-passive-mode .gesture-cursor,
    body.gcp-passive-mode .gesture-webcam-preview,
    body.gcp-passive-mode #gesture-target-highlight,
    body.gcp-passive-mode .gesture-scroll-indicator {
      display: none !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
    
    /* Permanently remove Gaze Cursor Mode selection, calibration button, default control panel, and scroll indicators */
    #gcp-gaze-calibrate-row,
    #gcp-cursor-mode-row,
    .gcp-cursor-mode-row,
    #gesture-control-panel,
    .gesture-scroll-indicator {
      display: none !important;
    }
    
    /* Navbar Camera and Settings Button Styles */
    .camera-toggle-btn, .gesture-settings-nav-btn {
      position: relative;
      transition: all 0.3s ease;
    }
    .camera-toggle-btn.active {
      color: #00ffaa !important; /* Premium active green */
      filter: drop-shadow(0 0 6px rgba(0, 255, 170, 0.6));
    }
    .camera-toggle-btn .camera-active-dot {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #00ffaa;
      display: none;
      animation: cameraPulse 1.5s infinite alternate;
    }
    .camera-toggle-btn.active .camera-active-dot {
      display: block;
    }
    @keyframes cameraPulse {
      from { opacity: 0.4; transform: scale(0.8); }
      to { opacity: 1; transform: scale(1.2); }
    }
    body.gesture-settings-page .gesture-settings-nav-btn {
      color: #c98595 !important;
      filter: drop-shadow(0 0 4px rgba(201, 133, 149, 0.4));
      pointer-events: none;
    }
    
    /* Premium Reddish-Pink Scent Cursor Styling */
    .gesture-cursor-ring {
      border-color: #d63b5d !important;
      box-shadow: 0 0 12px rgba(214, 59, 93, 0.4), inset 0 0 6px rgba(214, 59, 93, 0.25) !important;
    }
    .gesture-cursor-dot {
      background-color: #d63b5d !important;
      box-shadow: 0 0 8px rgba(214, 59, 93, 0.8) !important;
    }
  `;
  document.head.appendChild(style);

  // Play synthetic chime via Web Audio API
  function playChime(isSuccess = false) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (isSuccess) {
        // Luxury arpeggio chime for successful activation
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
        osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.24); // C6
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else {
        // Single gentle ping for single wink detection
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {
      // Audio context blocked/unsupported
    }
  }

  // Show premium glassmorphic toast notification
  function showActivationToast(message, isSuccess = false) {
    let toast = document.getElementById('cloude-gesture-toast');
    if (toast) toast.remove();

    toast = document.createElement('div');
    toast.id = 'cloude-gesture-toast';
    toast.innerHTML = message;
    
    toast.style.cssText = `
      position: fixed;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      background: ${isSuccess ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(240, 250, 245, 0.95))' : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(250, 240, 245, 0.95))'};
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      padding: 12px 26px;
      border-radius: 20px;
      box-shadow: 0 10px 40px rgba(180, 140, 160, 0.25);
      border: 1px solid ${isSuccess ? 'rgba(0, 255, 170, 0.35)' : 'rgba(220, 180, 195, 0.35)'};
      z-index: 100000;
      font-family: 'Inter', sans-serif;
      font-size: 0.85rem;
      font-weight: 500;
      color: #5a404b;
      text-align: center;
      transition: opacity 0.4s ease;
      pointer-events: none;
    `;
    
    document.body.appendChild(toast);

    const delay = isSuccess ? 5000 : 3000;
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, delay);
  }

  // Update navbar camera button visual state
  function updateNavCameraButton(isActive) {
    const btn = document.getElementById('nav-camera-btn');
    if (!btn) return;
    if (isActive) {
      btn.classList.add('active');
      btn.setAttribute('title', 'Stop Camera Control');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('title', 'Start Camera for Touchless Controls');
    }
  }
  window.updateNavCameraButton = updateNavCameraButton;

  // Toggle camera function for navbar button click
  function toggleCameraControl() {
    const gestureControl = window.cloudeGestureControl;
    if (!gestureControl) return;

    if (gestureControl.running) {
      gestureControl.stop();
      updateNavCameraButton(false);
      showActivationToast("👁️ Camera stopped. Touchless controls disabled.", false);
    } else {
      gestureControl.start(true).then(() => {
        updateNavCameraButton(true);
        if (gestureControl.activated) {
          showActivationToast("🖐️👁️ Touchless Gesture Control Active", true);
        } else {
          showActivationToast("👁️ Camera active. Wink right eye 3x to start.", false);
        }
      }).catch(err => {
        showActivationToast("❌ Camera permission denied or failed.", false);
        console.warn(err);
      });
    }
  }

  // Inject navbar camera and settings buttons dynamically into DOM
  function injectNavbarButtons() {
    const navIcons = document.querySelector('#navbar .nav-icons');
    if (!navIcons) return;

    // 1. Camera Toggle Button (if not already injected)
    if (!document.getElementById('nav-camera-btn')) {
      const camBtn = document.createElement('button');
      camBtn.className = 'nav-icon-btn camera-toggle-btn';
      camBtn.id = 'nav-camera-btn';
      camBtn.setAttribute('aria-label', 'Toggle Camera Control');
      camBtn.setAttribute('title', 'Start Camera for Touchless Controls');
      camBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        <span class="camera-active-dot"></span>
      `;
      camBtn.addEventListener('click', toggleCameraControl);
      navIcons.appendChild(camBtn);
    }

    // 2. Gesture Settings Navigation Link Button (if not already injected)
    if (!document.getElementById('nav-gesture-settings-btn')) {
      const settingsBtn = document.createElement('button');
      settingsBtn.className = 'nav-icon-btn gesture-settings-nav-btn';
      settingsBtn.id = 'nav-gesture-settings-btn';
      settingsBtn.setAttribute('aria-label', 'Gesture Settings');
      settingsBtn.setAttribute('title', 'Gesture Control Settings');
      settingsBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
      `;
      settingsBtn.addEventListener('click', () => {
        window.location.href = 'gesture-settings.html';
      });
      navIcons.appendChild(settingsBtn);
    }
  }

  // Dispatch virtual cursor movement to the hero section bubbles
  function dispatchMouseMoveToHero(clientX, clientY) {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const rect = hero.getBoundingClientRect();
    if (clientX >= rect.left && clientX <= rect.right &&
        clientY >= rect.top && clientY <= rect.bottom) {
      // Simulate real mouse movements on the hero container
      const event = new MouseEvent('mousemove', {
        clientX: clientX,
        clientY: clientY,
        bubbles: true,
        cancelable: true
      });
      hero.dispatchEvent(event);
    } else {
      // If virtual cursor leaves hero boundaries, clear bubble repulsion
      const event = new MouseEvent('mouseleave', {
        bubbles: true,
        cancelable: true
      });
      hero.dispatchEvent(event);
    }
  }

  function initGestureControl() {
    if (typeof window.GestureControl !== 'function') {
      console.warn('GestureControl global class not found. Ensure gesture-control.js is loaded.');
      return;
    }

    try {
      // Inject the navbar buttons dynamically
      injectNavbarButtons();

      // Force localstorage cursor mode to hand cursor on startup
      try {
        localStorage.setItem("gcp-cursor-mode", "hand");
      } catch (e) {}

      // Get persisted running and activation states
      const wasRunning = localStorage.getItem("gcp-running") === "true"; // default false for privacy
      const wasActivated = localStorage.getItem("cloude-gesture-activated") === "true"; // default false

      // Initialize system with eye tracking enabled by default
      const gestureControl = new window.GestureControl({
        system: {
          targetInferenceFPS: 20
        },
        face: {
          eyeTrackingEnabled: true,
          cursorMode: 'hand'
        }
      });

      // Mount control panel and elements to the body
      gestureControl.mount(document.body);

      // Force face tracking to run in background for wink detection always
      gestureControl.faceRunning = true;
      gestureControl.config.face.eyeTrackingEnabled = true;

      // Override restorePersistedState to guarantee faceLandmarker runs
      const originalRestorePersistedState = gestureControl.restorePersistedState;
      gestureControl.restorePersistedState = function () {
        originalRestorePersistedState.call(this);
        this.faceRunning = true;
        this.config.face.eyeTrackingEnabled = true;
        this.config.face.cursorMode = 'hand';
        if (this.virtualCursor) {
          this.virtualCursor.setCursorMode('hand');
        }
      };
      gestureControl.faceRunning = true;
      gestureControl.config.face.eyeTrackingEnabled = true;

      // Restore states
      gestureControl.activated = wasActivated;
      if (wasActivated) {
        document.body.classList.remove('gcp-passive-mode');
      } else {
        document.body.classList.add('gcp-passive-mode');
      }

      // ── Overrides to disable interaction until wink-activated ──
      
      const originalRunHandInference = gestureControl.runHandInference;
      const originalRunFaceInference = gestureControl.runFaceInference;

      // 1. Skip hand landmarks detection when not activated
      gestureControl.runHandInference = function (t) {
        if (!this.activated) {
          this.latestLandmarks = null;
          return;
        }
        originalRunHandInference.call(this, t);
      };

      // 2. Disable eye scrolling when not activated or when eye scrolling toggle is false in panel
      const originalSetIntent = gestureControl.scrollController?.setIntent;
      if (originalSetIntent) {
        gestureControl.scrollController.setIntent = function (intent) {
          const eyeEnabled = localStorage.getItem("gcp-eye-enabled") === "true";
          if (!gestureControl.activated || !eyeEnabled) {
            originalSetIntent.call(this, { direction: "none", targetVelocity: 0, confidence: 0 });
            return;
          }
          originalSetIntent.call(this, intent);
        };
      }

      // 3. Process face landmarks for winks (start with Right eye, stop with Left eye)
      gestureControl.runFaceInference = function (t) {
        originalRunFaceInference.call(this, t);
        
        if (this.latestEyeResult && this.latestEyeResult.faceDetected) {
          if (!this.activated) {
            detectStartWink(this.latestEyeResult);
          } else {
            detectStopWink(this.latestEyeResult);
          }
        }
      };

      // 4. Force cursor mode to always be 'hand'
      if (gestureControl.virtualCursor) {
        const originalSetCursorMode = gestureControl.virtualCursor.setCursorMode;
        if (originalSetCursorMode) {
          gestureControl.virtualCursor.setCursorMode = function (mode) {
            originalSetCursorMode.call(this, 'hand');
          };
          gestureControl.virtualCursor.setCursorMode('hand');
        }

        // Hook virtual cursor updates to deflect hero section bubbles
        const originalUpdate = gestureControl.virtualCursor.update;
        if (originalUpdate) {
          gestureControl.virtualCursor.update = function (landmarks) {
            const pos = originalUpdate.call(this, landmarks);
            if (pos && gestureControl.activated) {
              dispatchMouseMoveToHero(pos.x, pos.y);
            }
            return pos;
          };
        }

        const originalUpdateFromScreenCoords = gestureControl.virtualCursor.updateFromScreenCoords;
        if (originalUpdateFromScreenCoords) {
          gestureControl.virtualCursor.updateFromScreenCoords = function (x, y) {
            const pos = originalUpdateFromScreenCoords.call(this, x, y);
            if (pos && gestureControl.activated) {
              dispatchMouseMoveToHero(pos.x, pos.y);
            }
            return pos;
          };
        }
      }

      // 5. Synchronize manual Start from panel
      const originalStart = gestureControl.start;
      gestureControl.start = async function (isAutoStart = false) {
        const result = await originalStart.call(this);
        if (this.running) {
          updateNavCameraButton(true);
        }
        // Only activate on manual startup (isAutoStart is false)
        if (this.running && !isAutoStart && !this.activated) {
          this.activated = true;
          document.body.classList.remove('gcp-passive-mode');
          try {
            localStorage.setItem("cloude-gesture-activated", "true");
            localStorage.setItem("gcp-running", "true");
          } catch (e) {}
        }
        return result;
      };

      // 6. Synchronize manual Stop from panel
      const originalStop = gestureControl.stop;
      gestureControl.stop = function () {
        originalStop.call(this);
        this.activated = false;
        document.body.classList.add('gcp-passive-mode');
        updateNavCameraButton(false);
        try {
          localStorage.setItem("cloude-gesture-activated", "false");
          localStorage.setItem("gcp-running", "false");
        } catch (e) {}
      };

      // ── Wink Detection Setup ──
      let startWinkHistory = [];
      let startEyeClosed = false;

      let stopWinkHistory = [];
      let stopEyeClosed = false;

      function calculateEAR(eye) {
        if (!eye || !eye.upperLid || !eye.lowerLid || !eye.innerCorner || !eye.outerCorner) return 1.0;
        if (eye.upperLid.length < 3 || eye.lowerLid.length < 3) return 1.0;
        if (!eye.upperLid[0] || !eye.lowerLid[0] || !eye.upperLid[1] || !eye.lowerLid[1] || !eye.upperLid[2] || !eye.lowerLid[2]) return 1.0;

        const dist = (p1, p2) => {
          if (!p1 || !p2) return 0;
          return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
        };
        
        const d1 = dist(eye.upperLid[0], eye.lowerLid[0]);
        const d2 = dist(eye.upperLid[1], eye.lowerLid[1]);
        const d3 = dist(eye.upperLid[2], eye.lowerLid[2]);
        const width = dist(eye.innerCorner, eye.outerCorner);
        
        if (width === 0) return 1.0;
        return (d1 + d2 + d3) / (3.0 * width);
      }

      // Detect 3 right eye winks to start
      function detectStartWink(eyeResult) {
        const leftEye = eyeResult.rightEye; // Anatomical left (screen right)
        const rightEye = eyeResult.leftEye; // Anatomical right (screen left)

        const leftEAR = calculateEAR(leftEye);
        const rightEAR = calculateEAR(rightEye);

        // Right eye wink: Right eye closed (< 0.14) and Left eye open (> 0.21)
        const rightEyeClosed = rightEAR < 0.14;
        const leftEyeOpen = leftEAR > 0.21;

        if (rightEyeClosed && leftEyeOpen) {
          if (!startEyeClosed) {
            startEyeClosed = true;
            const now = performance.now();
            startWinkHistory.push(now);
            
            // Keep winks only within 4.5 seconds
            startWinkHistory = startWinkHistory.filter(t => now - t < 4500);
            
            playChime(false);
            showActivationToast(`Right eye wink detected! (${startWinkHistory.length}/3 to Start)`);

            if (startWinkHistory.length >= 3) {
              startWinkHistory = [];
              activateGestureControl();
            }
          }
        } else if (rightEAR > 0.20) {
          startEyeClosed = false;
        }
      }

      // Detect 3 left eye winks to stop
      function detectStopWink(eyeResult) {
        const leftEye = eyeResult.rightEye; // Anatomical left (screen right)
        const rightEye = eyeResult.leftEye; // Anatomical right (screen left)

        const leftEAR = calculateEAR(leftEye);
        const rightEAR = calculateEAR(rightEye);

        // Left eye wink: Left eye closed (< 0.14) and Right eye open (> 0.21)
        const leftEyeClosed = leftEAR < 0.14;
        const rightEyeOpen = rightEAR > 0.21;

        if (leftEyeClosed && rightEyeOpen) {
          if (!stopEyeClosed) {
            stopEyeClosed = true;
            const now = performance.now();
            stopWinkHistory.push(now);
            
            // Keep winks only within 4.5 seconds
            stopWinkHistory = stopWinkHistory.filter(t => now - t < 4500);
            
            playChime(false);
            showActivationToast(`Left eye wink detected! (${stopWinkHistory.length}/3 to Stop)`);

            if (stopWinkHistory.length >= 3) {
              stopWinkHistory = [];
              deactivateGestureControl();
            }
          }
        } else if (leftEAR > 0.20) {
          stopEyeClosed = false;
        }
      }

      function activateGestureControl() {
        gestureControl.activated = true;
        document.body.classList.remove('gcp-passive-mode');
        
        playChime(true);
        showActivationToast("🖐️👁️ Touchless Gesture Control Activated!", true);

        // Turn on tracking state in the panel
        if (gestureControl.controlPanel) {
          gestureControl.controlPanel.updateTrackingState("detecting");
        }
        try {
          localStorage.setItem("cloude-gesture-activated", "true");
          localStorage.setItem("gcp-running", "true");
          localStorage.setItem("gcp-eye-enabled", "true"); // Automatically turn on eye-scrolling
        } catch (e) {}

        // Wait until face tracker is fully initialized, then start calibration automatically
        let checkAttempts = 0;
        function tryStartCalibration() {
          if (gestureControl.running && 
              gestureControl.faceRunning && 
              gestureControl.faceTracker && 
              typeof gestureControl.faceTracker.isInitialized === 'function' && 
              gestureControl.faceTracker.isInitialized()) {
            
            if (typeof gestureControl.startGazeCalibration === 'function') {
              gestureControl.startGazeCalibration();
            }
          } else if (checkAttempts < 15) {
            checkAttempts++;
            setTimeout(tryStartCalibration, 300);
          }
        }
        setTimeout(tryStartCalibration, 600);
      }

      function deactivateGestureControl() {
        gestureControl.activated = false;
        document.body.classList.add('gcp-passive-mode');
        
        playChime(false);
        showActivationToast("🖐️👁️ Touchless Gesture Control De-activated (Listening)", false);

        // Reset tracking state in the panel
        if (gestureControl.controlPanel) {
          gestureControl.controlPanel.updateTrackingState("idle");
        }
        try {
          localStorage.setItem("cloude-gesture-activated", "false");
        } catch (e) {}
      }

      // Expose instance globally
      window.cloudeGestureControl = gestureControl;

      // Start the gesture control process if it was explicitly running in previous sessions
      if (wasRunning) {
        gestureControl.start(true).then(() => {
          updateNavCameraButton(true);
          if (wasActivated) {
            showActivationToast("🖐️👁️ Touchless Gesture Control Active", true);
          } else {
            showActivationToast("👁️ Scent-Gaze Gestures ready. Wink right eye 3x to activate.");
          }
        }).catch(err => {
          console.warn('Failed to start gesture control background process:', err);
        });
      } else {
        updateNavCameraButton(false);
      }

    } catch (err) {
      console.error('Failed to initialize GestureControl:', err);
    }
  }

  // Run initialization after DOM loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGestureControl);
  } else {
    initGestureControl();
  }
})();
