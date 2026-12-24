/* =========================================================
   GoodSites.in — Shared Main Script (assets/js/main.js)
   ========================================================= */

window.dataLayer = window.dataLayer || [];

function trackEvent(eventName, params) {
  var payload = Object.assign({ event: eventName }, params || {});
  window.dataLayer.push(payload);

  if (typeof fbq === 'function') {
    if (eventName === 'lead_form_submit') {
      fbq('track', 'Lead', params || {});
    } else {
      fbq('trackCustom', eventName, params || {});
    }
  }
}

function selectPricingService(serviceName) {
  var selectEl = document.getElementById('enquiry-service');
  if (selectEl) {
    selectEl.value = serviceName;
  }
}

(function initThemeToggle() {
  var toggleBtn = document.getElementById('themeToggle');
  var htmlEl = document.documentElement;
  var themeIcon = document.getElementById('themeIcon');

  function updateIcon(isDark) {
    if (!themeIcon) return;
    if (isDark) {
      themeIcon.innerHTML = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>';
    } else {
      themeIcon.innerHTML = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>';
    }
  }

  try {
    var savedTheme = localStorage.getItem('goodsites-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      htmlEl.setAttribute('data-theme', savedTheme);
      updateIcon(savedTheme === 'dark');
    }
  } catch (e) {}

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
      var nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', nextTheme);
      updateIcon(nextTheme === 'dark');
      try {
        localStorage.setItem('goodsites-theme', nextTheme);
      } catch (e) {}
    });
  }
})();

(function initHeroGlow() {
  var hero = document.querySelector('.hero-section');
  var orb = document.querySelector('.hero-glow-orb');
  if (!hero || !orb) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

  if (prefersReducedMotion || isTouch) {
    orb.style.transform = 'translate3d(240px, 180px, 0) scale(1)';
    orb.style.opacity = '0.75';
    return;
  }

  var rect = hero.getBoundingClientRect();
  var targetX = rect.width * 0.32;
  var targetY = rect.height * 0.42;
  var currentX = targetX;
  var currentY = targetY;
  var isPressed = false;
  var targetScale = 1.0;
  var currentScale = 1.0;
  var targetOpacity = 0.85;
  var currentOpacity = 0.85;
  var idleTimer = null;
  var isIdle = false;

  hero.addEventListener('mousemove', function (e) {
    rect = hero.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;

    if (isIdle) {
      isIdle = false;
      targetOpacity = isPressed ? 1.2 : 0.85;
    }

    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      isIdle = true;
      targetOpacity = 0.55;
    }, 2200);
  }, { passive: true });

  hero.addEventListener('mousedown', function (e) {
    if (e.button === 0) {
      isPressed = true;
      targetScale = 1.18;
      targetOpacity = 1.25;
    }
  });

  window.addEventListener('mouseup', function () {
    isPressed = false;
    targetScale = 1.0;
    targetOpacity = isIdle ? 0.55 : 0.85;
  });

  hero.addEventListener('mouseleave', function () {
    rect = hero.getBoundingClientRect();
    targetX = rect.width * 0.32;
    targetY = rect.height * 0.42;
    targetScale = 1.0;
    targetOpacity = 0.65;
    isPressed = false;
  });

  function loop() {
    currentX += (targetX - currentX) * 0.085;
    currentY += (targetY - currentY) * 0.085;
    currentScale += (targetScale - currentScale) * 0.1;
    currentOpacity += (targetOpacity - currentOpacity) * 0.1;

    orb.style.transform =
      'translate3d(' + currentX.toFixed(1) + 'px, ' + currentY.toFixed(1) + 'px, 0) scale(' + currentScale.toFixed(3) + ')';
    orb.style.opacity = currentOpacity.toFixed(3);

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  window.addEventListener('resize', function () {
    rect = hero.getBoundingClientRect();
  }, { passive: true });
})();

(function initTypewriter() {
  var el = document.getElementById('heroTypewriterText');
  if (!el) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  var phrases = [
    'High-Converting Websites, Meta Ads & SEO for Growing Brands',
    'Top-Rated Digital Marketing & Web Development Agency in Delhi',
    'We Build High-Converting Websites & Run Profitable Meta Ads',
    'Digital Marketing Agency That Turns Clicks Into Real Customers',
    'Scale Your Business Faster with Data-Driven SEO & Paid Ads',
    'Full-Service Digital Marketing, SEO & AI Content Agency',
    'Modern Web Design & Digital Marketing Solutions by GoodSites.in',
    'Your Growth Partner in Digital Marketing & Web Development'
  ];

  var phraseIndex = 0;
  var charIndex = phrases[0].length;
  var isDeleting = true;

  function tick() {
    var currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = currentPhrase.substring(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 35);
    } else {
      charIndex++;
      el.textContent = currentPhrase.substring(0, charIndex);
      if (charIndex >= currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 65);
    }
  }

  setTimeout(tick, 2000);
})();

(function initFaqAccordion() {
  var buttons = document.querySelectorAll('.faq-question');
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.getAttribute('data-open') === 'true';

      document.querySelectorAll('.faq-item').forEach(function (other) {
        other.setAttribute('data-open', 'false');
        var otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

(function initGoogleSheetsEnquiryForm() {
  var GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwwm42LMyRY2lzMG7OmstezrK9gnr5qrf47VLTfQvHiKoOk0I_ZPMBh4N2BCYURNv_DCg/exec';

  function escapeSheetFormula(val) {
    return /^[+=@-]/.test(val) ? "'" + val : val;
  }

  function generateLeadId() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    var rand = Math.floor(1000 + Math.random() * 9000);
    return 'GS-' + y + m + d + '-' + rand;
  }

  var formEl = document.getElementById('contactLeadForm');
  var statusEl = document.getElementById('contactFormStatus');
  if (!formEl) return;

  formEl.addEventListener('submit', async function (e) {
    e.preventDefault();
    var submitBtn = formEl.querySelector('button[type="submit"]');
    var originalBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.75';
    submitBtn.textContent = 'Sending...';
    if (statusEl) {
      statusEl.className = 'form-status';
      statusEl.textContent = '';
    }

    var urlParams = new URLSearchParams(window.location.search);
    var serviceVal = document.getElementById('enquiry-service').value;
    var budgetVal = document.getElementById('enquiry-budget').value || 'Not Sure Yet';

    var payload = {
      submissionDate: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      leadId: generateLeadId(),
      name: document.getElementById('enquiry-name').value.trim(),
      phone: escapeSheetFormula(document.getElementById('enquiry-phone').value.trim()),
      email: document.getElementById('enquiry-email').value.trim(),
      business: document.getElementById('enquiry-business').value.trim(),
      service: serviceVal,
      budget: budgetVal,
      leadSource: 'Website Form',
      campaign: urlParams.get('utm_campaign') || 'Direct / Organic',
      leadStatus: 'New',
      followUpDate: '',
      appointment: '',
      finalOutcome: ''
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      trackEvent('lead_form_submit', { service: serviceVal, budget: budgetVal });
      window.location.href = 'thank-you.html';
    } catch (err) {
      console.error('Submission error:', err);
      if (statusEl) {
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Could not submit right now. Please WhatsApp us at +91 9718392257 or email hello@goodsites.in.';
      }
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.innerHTML = originalBtnHtml;
    }
  });
})();
