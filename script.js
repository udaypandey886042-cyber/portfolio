/* =====================================================================
   klicksyte.in — Interactive Portfolio Engine
   Scroll-Scrubbed 96-Frame Hero · 3D Auto-Spinning Card · Web3Forms
   ===================================================================== */

(() => {
  'use strict';

  // ---- Configuration ----
  const FRAME_COUNT = 96;
  const FRAME_PATH = (i) => `assets/frames/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
  const WHATSAPP_NUMBER = '918860423347';
  const CONTACT_EMAIL = 'klicksyte.in@gmail.com';
  // Paste your real Web3Forms Access Key from https://web3forms.com/ (for klicksyte.in@gmail.com)
  const WEB3FORMS_ACCESS_KEY = 'dc54d605-4b15-4e91-a461-ad18f4592021';

  // ---- Year ----
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Custom Smooth Round Cursor ----
  const cursorRing = document.getElementById('cursorRing');
  const cursorDot = document.getElementById('cursorDot');
  const cursorText = document.getElementById('cursorText');

  if (cursorRing && cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let visible = false;

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      if (!visible) {
        visible = true;
        cursorRing.style.opacity = '1';
        cursorDot.style.opacity = '1';
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      visible = false;
      cursorRing.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });

    const tickCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    const interactiveSelector = '[data-cursor], a, button, input, select, textarea';
    document.addEventListener('pointerover', (e) => {
      const target = e.target.closest(interactiveSelector);
      if (target) {
        const label = target.getAttribute('data-cursor') || '';
        cursorRing.classList.add('active');
        cursorText.textContent = label || 'CLICK';
      }
    });
    document.addEventListener('pointerout', (e) => {
      const target = e.target.closest(interactiveSelector);
      if (target && (!e.relatedTarget || !e.relatedTarget.closest(interactiveSelector))) {
        cursorRing.classList.remove('active');
        cursorText.textContent = '';
      }
    });
  }

  // ---- Header, Scroll Progress & Mobile Menu ----
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Active Nav Highlighting ----
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = ['home', 'services', 'work']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateScrollUI = () => {
    const sy = window.scrollY;
    header?.classList.toggle('scrolled', sy > 30);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (sy / maxScroll) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let activeId = 'home';
    for (const sec of observedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.35) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === activeId);
    });
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // ---- 96-Frame Scroll-Scrubbed Hero Canvas ----
  const heroSection = document.getElementById('home');
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const frameLoader = document.getElementById('frameLoader');
  const frameLoaderText = document.getElementById('frameLoaderText');
  const frameLabel = document.getElementById('frameLabel');
  const frameProgressFill = document.getElementById('frameProgressFill');

  if (heroSection && canvas && ctx) {
    const images = new Array(FRAME_COUNT);
    let loadedCount = 0;
    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawn = -1;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawn = -1;
      drawFrame(Math.round(currentFrame));
    };

    const drawFrame = (index) => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      let img = images[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) {
        // Fallback to nearest loaded frame so scrubbing never flickers blank
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prev = images[clamped - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) { img = prev; break; }
          const next = images[clamped + offset];
          if (next && next.complete && next.naturalWidth > 0) { img = next; break; }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = window.innerWidth;
      const ch = window.innerHeight;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
      lastDrawn = clamped;
    };

    const updateTargetFromScroll = () => {
      const rect = heroSection.getBoundingClientRect();
      const scrollable = Math.max(1, heroSection.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      targetFrame = progress * (FRAME_COUNT - 1);

      const displayIndex = Math.round(targetFrame) + 1;
      if (frameLabel) frameLabel.textContent = `${String(displayIndex).padStart(2, '0')} / ${FRAME_COUNT}`;
      if (frameProgressFill) frameProgressFill.style.width = `${Math.max(1, progress * 100)}%`;
    };

    const animateFrames = () => {
      currentFrame += (targetFrame - currentFrame) * 0.14;
      const rounded = Math.round(currentFrame);
      if (rounded !== lastDrawn) {
        drawFrame(rounded);
      }
      requestAnimationFrame(animateFrames);
    };

    // Preload all 96 frames (frame 1 first for instant display)
    const preloadFrame = (i) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = FRAME_PATH(i + 1);
      img.onload = () => {
        loadedCount++;
        const pct = Math.round((loadedCount / FRAME_COUNT) * 100);
        if (frameLoaderText) frameLoaderText.textContent = `Loading frames ${pct}%`;
        if (i === 0) drawFrame(0);
        if (loadedCount >= FRAME_COUNT && frameLoader) {
          frameLoader.classList.add('hidden');
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= FRAME_COUNT && frameLoader) {
          frameLoader.classList.add('hidden');
        }
      };
      images[i] = img;
    };

    resizeCanvas();
    preloadFrame(0);
    for (let i = 1; i < FRAME_COUNT; i++) {
      preloadFrame(i);
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    updateTargetFromScroll();
    requestAnimationFrame(animateFrames);
  }

  // ---- 3D Auto-Rotating Founder Master Card ----
  const cardStage = document.getElementById('cardStage');
  const masterCard = document.getElementById('masterCard');
  const cardHint = document.getElementById('cardHint');

  if (cardStage && masterCard) {
    let angleY = 0;
    let tiltX = 0;
    let isHovered = false;
    let isDragging = false;
    let isTapPaused = false;
    let tapResumeTimer = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartAngle = 0;
    let movedDuringPointer = false;
    let lastTime = performance.now();

    const AUTO_SPIN_SPEED = 24; // degrees per second (smooth, slow 360° Y-axis loop)

    const setHintState = (paused, text) => {
      if (!cardHint) return;
      cardHint.classList.toggle('paused', paused);
      const span = cardHint.querySelector('span');
      if (span) span.textContent = text;
    };

    const tickCard = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const paused = isHovered || isDragging || isTapPaused;
      if (!paused) {
        angleY = (angleY + AUTO_SPIN_SPEED * dt) % 360;
        tiltX += (0 - tiltX) * 0.08;
      }

      masterCard.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${angleY.toFixed(2)}deg)`;
      requestAnimationFrame(tickCard);
    };
    requestAnimationFrame(tickCard);

    cardStage.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        isHovered = true;
        setHintState(true, 'Paused · Drag horizontally to rotate');
      }
    });

    cardStage.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        isHovered = false;
        isDragging = false;
        if (!isTapPaused) setHintState(false, 'Auto-spinning 360° · Hover or drag to pause');
      }
    });

    cardStage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      movedDuringPointer = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartAngle = angleY;
      clearTimeout(tapResumeTimer);
      setHintState(true, 'Inspecting · Release to keep viewing');
      cardStage.setPointerCapture?.(e.pointerId);
    });

    cardStage.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedDuringPointer = true;
      angleY = dragStartAngle + dx * 0.65;
      tiltX = Math.max(-18, Math.min(18, -dy * 0.25));
    });

    const endPointer = (e) => {
      if (!isDragging) return;
      isDragging = false;
      cardStage.releasePointerCapture?.(e.pointerId);

      // Tap toggle pause for touch/click inspection
      if (!movedDuringPointer) {
        isTapPaused = !isTapPaused;
        if (isTapPaused) {
          setHintState(true, 'Paused · Tap again to resume spin');
          tapResumeTimer = setTimeout(() => {
            isTapPaused = false;
            if (!isHovered) setHintState(false, 'Auto-spinning 360° · Hover or drag to pause');
          }, 8000);
        } else {
          setHintState(false, 'Auto-spinning 360° · Hover or drag to pause');
        }
      } else if (!isHovered) {
        isTapPaused = true;
        setHintState(true, 'Paused · Tap to resume spin');
        tapResumeTimer = setTimeout(() => {
          isTapPaused = false;
          if (!isHovered) setHintState(false, 'Auto-spinning 360° · Hover or drag to pause');
        }, 5000);
      }
    };

    cardStage.addEventListener('pointerup', endPointer);
    cardStage.addEventListener('pointercancel', endPointer);
  }

  // ---- Project Multi-Photo Switchers & Lightbox ----
  document.querySelectorAll('[data-thumbs]').forEach((thumbBar) => {
    const projectKey = thumbBar.dataset.thumbs;
    const stage = document.querySelector(`[data-project="${projectKey}"]`);
    if (!stage) return;
    const imgs = stage.querySelectorAll('.project-img');
    const buttons = thumbBar.querySelectorAll('.thumb');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.target);
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        imgs.forEach((im) => im.classList.toggle('active', Number(im.dataset.index) === idx));
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.project-img').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ---- Privacy Policy & Project Terms Modal ----
  const policyModal = document.getElementById('policyModal');
  const closePolicyBtn = document.getElementById('closePolicyBtn');
  const acceptPolicyBtn = document.getElementById('acceptPolicyBtn');

  const openPolicy = () => {
    if (!policyModal) return;
    policyModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closePolicy = () => {
    if (!policyModal) return;
    policyModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-policy]').forEach((btn) => {
    btn.addEventListener('click', openPolicy);
  });
  closePolicyBtn?.addEventListener('click', closePolicy);
  acceptPolicyBtn?.addEventListener('click', () => {
    const cb = document.getElementById('enqPolicy');
    if (cb) cb.checked = true;
    closePolicy();
  });
  policyModal?.addEventListener('click', (e) => {
    if (e.target === policyModal) closePolicy();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePolicy();
      closeLightbox();
    }
  });

  // ---- Quick-Select Service -> Scroll to Enquiry ----
  const serviceSelect = document.getElementById('enqService');
  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-select-service');
      if (serviceSelect && value) serviceSelect.value = value;
      document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('enqName')?.focus({ preventScroll: true }), 550);
    });
  });

  // ---- Enquiry Form (Web3Forms + WhatsApp) ----
  const enquiryForm = document.getElementById('enquiryForm');
  const web3Input = document.getElementById('web3AccessKey');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  const whatsappSendBtn = document.getElementById('whatsappSendBtn');

  if (web3Input) web3Input.value = WEB3FORMS_ACCESS_KEY;

  const showStatus = (type, msg) => {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = msg;
  };

  const buildWhatsAppMessage = () => {
    const name = document.getElementById('enqName')?.value.trim() || '';
    const phone = document.getElementById('enqPhone')?.value.trim() || '';
    const email = document.getElementById('enqEmail')?.value.trim() || '';
    const service = document.getElementById('enqService')?.value || 'General Enquiry';
    const message = document.getElementById('enqMessage')?.value.trim() || '';
    return `Hi Uday (klicksyte.in), I want to start a project!\n\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email}\n• Package: ${service}\n• Details: ${message}`;
  };

  whatsappSendBtn?.addEventListener('click', () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    window.open(url, '_blank', 'noopener');
  });

  enquiryForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('enqName')?.value.trim();
    const phone = document.getElementById('enqPhone')?.value.trim();
    const email = document.getElementById('enqEmail')?.value.trim();
    const service = document.getElementById('enqService')?.value;
    const message = document.getElementById('enqMessage')?.value.trim();
    const policyOk = document.getElementById('enqPolicy')?.checked;

    if (!name || !phone || !email || !service || !message) {
      showStatus('error', 'Please fill in all required fields before sending your enquiry.');
      return;
    }
    if (!policyOk) {
      showStatus('error', 'Please accept the Privacy Policy & Project Terms to continue.');
      return;
    }

    // If Web3Forms key is not configured yet, guide gracefully & offer instant WhatsApp/email
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('New Enquiry — ' + service)}&body=${encodeURIComponent(buildWhatsAppMessage())}`;
      showStatus(
        'info',
        'Web3Forms key is ready to activate: paste your free access key from web3forms.com into script.js (WEB3FORMS_ACCESS_KEY). Opening WhatsApp/Email fallback now…'
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage())}`, '_blank', 'noopener');
      setTimeout(() => { window.location.href = mailto; }, 500);
      return;
    }

    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending…</span>';

    try {
      const formData = new FormData(enquiryForm);
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showStatus('success', `Thank you, ${name}! Your enquiry has been sent to ${CONTACT_EMAIL}. Uday will reach out shortly.`);
        enquiryForm.reset();
        const cb = document.getElementById('enqPolicy');
        if (cb) cb.checked = true;
      } else {
        showStatus('error', data.message || 'Could not send enquiry right now. Please try WhatsApp below.');
      }
    } catch {
      showStatus('error', 'Network error while submitting. Please send directly via WhatsApp (+91 8860423347).');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });

  // ---- Scroll Reveal Observer ----
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }
})();
