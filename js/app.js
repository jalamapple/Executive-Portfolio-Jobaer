/* =========================================================================
   S M Jobaer Alam — Interactive Application Logic (js/app.js)
   ========================================================================= */

(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA || {};
  var toastTimer = null;

  function showToast(msg) {
    var toast = document.getElementById('toast-live');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2800);
  }

  function copyToClipboard(text, successMsg) {
    if (!text) return;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'Copied to clipboard!');
      }).catch(function () {
        fallbackCopyText(text, successMsg);
      });
    } else {
      fallbackCopyText(text, successMsg);
    }
  }

  function fallbackCopyText(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard!');
    } catch (e) {
      showToast('Copy failed — please select and copy manually.');
    }
    document.body.removeChild(ta);
  }

  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  /* =======================================================================
     LIQUID "FLOATING ON WATER" SMOOTH SCROLL ENGINE
     ======================================================================= */
  var activeScrollRaf = null;
  var cancelWheelGlide = null;

  function smoothScrollToY(targetY, duration) {
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    var destY = Math.max(0, Math.min(targetY, maxScroll));

    if (typeof cancelWheelGlide === 'function') cancelWheelGlide();

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, destY);
      return;
    }

    if (activeScrollRaf) {
      cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = null;
    }

    var startY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var distance = destY - startY;
    if (Math.abs(distance) < 2) {
      window.scrollTo(0, destY);
      return;
    }

    var animDuration = typeof duration === 'number'
      ? duration
      : Math.min(1350, Math.max(680, Math.abs(distance) * 0.42));
    var startTime = null;

    function easeInOutQuint(t) {
      return t < 0.5
        ? 16 * t * t * t * t * t
        : 1 - Math.pow(-2 * t + 2, 5) / 2;
    }

    function step(now) {
      if (startTime === null) startTime = now;
      var elapsed = now - startTime;
      var progress = Math.min(1, elapsed / animDuration);
      var eased = easeInOutQuint(progress);
      window.scrollTo(0, Math.round(startY + distance * eased));
      if (progress < 1) {
        activeScrollRaf = requestAnimationFrame(step);
      } else {
        activeScrollRaf = null;
      }
    }

    activeScrollRaf = requestAnimationFrame(step);
  }

  function smoothScrollToElement(targetEl, extraOffset) {
    if (!targetEl) return;
    var header = document.querySelector('.site-header');
    var headerH = header ? header.offsetHeight : 70;
    var offset = typeof extraOffset === 'number' ? extraOffset : 10;
    var targetY = targetEl.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - headerH - offset;
    smoothScrollToY(targetY);
  }

  function initLiquidWheelScroll() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ('ontouchstart' in window && navigator.maxTouchPoints > 0 && window.innerWidth < 1024) return;

    var currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var targetY = currentY;
    var isGliding = false;
    var wheelRaf = null;
    var lastFrameTime = null;

    cancelWheelGlide = function () {
      isGliding = false;
      if (wheelRaf) {
        cancelAnimationFrame(wheelRaf);
        wheelRaf = null;
      }
      lastFrameTime = null;
      currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
      targetY = currentY;
    };

    function hasScrollableParent(el) {
      while (el && el !== document.body && el !== document.documentElement) {
        if (el.classList && el.classList.contains('modal-backdrop')) return true;
        var tag = el.tagName;
        if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
        var style = window.getComputedStyle(el);
        var overflowY = style.overflowY;
        if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    }

    function glideStep(now) {
      if (!isGliding) return;
      if (lastFrameTime === null) lastFrameTime = now;
      var dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      var factor = 1 - Math.exp(-8.5 * dt);
      var diff = targetY - currentY;

      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo(0, Math.round(currentY));
        isGliding = false;
        wheelRaf = null;
        lastFrameTime = null;
        return;
      }

      currentY += diff * factor;
      window.scrollTo(0, Math.round(currentY));
      wheelRaf = requestAnimationFrame(glideStep);
    }

    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('.modal-backdrop.open')) return;
      if (hasScrollableParent(e.target)) return;

      e.preventDefault();

      if (activeScrollRaf) {
        cancelAnimationFrame(activeScrollRaf);
        activeScrollRaf = null;
      }

      var actualY = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (!isGliding) {
        currentY = actualY;
        targetY = actualY;
      }

      var delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.max(0, Math.min(maxScroll, targetY + delta * 1.15));

      if (!isGliding) {
        isGliding = true;
        lastFrameTime = null;
        wheelRaf = requestAnimationFrame(glideStep);
      }
    }, { passive: false });

    window.addEventListener('keydown', function (e) {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].indexOf(e.key) !== -1) {
        cancelWheelGlide();
      }
    }, { passive: true });

    window.addEventListener('touchstart', cancelWheelGlide, { passive: true });
    window.addEventListener('mousedown', function (e) {
      if (e.clientX >= document.documentElement.clientWidth - 20) cancelWheelGlide();
    }, { passive: true });
  }

  function initScrollChrome() {
    var progressBar = document.getElementById('scroll-progress-bar');
    var backToTopBtn = document.getElementById('back-to-top-btn');
    var scrollTicking = false;

    function updateScrollChrome() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct.toFixed(2) + '%';
      if (backToTopBtn) {
        if (scrollTop > 420) backToTopBtn.classList.add('visible');
        else backToTopBtn.classList.remove('visible');
      }
      scrollTicking = false;
    }

    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        requestAnimationFrame(updateScrollChrome);
        scrollTicking = true;
      }
    }, { passive: true });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        smoothScrollToY(0, 1050);
        if (window.history && window.history.replaceState && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
          try { window.history.replaceState(null, '', '/'); } catch (e) {}
        }
      });
    }

    updateScrollChrome();
  }

  function initTheme() {
    var html = document.documentElement;
    var btn = document.getElementById('theme-toggle-btn');
    var sun = document.getElementById('icon-sun');
    var moon = document.getElementById('icon-moon');

    function applyTheme(t) {
      html.setAttribute('data-theme', t);
      if (sun) sun.style.display = t === 'dark' ? 'block' : 'none';
      if (moon) moon.style.display = t === 'light' ? 'block' : 'none';
      try { localStorage.setItem('jobaer_theme', t); } catch (e) {}
    }

    var saved = 'dark';
    try { saved = localStorage.getItem('jobaer_theme') || 'dark'; } catch (e) {}
    applyTheme(saved);

    if (btn) {
      btn.addEventListener('click', function () {
        var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    }
  }

  function initNavigationAndScrollSpy() {
    var mobileBtn = document.getElementById('mobile-menu-btn');
    var mobileDrawer = document.getElementById('mobile-drawer');

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', function () {
        var open = mobileDrawer.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    var validSections = ['top', 'expertise', 'experience', 'case-studies', 'tools', 'learning', 'hire-me', 'about', 'faq', 'contact'];
    var menuSections = ['expertise', 'experience', 'case-studies', 'tools', 'learning', 'hire-me', 'about', 'faq', 'contact'];
    var navLinks = document.querySelectorAll('.nav-desktop a.js-nav-link, .mobile-nav-list a.js-nav-link');
    var activeSection = 'top';
    var manualLockUntil = 0;

    function syncUrlPath(sectionId) {
      if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
      var targetPath = (!sectionId || sectionId === 'top') ? '/' : '/' + sectionId;
      if (window.location.pathname !== targetPath && window.history && window.history.replaceState) {
        try { window.history.replaceState(null, '', targetPath); } catch (e) {}
      }
    }

    function setActiveNav(sectionId, shouldSyncUrl) {
      activeSection = sectionId;
      for (var i = 0; i < navLinks.length; i++) {
        var link = navLinks[i];
        var isMatch = link.getAttribute('data-section') === sectionId;
        link.classList.toggle('nav-active', isMatch);
        if (isMatch) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
      if (shouldSyncUrl) syncUrlPath(sectionId);
    }

    function navigateToSection(sectionId, instant) {
      var targetEl = document.getElementById(sectionId);
      if (!targetEl) return;
      manualLockUntil = Date.now() + 1150;
      setActiveNav(sectionId, true);

      if (instant) {
        var header = document.querySelector('.site-header');
        var headerH = header ? header.offsetHeight : 70;
        var y = targetEl.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - headerH - 10;
        window.scrollTo(0, Math.max(0, y));
      } else {
        smoothScrollToElement(targetEl);
      }

      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
      }
    }

    var allSectionTriggers = document.querySelectorAll('.js-nav-link[data-section]');
    for (var j = 0; j < allSectionTriggers.length; j++) {
      allSectionTriggers[j].addEventListener('click', function (e) {
        var sec = this.getAttribute('data-section');
        if (sec && document.getElementById(sec)) {
          e.preventDefault();
          var el = this;
          el.classList.remove('nav-just-clicked');
          void el.offsetWidth;
          el.classList.add('nav-just-clicked');
          navigateToSection(sec, false);
        }
      });
    }

    var spyTicking = false;
    function updateScrollSpy() {
      if (Date.now() < manualLockUntil) { spyTicking = false; return; }
      var scrollPos = window.scrollY + 150;
      var current = 'top';

      if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 40)) {
        current = 'contact';
      } else {
        for (var k = 0; k < menuSections.length; k++) {
          var secEl = document.getElementById(menuSections[k]);
          if (secEl && secEl.offsetTop <= scrollPos) current = menuSections[k];
        }
      }

      if (current !== activeSection) setActiveNav(current, true);
      spyTicking = false;
    }

    window.addEventListener('scroll', function () {
      if (!spyTicking) {
        requestAnimationFrame(updateScrollSpy);
        spyTicking = true;
      }
    }, { passive: true });

    var initialSlug = '';
    if (window.location.hash && window.location.hash.length > 1) {
      initialSlug = window.location.hash.replace('#', '').toLowerCase();
    } else if (window.location.pathname && window.location.pathname.length > 1) {
      initialSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    }

    if (initialSlug && validSections.indexOf(initialSlug) !== -1 && initialSlug !== 'top') {
      setTimeout(function () { navigateToSection(initialSlug, true); }, 60);
    } else {
      setActiveNav('top', false);
    }
  }

  function initSharePointLearningLinks() {
    var links = DATA.SHAREPOINT_LEARNING_LINKS || {};
    var cards = document.querySelectorAll('[data-sharepoint-topic]');
    for (var i = 0; i < cards.length; i++) {
      var key = cards[i].getAttribute('data-sharepoint-topic');
      if (key && links[key]) {
        cards[i].setAttribute('href', links[key]);
      }
    }
  }

  function initLiveClocks() {
    var elEt = document.getElementById('clock-et');
    var elEu = document.getElementById('clock-eu');
    var elDhaka = document.getElementById('clock-dhaka');
    if (!elEt && !elEu && !elDhaka) return;

    var dEt = document.getElementById('date-et');
    var dEu = document.getElementById('date-eu');
    var dDhaka = document.getElementById('date-dhaka');
    var badge = document.getElementById('us-overlap-badge');

    function fmtTime(date, tz) {
      try {
        return new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(date);
      } catch (e) { return date.toTimeString().slice(0, 8); }
    }

    function fmtDate(date, tz) {
      try {
        return new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' }).format(date);
      } catch (e) { return date.toDateString(); }
    }

    function tick() {
      var now = new Date();
      if (elEt) elEt.textContent = fmtTime(now, 'America/New_York');
      if (elEu) elEu.textContent = fmtTime(now, 'Europe/Berlin');
      if (elDhaka) elDhaka.textContent = fmtTime(now, 'Asia/Dhaka');
      if (dEt) dEt.textContent = fmtDate(now, 'America/New_York');
      if (dEu) dEu.textContent = fmtDate(now, 'Europe/Berlin');
      if (dDhaka) dDhaka.textContent = fmtDate(now, 'Asia/Dhaka');

      if (badge) {
        try {
          var etHour = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }).format(now), 10);
          var euHour = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', hour: 'numeric', hour12: false }).format(now), 10);
          if ((etHour >= 8 && etHour < 18) || (euHour >= 8 && euHour < 18)) {
            badge.textContent = 'Live Overlap Active';
          } else {
            badge.textContent = 'Overlap Ready';
          }
        } catch (e) { badge.textContent = 'Hours Ready'; }
      }
    }

    tick();
    setInterval(tick, 1000);
  }

  function initExperienceAccordion() {
    var timeline = document.getElementById('experience-timeline');
    var toggleAllBtn = document.getElementById('toggle-all-exp-btn');
    if (!timeline) return;

    timeline.addEventListener('click', function (e) {
      var btn = e.target.closest('.js-exp-toggle');
      if (!btn) return;
      var card = btn.closest('.exp-card');
      if (!card) return;
      var isOpen = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.textContent = isOpen ? 'Collapse Details' : 'Expand Details';
    });

    if (toggleAllBtn) {
      var allExpanded = false;
      toggleAllBtn.addEventListener('click', function () {
        allExpanded = !allExpanded;
        var cards = timeline.querySelectorAll('.exp-card');
        for (var i = 0; i < cards.length; i++) {
          cards[i].classList.toggle('expanded', allExpanded);
          var b = cards[i].querySelector('.js-exp-toggle');
          if (b) {
            b.setAttribute('aria-expanded', allExpanded ? 'true' : 'false');
            b.textContent = allExpanded ? 'Collapse Details' : 'Expand Details';
          }
        }
        toggleAllBtn.textContent = allExpanded ? 'Collapse All Roles' : 'Expand All Roles';
      });
    }
  }

  function initCaseStudies() {
    var tabs = document.getElementById('case-filter-tabs');
    var grid = document.getElementById('cases-grid');
    if (!grid) return;

    var CASE_STUDIES = DATA.CASE_STUDIES || {};
    var activeCaseTitle = '';

    if (tabs) {
      tabs.addEventListener('click', function (e) {
        var tab = e.target.closest('.filter-tab');
        if (!tab) return;
        var filter = tab.getAttribute('data-case-filter');
        var allTabs = tabs.querySelectorAll('.filter-tab');
        for (var i = 0; i < allTabs.length; i++) allTabs[i].classList.remove('active');
        tab.classList.add('active');

        var cards = grid.querySelectorAll('.case-card');
        for (var j = 0; j < cards.length; j++) {
          var cat = cards[j].getAttribute('data-category');
          cards[j].style.display = (filter === 'all' || cat === filter) ? 'flex' : 'none';
        }
      });
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.js-open-case');
      if (!btn) return;
      var id = btn.getAttribute('data-case-id');
      var data = CASE_STUDIES[id];
      if (!data) return;

      activeCaseTitle = data.title;
      document.getElementById('case-modal-badge').textContent = data.badge;
      document.getElementById('case-modal-title').textContent = data.title;
      document.getElementById('case-modal-challenge').textContent = data.challenge;
      document.getElementById('case-modal-outcome').textContent = data.outcome;

      var ul = document.getElementById('case-modal-solution');
      ul.innerHTML = '';
      for (var i = 0; i < data.solution.length; i++) {
        var li = document.createElement('li');
        li.textContent = data.solution[i];
        li.style.marginBottom = '6px';
        ul.appendChild(li);
      }
      openModal('case-modal');
    });

    var inquireBtn = document.getElementById('case-modal-inquire-btn');
    if (inquireBtn) {
      inquireBtn.addEventListener('click', function () {
        closeModal('case-modal');
        var typeSel = document.getElementById('contact-type');
        var msgBox = document.getElementById('contact-details');
        if (typeSel) {
          typeSel.value = 'Microsoft 365, Cloud & Security Consulting';
          typeSel.dispatchEvent(new Event('change'));
        }
        if (msgBox) {
          msgBox.value = 'Hello Jobaer,\n\nWe reviewed your case study "' + activeCaseTitle + '" and would like to discuss implementing a similar architecture in our environment.';
        }
        smoothScrollToElement(document.getElementById('contact'));
      });
    }
  }

  /* =======================================================================
     SAVE-AS FILE DOWNLOADER (1 Row x 3 Columns Free Tools + Dropdown)
     ======================================================================= */
  function openSaveLocationFallbackModal(resolvedUrl, fileName) {
    var modal = document.getElementById('save-location-modal');
    var nameEl = document.getElementById('save-loc-filename');
    var linkEl = document.getElementById('save-loc-direct-link');
    if (!modal || !linkEl) {
      var a = document.createElement('a');
      a.href = resolvedUrl;
      a.setAttribute('download', fileName || '');
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('Downloading ' + fileName + '...');
      return;
    }
    if (nameEl) nameEl.textContent = fileName;
    linkEl.href = resolvedUrl;
    linkEl.setAttribute('download', fileName);
    linkEl.onclick = function () {
      setTimeout(function () { closeModal('save-location-modal'); }, 250);
      showToast('Downloading ' + fileName + '...');
    };
    openModal('save-location-modal');
  }

  function downloadFileWithSavePrompt(rawUrl, fileName, typeDescription) {
    if (!rawUrl || !fileName) return;
    var resolvedUrl = rawUrl;
    if ((window.location.protocol === 'http:' || window.location.protocol === 'https:') && resolvedUrl.indexOf('http') !== 0 && resolvedUrl.charAt(0) !== '/') {
      resolvedUrl = '/' + resolvedUrl;
    }

    if (typeof window.showSaveFilePicker === 'function') {
      var ext = '.' + (fileName.split('.').pop() || 'zip').toLowerCase();
      window.showSaveFilePicker({
        suggestedName: fileName,
        types: [{ description: typeDescription || 'ZIP Archive', accept: { 'application/zip': [ext] } }]
      }).then(function (fileHandle) {
        showToast('Downloading ' + fileName + '...');
        return fetch(resolvedUrl, { cache: 'no-store' }).then(function (res) {
          if (!res.ok) throw new Error('HTTP_' + res.status);
          return res.blob().then(function (blob) {
            return fileHandle.createWritable().then(function (writable) {
              return writable.write(blob).then(function () { return writable.close(); });
            });
          });
        }).then(function () {
          showToast('Saved ' + fileName + ' to your chosen location!');
        });
      }).catch(function (err) {
        if (err && err.name === 'AbortError') {
          showToast('Save cancelled.');
          return;
        }
        if (err && String(err.message || '').indexOf('HTTP_') === 0) {
          showToast('File not uploaded yet: add ' + rawUrl + ' to your GitHub repo.');
          return;
        }
        openSaveLocationFallbackModal(resolvedUrl, fileName);
      });
      return;
    }

    openSaveLocationFallbackModal(resolvedUrl, fileName);
  }

  function initFreeToolsHub() {
    var grid = document.getElementById('tools-grid');
    if (!grid) return;

    var dropdownWrap = document.getElementById('tools-dropdown-wrap');
    var dropdownToggle = document.getElementById('tools-dropdown-toggle');
    var dropdownLabel = document.getElementById('tools-dropdown-label');
    var dropdownPanel = document.getElementById('tools-dropdown-panel');
    var dropdownGrid = document.getElementById('tools-dropdown-grid');
    var tabsWrap = document.getElementById('tools-filter-tabs');
    var customReqBtn = document.getElementById('tools-request-custom-btn');
    var FREE_TOOLS_CATALOG = DATA.FREE_TOOLS_CATALOG || [];

    var activeModalTool = null;
    var activeFilter = 'all';

    function getVisibleRowLimit() {
      var w = window.innerWidth || document.documentElement.clientWidth || 1200;
      if (w >= 1080) return 3;
      if (w >= 720) return 2;
      return 1;
    }

    function findToolById(id) {
      for (var i = 0; i < FREE_TOOLS_CATALOG.length; i++) {
        if (FREE_TOOLS_CATALOG[i].id === id) return FREE_TOOLS_CATALOG[i];
      }
      return null;
    }

    function handleToolDownload(tool) {
      if (!tool || !tool.downloadUrl) return;
      downloadFileWithSavePrompt(tool.downloadUrl, tool.fileName, 'ZIP Archive');
    }

    function prefillCustomToolInquiry(toolName) {
      var typeSel = document.getElementById('contact-type');
      var msgBox = document.getElementById('contact-details');
      if (typeSel) {
        typeSel.value = 'Custom Tool / PowerShell Automation';
        typeSel.dispatchEvent(new Event('change'));
      }
      if (msgBox) {
        msgBox.value = toolName
          ? 'Hello Jobaer,\n\nWe downloaded "' + toolName + '" from your Free Tools section and would like to discuss a custom enterprise version or tailored automation for our organization.'
          : 'Hello Jobaer,\n\nWe explored your Free Tools & Software section and would like to request a custom PowerShell / Microsoft 365 utility for our team.';
      }
      smoothScrollToElement(document.getElementById('contact'));
    }

    function openToolModal(tool, focusSha) {
      if (!tool) return;
      activeModalTool = tool;
      document.getElementById('tool-modal-cat').textContent = tool.categoryLabel;
      document.getElementById('tool-modal-ver').textContent = tool.version;
      document.getElementById('tool-modal-title').textContent = tool.name;
      document.getElementById('tool-modal-desc').textContent = tool.fullDesc;
      document.getElementById('tool-modal-req').textContent = tool.requirements;
      document.getElementById('tool-modal-pkg').textContent = tool.packageInfo;
      document.getElementById('tool-modal-usage').textContent = tool.usage;
      document.getElementById('tool-modal-sha').textContent = tool.sha256;

      var ul = document.getElementById('tool-modal-features');
      ul.innerHTML = '';
      for (var i = 0; i < tool.features.length; i++) {
        var li = document.createElement('li');
        li.textContent = tool.features[i];
        li.style.marginBottom = '6px';
        ul.appendChild(li);
      }

      openModal('tool-modal');
      if (focusSha) {
        var shaEl = document.getElementById('tool-modal-sha');
        if (shaEl && shaEl.scrollIntoView) shaEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    function createToolCard(tool) {
      var card = document.createElement('article');
      card.className = 'card tool-card';
      card.innerHTML =
        '<div>' +
          '<div class="tool-top">' +
            '<span class="case-badge">' + tool.categoryLabel + '</span>' +
            '<div class="tool-badges">' +
              '<span class="tool-free-pill">FREE</span>' +
              '<span class="tool-ver-pill">' + tool.version + '</span>' +
            '</div>' +
          '</div>' +
          '<h3 class="tool-title">' + tool.name + '</h3>' +
          '<p class="tool-desc">' + tool.shortDesc + '</p>' +
          '<div class="tool-meta-bar">' +
            '<span><strong>Size:</strong> ' + tool.packageInfo.split('•')[0].trim() + '</span>' +
            '<span><strong>License:</strong> ' + (tool.packageInfo.split('•')[1] || 'Freeware').trim() + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="tool-actions">' +
          '<button type="button" class="btn btn-emerald btn-sm btn-dl js-tool-dl" data-tool-id="' + tool.id + '">' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' +
            'Download Free' +
          '</button>' +
          '<button type="button" class="btn btn-secondary btn-sm js-tool-details" data-tool-id="' + tool.id + '">Details</button>' +
          '<button type="button" class="btn btn-secondary btn-sm js-tool-sha" data-tool-id="' + tool.id + '">SHA-256</button>' +
        '</div>';
      return card;
    }

    function renderTools(filter) {
      activeFilter = filter || 'all';
      var filtered = [];
      for (var i = 0; i < FREE_TOOLS_CATALOG.length; i++) {
        var t = FREE_TOOLS_CATALOG[i];
        if (activeFilter === 'all' || t.category === activeFilter) filtered.push(t);
      }

      var visibleLimit = getVisibleRowLimit();
      var primaryItems = filtered.slice(0, visibleLimit);
      var extraItems = filtered.slice(visibleLimit);

      grid.innerHTML = '';
      for (var j = 0; j < primaryItems.length; j++) {
        grid.appendChild(createToolCard(primaryItems[j]));
      }

      if (dropdownWrap && dropdownGrid && dropdownToggle && dropdownPanel && dropdownLabel) {
        dropdownGrid.innerHTML = '';
        if (extraItems.length > 0) {
          for (var k = 0; k < extraItems.length; k++) {
            dropdownGrid.appendChild(createToolCard(extraItems[k]));
          }
          var isOpen = dropdownToggle.getAttribute('aria-expanded') === 'true';
          dropdownWrap.style.display = 'flex';
          dropdownPanel.hidden = !isOpen;
          dropdownLabel.textContent = isOpen
            ? 'Hide Additional Tools & Software'
            : 'Show More Tools & Software (+' + extraItems.length + ' more)';
        } else {
          dropdownWrap.style.display = 'none';
          dropdownPanel.hidden = true;
          dropdownToggle.setAttribute('aria-expanded', 'false');
        }
      }
    }

    function handleGridClick(e) {
      var dlBtn = e.target.closest('.js-tool-dl');
      if (dlBtn) { handleToolDownload(findToolById(dlBtn.getAttribute('data-tool-id'))); return; }
      var detBtn = e.target.closest('.js-tool-details');
      if (detBtn) { openToolModal(findToolById(detBtn.getAttribute('data-tool-id')), false); return; }
      var shaBtn = e.target.closest('.js-tool-sha');
      if (shaBtn) { openToolModal(findToolById(shaBtn.getAttribute('data-tool-id')), true); }
    }

    grid.addEventListener('click', handleGridClick);
    if (dropdownGrid) dropdownGrid.addEventListener('click', handleGridClick);

    if (dropdownToggle && dropdownPanel && dropdownLabel) {
      dropdownToggle.addEventListener('click', function () {
        var nextOpen = dropdownToggle.getAttribute('aria-expanded') !== 'true';
        dropdownToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        dropdownPanel.hidden = !nextOpen;
        var count = dropdownGrid ? dropdownGrid.children.length : 0;
        dropdownLabel.textContent = nextOpen
          ? 'Hide Additional Tools & Software'
          : 'Show More Tools & Software (+' + count + ' more)';
      });
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { renderTools(activeFilter); }, 150);
    });

    if (tabsWrap) {
      tabsWrap.addEventListener('click', function (e) {
        var tab = e.target.closest('.filter-tab');
        if (!tab) return;
        var all = tabsWrap.querySelectorAll('.filter-tab');
        for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
        tab.classList.add('active');
        if (dropdownToggle && dropdownPanel) {
          dropdownToggle.setAttribute('aria-expanded', 'false');
          dropdownPanel.hidden = true;
        }
        renderTools(tab.getAttribute('data-tool-filter'));
      });
    }

    var modalDlBtn = document.getElementById('tool-modal-download-btn');
    if (modalDlBtn) modalDlBtn.addEventListener('click', function () { handleToolDownload(activeModalTool); });

    var modalCopySha = document.getElementById('tool-modal-copy-sha');
    if (modalCopySha) modalCopySha.addEventListener('click', function () {
      if (activeModalTool) copyToClipboard(activeModalTool.sha256, 'SHA-256 checksum copied!');
    });

    var modalCustomBtn = document.getElementById('tool-modal-custom-btn');
    if (modalCustomBtn) modalCustomBtn.addEventListener('click', function () {
      var name = activeModalTool ? activeModalTool.name : '';
      closeModal('tool-modal');
      prefillCustomToolInquiry(name);
    });

    if (customReqBtn) customReqBtn.addEventListener('click', function () { prefillCustomToolInquiry(''); });

    renderTools('all');
  }

  function initScopeBuilder() {
    var engWrap = document.getElementById('builder-engagement');
    var domWrap = document.getElementById('builder-domains');
    var timeWrap = document.getElementById('builder-timeline');
    var outBox = document.getElementById('builder-output-text');
    var loadBtn = document.getElementById('builder-load-form-btn');
    var waLink = document.getElementById('builder-wa-link');
    var copyBtn = document.getElementById('builder-copy-btn');
    if (!engWrap || !domWrap || !timeWrap || !outBox) return;

    function getSummary() {
      var engActive = engWrap.querySelector('.choice-chip.active');
      var timeActive = timeWrap.querySelector('.choice-chip.active');
      var domActives = domWrap.querySelectorAll('.choice-chip.active');

      var eng = engActive ? engActive.getAttribute('data-val') : 'USA / Canada / EU Remote Full-Time Role';
      var timeline = timeActive ? timeActive.getAttribute('data-val') : 'Immediate';
      var domains = [];
      for (var i = 0; i < domActives.length; i++) domains.push(domActives[i].getAttribute('data-val'));
      if (domains.length === 0) domains.push('Microsoft 365 & Cloud Security');

      var text = 'Hello Jobaer,\n\n' +
        'Engagement Model: ' + eng + '\n' +
        'Focus Areas: ' + domains.join(', ') + '\n' +
        'Target Timeline: ' + timeline + '\n\n' +
        'We would like to connect regarding next steps.';

      outBox.textContent = text;
      if (waLink) waLink.href = 'https://wa.me/8801712695028?text=' + encodeURIComponent(text);
      return { eng: eng, text: text };
    }

    engWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.choice-chip');
      if (!chip) return;
      var all = engWrap.querySelectorAll('.choice-chip');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      chip.classList.add('active');
      getSummary();
    });

    domWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.choice-chip');
      if (!chip) return;
      chip.classList.toggle('active');
      getSummary();
    });

    timeWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.choice-chip');
      if (!chip) return;
      var all = timeWrap.querySelectorAll('.choice-chip');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      chip.classList.add('active');
      getSummary();
    });

    if (loadBtn) {
      loadBtn.addEventListener('click', function () {
        var s = getSummary();
        var typeSel = document.getElementById('contact-type');
        var msgBox = document.getElementById('contact-details');
        if (typeSel) {
          if (s.eng.indexOf('On-Premises') !== -1) typeSel.value = 'USA / Canada / EU On-Premises / Relocation Role';
          else if (s.eng.indexOf('Project') !== -1 || s.eng.indexOf('Retainer') !== -1) typeSel.value = 'Freelance / Contract Project';
          else typeSel.value = 'USA / Canada / EU Remote Job Opportunity';
          typeSel.dispatchEvent(new Event('change'));
        }
        if (msgBox) msgBox.value = s.text;
        smoothScrollToElement(document.getElementById('contact'));
        showToast('Scope brief loaded into email form!');
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyToClipboard(getSummary().text, 'Scope brief copied to clipboard!');
      });
    }

    getSummary();
  }

  function initFAQ() {
    var list = document.getElementById('faq-list');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var q = e.target.closest('.faq-q');
      if (!q) return;
      var item = q.closest('.faq-item');
      if (!item) return;
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var typeSel = document.getElementById('contact-type');
    var chipsWrap = document.getElementById('prompt-chips-wrap');
    var msgBox = document.getElementById('contact-details');
    var toggleChecklistBtn = document.getElementById('toggle-checklist-btn');
    var feedback = document.getElementById('form-feedback');
    var fallbackBox = document.getElementById('fallback-delivery-box');
    var submitBtn = document.getElementById('contact-submit-btn');

    var EMAIL_CONFIG = DATA.EMAIL_CONFIG || {};
    var INQUIRY_SUGGESTIONS = DATA.INQUIRY_SUGGESTIONS || {};
    var M365_CHECKLIST_TEXT = DATA.M365_CHECKLIST_TEXT || '';

    function renderPromptChips() {
      if (!chipsWrap || !typeSel) return;
      var list = INQUIRY_SUGGESTIONS[typeSel.value] || [];
      chipsWrap.innerHTML = '';
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'prompt-chip' + (item.featured ? ' featured' : '');
        b.textContent = item.label;
        b.setAttribute('data-prompt-idx', String(i));
        chipsWrap.appendChild(b);
      }
    }

    if (typeSel) {
      typeSel.addEventListener('change', renderPromptChips);
      renderPromptChips();
    }

    if (chipsWrap && msgBox) {
      chipsWrap.addEventListener('click', function (e) {
        var chip = e.target.closest('.prompt-chip');
        if (!chip) return;
        var idx = parseInt(chip.getAttribute('data-prompt-idx'), 10);
        var list = INQUIRY_SUGGESTIONS[typeSel.value] || [];
        if (list[idx]) {
          msgBox.value = list[idx].text;
          msgBox.focus();
          showToast('Prompt inserted into message!');
        }
      });
    }

    if (toggleChecklistBtn && msgBox) {
      toggleChecklistBtn.addEventListener('click', function () {
        if (msgBox.value.indexOf('8-Point Microsoft 365') !== -1) {
          showToast('Checklist is already in your message.');
          return;
        }
        msgBox.value = (msgBox.value ? msgBox.value.trim() + '\n\n' : '') + M365_CHECKLIST_TEXT;
        msgBox.focus();
        showToast('8-Point M365 Audit Checklist inserted!');
      });
    }

    var platformBtns = document.querySelectorAll('.js-platform-btn');
    for (var p = 0; p < platformBtns.length; p++) {
      platformBtns[p].addEventListener('click', function () {
        var plat = this.getAttribute('data-platform');
        if (typeSel) {
          typeSel.value = 'Freelance / Contract Project';
          renderPromptChips();
        }
        if (msgBox) {
          msgBox.value = 'Hello Jobaer,\n\nWe would like to hire you via ' + plat + ' (or direct milestone agreement) for a Microsoft 365 / Azure / Cloud Security engagement. Please share your availability.';
        }
        smoothScrollToElement(form);
      });
    }

    function updateFallbackLinks(subject, body) {
      var to = EMAIL_CONFIG.recipientEmail || 'hello@jobaeralam.com';
      var encSub = encodeURIComponent(subject);
      var encBody = encodeURIComponent(body);

      var outlook = document.getElementById('fallback-outlook-link');
      var gmail = document.getElementById('fallback-gmail-link');
      var mailto = document.getElementById('fallback-mailto-link');
      var copyAll = document.getElementById('fallback-copy-all-btn');

      if (outlook) outlook.href = (EMAIL_CONFIG.outlookWebCompose || 'https://outlook.office.com/mail/deeplink/compose') + '?to=' + encodeURIComponent(to) + '&subject=' + encSub + '&body=' + encBody;
      if (gmail) gmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + encSub + '&body=' + encBody;
      if (mailto) mailto.href = 'mailto:' + to + '?subject=' + encSub + '&body=' + encBody;
      if (copyAll) {
        copyAll.onclick = function () {
          copyToClipboard('To: ' + to + '\nSubject: ' + subject + '\n\n' + body, 'Recipient, subject & message copied!');
        };
      }
      if (fallbackBox) fallbackBox.classList.add('show');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('contact-name').value || '').trim();
      var email = (document.getElementById('contact-email').value || '').trim();
      var org = (document.getElementById('contact-org').value || '').trim();
      var inqType = typeSel ? typeSel.value : 'Portfolio Inquiry';
      var message = (msgBox.value || '').trim();

      if (!name || !email || !message) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Please fill in your Name, Work Email, and Message details.';
        }
        return;
      }

      var subject = '[' + inqType + '] Inquiry from ' + name + (org ? ' (' + org + ')' : '');
      var fullBody = 'Name: ' + name + '\nEmail: ' + email + '\nOrganization: ' + (org || 'N/A') + '\nInquiry Type: ' + inqType + '\n\nMessage:\n' + message;

      updateFallbackLinks(subject, fullBody);

      var key = EMAIL_CONFIG.web3formsAccessKey || '';
      var isLocalOrUnconfigured = (window.location.protocol === 'file:') || !key || key === 'YOUR_WEB3FORMS_ACCESS_KEY';

      if (isLocalOrUnconfigured) {
        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = 'Your inquiry is formatted and ready below! Choose Outlook Web, Gmail Web, your Mail App, or Copy to send directly to hello@jobaeralam.com.';
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: subject,
          from_name: name,
          email: email,
          organization: org,
          inquiry_type: inqType,
          message: message
        })
      }).then(function (res) {
        return res.json();
      }).then(function (json) {
        if (json && json.success) {
          if (feedback) {
            feedback.className = 'form-feedback success';
            feedback.textContent = 'Thank you, ' + name + '! Your message has been delivered directly to hello@jobaeralam.com.';
          }
          form.reset();
          renderPromptChips();
        } else {
          throw new Error('Submission failed');
        }
      }).catch(function () {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Direct API delivery unavailable — use any of the pre-filled mail buttons below to send immediately.';
        }
      }).finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Email Inquiry';
        }
      });
    });
  }

  function initResumeHub() {
    var openBtns = document.querySelectorAll('.js-open-resume');
    for (var i = 0; i < openBtns.length; i++) {
      openBtns[i].addEventListener('click', function () {
        openModal('resume-modal');
      });
    }

    function triggerBlobDownload(blob, filename, toastMsg) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.setAttribute('download', filename);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
      showToast(toastMsg);
    }

    var printBtn = document.getElementById('resume-print-btn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    var dlDocBtn = document.getElementById('resume-dl-doc-btn');
    if (dlDocBtn) {
      dlDocBtn.addEventListener('click', function () {
        var area = document.getElementById('printable-resume-area');
        if (!area) return;
        var wordHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
          '<head><meta charset="utf-8"><title>S M Jobaer Alam - USA / Canada / EU Executive Resume</title>' +
          '<style>body{font-family:Calibri,Arial,sans-serif;color:#0F172A;line-height:1.45;font-size:10.5pt}' +
          'h2{font-size:18pt;margin:0 0 2pt;color:#0F172A}' +
          '.ats-sub{font-size:11pt;font-weight:bold;color:#0284C7;margin-bottom:6pt}' +
          '.ats-contact{font-size:9.5pt;color:#334155;margin-bottom:8pt}' +
          'h3{font-size:11pt;text-transform:uppercase;border-bottom:1pt solid #CBD5E1;padding-bottom:2pt;margin:12pt 0 6pt;color:#0F172A}' +
          'p{margin:0 0 6pt;text-align:justify}' +
          '.ats-skills-grid p{text-align:left;margin:0 0 4pt}' +
          '.ats-role-head{font-weight:bold;margin-top:6pt}' +
          '.ats-role-org{font-style:italic;color:#475569;margin-bottom:3pt}' +
          'ul{margin:2pt 0 8pt;padding-left:16pt}li{margin-bottom:3pt}</style></head>' +
          '<body>' + area.innerHTML + '</body></html>';
        triggerBlobDownload(new Blob(['\ufeff', wordHtml], { type: 'application/msword;charset=utf-8' }), 'S_M_Jobaer_Alam_USA_Canada_EU_Executive_Resume.doc', 'Downloading S_M_Jobaer_Alam_USA_Canada_EU_Executive_Resume.doc...');
      });
    }

    var dlHtmlBtn = document.getElementById('resume-dl-html-btn');
    if (dlHtmlBtn) {
      dlHtmlBtn.addEventListener('click', function () {
        var area = document.getElementById('printable-resume-area');
        if (!area) return;
        var standaloneStyles =
          '*{box-sizing:border-box}' +
          'body{font-family:"Segoe UI",Arial,Helvetica,sans-serif;max-width:880px;margin:24px auto;padding:0 22px 44px;color:#0F172A;background:#F8FAFC;line-height:1.52}' +
          '.print-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#0F172A;color:#F8FAFC;padding:12px 18px;border-radius:10px;margin-bottom:18px;font-size:0.86rem}' +
          '.print-bar button{background:#0284C7;color:#FFF;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer}' +
          '.ats-sheet{background:#FFFFFF;padding:34px 38px;border-radius:12px;border:1px solid #CBD5E1;box-shadow:0 8px 24px rgba(15,23,42,0.06)}' +
          '.ats-header-block{border-bottom:2.5px solid #0F172A;padding-bottom:14px;margin-bottom:16px}' +
          'h2{margin:0 0 4px;font-size:1.65rem;font-weight:800;letter-spacing:0.02em;color:#0F172A}' +
          '.ats-sub{color:#0284C7;font-weight:700;font-size:0.95rem;margin-bottom:6px}' +
          '.ats-contact{font-size:0.81rem;color:#334155;line-height:1.48}' +
          'h3{margin:18px 0 8px;font-size:0.88rem;font-weight:800;text-transform:uppercase;letter-spacing:0.09em;color:#0F172A;border-bottom:1.5px solid #CBD5E1;padding-bottom:4px;page-break-after:avoid;break-after:avoid}' +
          'p{margin:0 0 8px;font-size:0.85rem;color:#1E293B;text-align:justify}' +
          '.ats-skills-grid p{margin:0 0 5px;text-align:left}' +
          '.ats-list{margin:4px 0 10px;padding-left:18px;font-size:0.84rem;color:#1E293B}' +
          '.ats-list li{margin-bottom:4px;line-height:1.48;page-break-inside:avoid;break-inside:avoid}' +
          '.ats-role-block{margin-bottom:14px}' +
          '.ats-role-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;font-size:0.9rem;color:#0F172A;page-break-after:avoid;break-after:avoid}' +
          '.ats-role-head span{font-size:0.81rem;font-weight:700;color:#0284C7}' +
          '.ats-role-org{font-size:0.83rem;font-weight:700;font-style:italic;color:#475569;margin:1px 0 5px;page-break-after:avoid;break-after:avoid}' +
          '@media print{@page{size:auto;margin:12mm 14mm}.print-bar{display:none!important}html,body{height:auto!important;background:#FFF;margin:0;padding:0;max-width:100%}.ats-sheet{border:none;box-shadow:none;padding:0}}';

        var docHtml = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>S M Jobaer Alam - USA, Canada & EU Executive Resume</title>' +
          '<style>' + standaloneStyles + '</style></head><body>' +
          '<div class="print-bar"><span><strong>S M Jobaer Alam</strong> — Complete USA, Canada &amp; EU Executive Resume</span><button onclick="window.print()">Print / Save as PDF</button></div>' +
          area.innerHTML + '</body></html>';

        triggerBlobDownload(new Blob([docHtml], { type: 'text/html;charset=utf-8' }), 'S_M_Jobaer_Alam_USA_Canada_EU_Executive_Resume.html', 'Downloading S_M_Jobaer_Alam_USA_Canada_EU_Executive_Resume.html...');
      });
    }

    var dlTxtBtn = document.getElementById('resume-dl-txt-btn');
    if (dlTxtBtn) {
      dlTxtBtn.addEventListener('click', function () {
        triggerBlobDownload(new Blob([DATA.ATS_PLAIN_TEXT_RESUME || ''], { type: 'text/plain;charset=utf-8' }), 'S_M_Jobaer_Alam_USA_Canada_EU_ATS_Resume.txt', 'Downloading S_M_Jobaer_Alam_USA_Canada_EU_ATS_Resume.txt...');
      });
    }

    var copyBtn = document.getElementById('resume-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyToClipboard(DATA.ATS_PLAIN_TEXT_RESUME || '', 'Complete USA, Canada & EU ATS resume copied to clipboard!');
      });
    }
  }

  function initModals() {
    document.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('.js-close-modal');
      if (closeBtn) {
        closeModal(closeBtn.getAttribute('data-modal'));
        return;
      }
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var opens = document.querySelectorAll('.modal-backdrop.open');
        for (var i = 0; i < opens.length; i++) closeModal(opens[i].id);
      }
    });
  }

  function bootPortfolio() {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    var heroCopy = document.getElementById('hero-copy-email-btn');
    if (heroCopy) heroCopy.addEventListener('click', function () { copyToClipboard('hello@jobaeralam.com', 'Copied hello@jobaeralam.com!'); });

    var contactCopy = document.getElementById('contact-copy-email-btn');
    if (contactCopy) contactCopy.addEventListener('click', function () { copyToClipboard('hello@jobaeralam.com', 'Copied hello@jobaeralam.com!'); });

    var steps = [
      initTheme,
      initLiquidWheelScroll,
      initScrollChrome,
      initNavigationAndScrollSpy,
      initSharePointLearningLinks,
      initLiveClocks,
      initExperienceAccordion,
      initCaseStudies,
      initFreeToolsHub,
      initScopeBuilder,
      initFAQ,
      initContactForm,
      initResumeHub,
      initModals
    ];

    for (var i = 0; i < steps.length; i++) {
      try {
        steps[i]();
      } catch (err) {
        if (window.console && console.error) console.error('Portfolio init warning:', err);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPortfolio);
  } else {
    bootPortfolio();
  }
})();
