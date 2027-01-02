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

  // ---- Quick-Select Service -> Scroll to Fill-Up Form ----
  const serviceSelect = document.getElementById('enqService');
  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-select-service');
      if (serviceSelect && value) {
        const exists = Array.from(serviceSelect.options).some((o) => o.value === value);
        if (!exists) {
          const opt = new Option(value, value);
          serviceSelect.add(opt);
        }
        serviceSelect.value = value;
      }
      document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('enqName')?.focus({ preventScroll: true }), 550);
    });
  });

  // ---- File Upload Hint ----
  const fileInput = document.getElementById('enqFiles');
  const fileHint = document.getElementById('fileHint');
  fileInput?.addEventListener('change', () => {
    if (!fileHint) return;
    const count = fileInput.files?.length || 0;
    if (count === 0) {
      fileHint.textContent = 'Upload images, PDFs, or brand assets to include with your brief.';
    } else {
      const names = Array.from(fileInput.files).map((f) => f.name).join(', ');
      fileHint.textContent = `${count} file(s) attached: ${names}`;
    }
  });

  // ---- Fill-Up Form (Web3Forms + WhatsApp +91 8860423347) ----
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
    const service = document.getElementById('enqService')?.value || 'General Project';
    const message = document.getElementById('enqMessage')?.value.trim() || '';
    const files = fileInput?.files?.length
      ? Array.from(fileInput.files).map((f) => f.name).join(', ')
      : 'None';
    return `Hi Uday (klicksyte.in), I want to start work!\n\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email}\n• Website Type: ${service}\n• Design Thoughts: ${message}\n• Files: ${files}`;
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
      showStatus('error', 'Please fill in your name, phone, email, website type, and design thoughts.');
      return;
    }
    if (!policyOk) {
      showStatus('error', 'Please accept the Privacy Policy & Project Terms to continue.');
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
        showStatus('success', `Thank you, ${name}! Your project brief & files have been sent to ${CONTACT_EMAIL}. Opening WhatsApp (+91 8860423347) so we can start right away!`);
        enquiryForm.reset();
        if (fileHint) fileHint.textContent = 'Upload images, PDFs, or brand assets to include with your brief.';
        const cb = document.getElementById('enqPolicy');
        if (cb) cb.checked = true;
      } else {
        showStatus('error', data.message || 'Could not send email right now. Please click Send via WhatsApp (+91 8860423347).');
      }
    } catch {
      showStatus('error', 'Network error while submitting. Please send directly via WhatsApp (+91 8860423347).');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });

  // ---- Country Currency Switcher (USA | Canada | UK | Europe | Australia) ----
  const CURRENCY_TIERS = {
    USD: [
      { price: '$199 – $399',   market: 'Agency Rate: $450 – $750',   save: '✓ Safe · Save $250+' },
      { price: '$649 – $799',   market: 'Agency Rate: $1,100 – $1,500', save: '✓ Safe · Save $450+' },
      { price: '$699 – $1,099', market: 'Agency Rate: $1,350 – $1,950', save: '✓ Safe · Save $650+' },
      { price: '$899 – $1,299', market: 'Agency Rate: $1,650 – $2,400', save: '✓ Most Popular' },
      { price: '$1,199 – $1,799', market: 'Agency Rate: $2,200 – $3,200', save: '✓ Safe · Save $1,000+' }
    ],
    CAD: [
      { price: 'CA$285 – CA$575',   market: 'Agency Rate: CA$650 – CA$1,080',  save: '✓ Safe · Save CA$365+' },
      { price: 'CA$935 – CA$1,149', market: 'Agency Rate: CA$1,585 – CA$2,160', save: '✓ Safe · Save CA$650+' },
      { price: 'CA$999 – CA$1,579', market: 'Agency Rate: CA$1,945 – CA$2,810', save: '✓ Safe · Save CA$945+' },
      { price: 'CA$1,295 – CA$1,869', market: 'Agency Rate: CA$2,375 – CA$3,455', save: '✓ Most Popular' },
      { price: 'CA$1,725 – CA$2,589', market: 'Agency Rate: CA$3,165 – CA$4,610', save: '✓ Safe · Save CA$1,440+' }
    ],
    GBP: [
      { price: '£159 – £315',   market: 'Agency Rate: £355 – £595',   save: '✓ Safe · Save £195+' },
      { price: '£515 – £635',   market: 'Agency Rate: £870 – £1,185', save: '✓ Safe · Save £355+' },
      { price: '£549 – £869',   market: 'Agency Rate: £1,065 – £1,540', save: '✓ Safe · Save £515+' },
      { price: '£709 – £1,029', market: 'Agency Rate: £1,305 – £1,895', save: '✓ Most Popular' },
      { price: '£949 – £1,419', market: 'Agency Rate: £1,739 – £2,529', save: '✓ Safe · Save £790+' }
    ],
    EUR: [
      { price: '€189 – €379',   market: 'Agency Rate: €429 – €715',   save: '✓ Safe · Save €240+' },
      { price: '€615 – €759',   market: 'Agency Rate: €1,045 – €1,425', save: '✓ Safe · Save €430+' },
      { price: '€665 – €1,045', market: 'Agency Rate: €1,285 – €1,855', save: '✓ Safe · Save €620+' },
      { price: '€855 – €1,235', market: 'Agency Rate: €1,565 – €2,280', save: '✓ Most Popular' },
      { price: '€1,139 – €1,709', market: 'Agency Rate: €2,090 – €3,040', save: '✓ Safe · Save €950+' }
    ],
    AUD: [
      { price: 'A$305 – A$615',   market: 'Agency Rate: A$695 – A$1,155',  save: '✓ Safe · Save A$390+' },
      { price: 'A$999 – A$1,229', market: 'Agency Rate: A$1,695 – A$2,310', save: '✓ Safe · Save A$695+' },
      { price: 'A$1,075 – A$1,689', market: 'Agency Rate: A$2,079 – A$2,999', save: '✓ Safe · Save A$1,000+' },
      { price: 'A$1,385 – A$1,999', market: 'Agency Rate: A$2,540 – A$3,695', save: '✓ Most Popular' },
      { price: 'A$1,845 – A$2,769', market: 'Agency Rate: A$3,389 – A$4,929', save: '✓ Safe · Save A$1,540+' }
    ]
  };

  const currButtons = document.querySelectorAll('.curr-btn');
  const pkgCards = document.querySelectorAll('[data-pkg-index]');

  const applyCurrency = (code) => {
    const tiers = CURRENCY_TIERS[code] || CURRENCY_TIERS.USD;
    currButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.currency === code));
    pkgCards.forEach((card) => {
      const idx = Number(card.dataset.pkgIndex);
      const tier = tiers[idx];
      if (!tier) return;
      const priceEl = card.querySelector('[data-pkg-price]');
      const marketEl = card.querySelector('[data-pkg-market]');
      const saveEl = card.querySelector('[data-pkg-save]');
      if (priceEl) priceEl.textContent = tier.price;
      if (marketEl) marketEl.textContent = tier.market;
      if (saveEl) saveEl.textContent = tier.save;
      const btn = card.querySelector('.service-select-btn');
      const titleEl = card.querySelector('h3');
      if (btn && titleEl) {
        const num = String(idx + 1).padStart(2, '0');
        btn.setAttribute('data-select-service', `${num}. ${titleEl.textContent.trim()} (${tier.price})`);
      }
    });
  };

  currButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyCurrency(btn.dataset.currency));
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
