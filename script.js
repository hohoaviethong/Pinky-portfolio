/* ==========================================================
   HO HOA VIET HONG — QA PORTFOLIO — SCRIPT
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navCta = document.querySelector('.nav-cta');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navCta.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navCta.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('[data-nav]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => navObserver.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i % 6, 5) * 0.06 + 's';
      revealObserver.observe(el);
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 600);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Project accordions ---------- */
  const openBodies = new Set();

  function setBodyHeight(body) {
    body.style.maxHeight = body.scrollHeight + 'px';
  }

  document.querySelectorAll('[data-toggle]').forEach(btn => {
    const card = btn.closest('.project-card');
    const body = card.querySelector('[data-body]');

    btn.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen);

      if (isOpen) {
        setBodyHeight(body);
        openBodies.add(body);
      } else {
        body.style.maxHeight = '0px';
        openBodies.delete(body);
      }
    });
  });

  // Keep open accordions correctly sized if the window is resized
  window.addEventListener('resize', () => {
    openBodies.forEach(setBodyHeight);
  });

  /* ---------- Copy to clipboard ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
  }

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast('Copied "' + value + '" to clipboard');
      } catch (err) {
        showToast('Could not copy — please copy manually');
      }
    });
  });

  /* ---------- Hero test console animation ---------- */
  const consoleEl = document.getElementById('testConsole');
  const consoleLines = document.querySelectorAll('#consoleBody [data-line]');
  const consoleBar = document.getElementById('consoleBar');
  const consoleSummary = document.getElementById('consoleSummary');

  function runConsole() {
    if (prefersReducedMotion) {
      consoleLines.forEach(line => line.classList.add('is-visible'));
      consoleBar.style.width = '100%';
      consoleSummary.textContent = `${consoleLines.length} passed · 0 failed`;
      consoleSummary.classList.add('is-done');
      return;
    }

    let delay = 250;
    consoleLines.forEach((line, i) => {
      setTimeout(() => {
        line.classList.add('is-visible');
        consoleBar.style.width = Math.round(((i + 1) / consoleLines.length) * 100) + '%';
        if (i === consoleLines.length - 1) {
          setTimeout(() => {
            consoleSummary.textContent = `${consoleLines.length} passed · 0 failed · run time 1.4s`;
            consoleSummary.classList.add('is-done');
          }, 350);
        }
      }, delay);
      delay += 320;
    });
  }

  // Run once, when the hero panel scrolls into view (or immediately if already visible)
  let hasRun = false;
  const consoleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasRun) {
        hasRun = true;
        runConsole();
        consoleObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  if (consoleEl) consoleObserver.observe(consoleEl);

  /* ---------- Generic overlay helpers (modal + lightbox) ---------- */
  let lastFocusedEl = null;
  let openOverlayCount = 0;

  function lockScroll() {
    openOverlayCount++;
    document.body.style.overflow = 'hidden';
  }
  function unlockScroll() {
    openOverlayCount = Math.max(0, openOverlayCount - 1);
    if (openOverlayCount === 0) document.body.style.overflow = '';
  }

  function openOverlay(overlay, focusTarget) {
    lastFocusedEl = document.activeElement;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    const mainEl = document.getElementById('top');
    if (mainEl) mainEl.setAttribute('aria-hidden', 'true');
    lockScroll();
    if (focusTarget) focusTarget.focus();
  }

  function closeOverlay(overlay) {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    if (openOverlayCount <= 1) {
      const mainEl = document.getElementById('top');
      if (mainEl) mainEl.removeAttribute('aria-hidden');
    }
    unlockScroll();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  /* ---------- Test Plan modal ---------- */
  const testPlanModal = document.getElementById('testPlanModal');
  const openTestPlanBtn = document.getElementById('openTestPlanModal');
  const closeTestPlanBtn = document.getElementById('closeTestPlanModal');

  if (testPlanModal && openTestPlanBtn) {
    openTestPlanBtn.addEventListener('click', () => openOverlay(testPlanModal, closeTestPlanBtn));
    closeTestPlanBtn.addEventListener('click', () => closeOverlay(testPlanModal));
    testPlanModal.addEventListener('click', (e) => {
      if (e.target === testPlanModal) closeOverlay(testPlanModal);
    });
  }

  /* ---------- Lightbox for Jira screenshots ---------- */
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeLightboxBtn = document.getElementById('closeLightbox');

  document.querySelectorAll('[data-lightbox]').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-lightbox');
      const imgEl = btn.querySelector('img');
      lightboxImg.src = src;
      lightboxImg.alt = imgEl ? imgEl.alt : '';
      openOverlay(lightboxOverlay, closeLightboxBtn);
    });
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => closeOverlay(lightboxOverlay));
  }
  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay) closeOverlay(lightboxOverlay);
    });
  }

  /* ---------- Shared: close any open overlay on Escape, trap focus while open ---------- */
  function getFocusable(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null);
  }

  document.addEventListener('keydown', (e) => {
    const openModal = testPlanModal && testPlanModal.classList.contains('is-open') ? testPlanModal : null;
    const openLightbox = lightboxOverlay && lightboxOverlay.classList.contains('is-open') ? lightboxOverlay : null;
    const activeOverlay = openModal || openLightbox;
    if (!activeOverlay) return;

    if (e.key === 'Escape') {
      closeOverlay(activeOverlay);
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusable(activeOverlay);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

});


/* ==========================================================
   INTERACTIVE QA FILTERS (TEST CASES & BUG REPORTS)
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Test Cases Filtering
  const tcFilterBtns = document.querySelectorAll('[data-tc-filter]');
  const tcRows = document.querySelectorAll('.sheet-table tbody tr');

  tcFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tcFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-tc-filter');

      tcRows.forEach(row => {
        const statusSpan = row.querySelector('.status');
        const statusText = statusSpan ? statusSpan.textContent.trim().toLowerCase() : '';
        if (filter === 'all' || statusText === filter) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  // Bug Reports Filtering
  const bugFilterBtns = document.querySelectorAll('[data-bug-filter]');
  const bugCards = document.querySelectorAll('.bug-card');

  bugFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      bugFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-bug-filter');

      bugCards.forEach(card => {
        const sevTag = card.querySelector('.bug-sev');
        const sevText = sevTag ? sevTag.textContent.trim().toLowerCase() : '';
        if (filter === 'all' || sevText.includes(filter)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

