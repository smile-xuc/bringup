/* Bringup homepage draft — menu, preview tabs, click-to-copy, section nav */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var menuButton = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('site-nav');
  function closeMenu(returnFocus) {
    if (!menuButton || !mobileNav) return;
    mobileNav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '打开导航');
    if (returnFocus) menuButton.focus();
  }
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', function () {
      var open = menuButton.getAttribute('aria-expanded') !== 'true';
      mobileNav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.site-header') && !e.target.closest('#site-nav')) closeMenu(false);
    });
    var wide = window.matchMedia('(min-width: 1000px)');
    if (wide.addEventListener) wide.addEventListener('change', function () { closeMenu(false); });
  }

  var tabs = Array.from(document.querySelectorAll('[data-preview-tab]'));
  var panels = Array.from(document.querySelectorAll('[data-preview-panel]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach(function (p) {
      var show = p.id === tab.getAttribute('aria-controls');
      p.hidden = !show;
      if (show && !reduceMotion.matches && p.animate) {
        p.animate(
          [{ opacity: 0.2, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 220, easing: 'ease-out' }
        );
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next;
      if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault();
      selectTab(tabs[next], true);
    });
  });

  document.querySelectorAll('[data-copy]:not([data-copy-command])').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      var text = btn.getAttribute('data-copy') || '';
      var label = btn.querySelector('.cmd-c');
      var prev = label ? label.textContent : '';
      btn.disabled = true;
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
        await navigator.clipboard.writeText(text);
        btn.classList.add('is-copied');
        if (label) label.textContent = 'copied';
        window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = prev || 'copy';
        }, 1600);
      } catch (err) {
        if (label) label.textContent = 'select';
        var range = document.createRange();
        var span = document.createElement('textarea');
        span.value = text;
        span.setAttribute('readonly', '');
        span.style.position = 'fixed';
        span.style.left = '-9999px';
        document.body.appendChild(span);
        span.select();
        try { document.execCommand('copy'); if (label) label.textContent = 'copied'; } catch (e2) {}
        document.body.removeChild(span);
        window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = prev || 'copy';
        }, 1600);
      } finally {
        btn.disabled = false;
      }
    });
  });

  var copyCommand = document.querySelector('[data-copy-command]');
  var copyStatus = document.getElementById('copy-status');
  var cloneCommand = document.getElementById('clone-command');
  if (copyCommand && copyStatus && cloneCommand) {
    copyCommand.addEventListener('click', async function () {
      var command = cloneCommand.textContent.trim();
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('clipboard unavailable');
        await navigator.clipboard.writeText(command);
        copyStatus.textContent = '已复制，可以在终端中粘贴。';
      } catch (error) {
        copyStatus.textContent = '暂时无法自动复制，请手动复制上方命令。';
        cloneCommand.focus();
        var selection = window.getSelection();
        if (selection) {
          var range = document.createRange();
          range.selectNodeContents(cloneCommand);
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    });
  }

  var sections = ['takeaway', 'categories', 'features', 'deep', 'awesome'];
  var sectionLinks = Array.from(document.querySelectorAll('.hdr-nav a[href], #site-nav a[href]')).filter(function (link) {
    return sections.indexOf(hashId(link.getAttribute('href'))) !== -1;
  });
  var locking = false;
  var lockedTarget = null;
  var userGesture = false;

  function hashId(href) {
    if (!href || href.charAt(0) !== '#') return '';
    try { return decodeURIComponent(href.slice(1)); }
    catch (err) { return href.slice(1); }
  }

  function probeLine() {
    var value = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    return value === value ? value : 0;
  }

  function sectionByProbe() {
    var line = probeLine();
    var current = null;
    var index, el, top;
    for (index = 0; index < sections.length; index++) {
      el = document.getElementById(sections[index]);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= line + 1) current = sections[index];
    }
    // Anchor jumps rest a scroll-margin below the padding probe. While the
    // hash target sits in that band, it is the landed section.
    var hash = hashId(location.hash);
    if (sections.indexOf(hash) !== -1 && hash !== current) {
      el = document.getElementById(hash);
      if (el) {
        top = el.getBoundingClientRect().top;
        var margin = parseFloat(getComputedStyle(el).scrollMarginTop);
        if (margin === margin && top > line + 1 && top <= line + margin + 1) return hash;
      }
    }
    return current;
  }

  function sectionForElement(el) {
    var current = null;
    var index, sec, pos;
    for (index = 0; index < sections.length; index++) {
      sec = document.getElementById(sections[index]);
      if (!sec) continue;
      if (sec === el || sec.contains(el)) current = sections[index];
      else {
        pos = sec.compareDocumentPosition(el);
        if (pos & Node.DOCUMENT_POSITION_FOLLOWING) current = sections[index];
      }
    }
    return current;
  }

  function setCurrent(id) {
    sectionLinks.forEach(function (link) {
      if (id && hashId(link.getAttribute('href')) === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function lockTo(id) {
    lockedTarget = id;
    locking = true;
    userGesture = false;
    setCurrent(id);
    if (sectionByProbe() === id) locking = false;
  }

  function followProbe() {
    locking = false;
    userGesture = false;
    setCurrent(sectionByProbe());
  }

  function syncFromHash(fromNavigation) {
    var id = hashId(location.hash);
    if (!id) {
      if (fromNavigation) lockTo(null);
      else followProbe();
      return;
    }
    if (id === 'top') {
      lockTo(null);
      return;
    }
    if (sections.indexOf(id) !== -1) {
      lockTo(id);
      return;
    }
    var el = document.getElementById(id);
    if (el) lockTo(sectionForElement(el));
    else followProbe();
  }

  window.addEventListener('scroll', function () {
    if (locking && !userGesture) {
      if (sectionByProbe() === lockedTarget) locking = false;
      else return;
    }
    if (userGesture) locking = false;
    userGesture = false;
    setCurrent(sectionByProbe());
  }, { passive: true });

  window.addEventListener('scrollend', function () {
    if (locking) {
      if (sectionByProbe() === lockedTarget) locking = false;
      else return;
    }
    setCurrent(sectionByProbe());
  });

  window.addEventListener('resize', function () {
    if (locking) {
      if (sectionByProbe() === lockedTarget) locking = false;
      else return;
    }
    setCurrent(sectionByProbe());
  });

  var paddingQuery = window.matchMedia('(max-width: 900px)');
  if (paddingQuery.addEventListener) {
    paddingQuery.addEventListener('change', function () {
      if (locking) {
        if (sectionByProbe() === lockedTarget) locking = false;
        else return;
      }
      setCurrent(sectionByProbe());
    });
  }

  window.addEventListener('hashchange', function () { syncFromHash(true); });
  window.addEventListener('popstate', function () { syncFromHash(true); });

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var node = e.target;
    if (!node || !node.closest) return;
    var link = node.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.charAt(0) !== '#') return;
    var id = hashId(href);
    if (!id || id === 'top') {
      lockTo(null);
      return;
    }
    if (sections.indexOf(id) !== -1) {
      lockTo(id);
      return;
    }
    var el = document.getElementById(id);
    if (el) lockTo(sectionForElement(el));
  });

  window.addEventListener('wheel', function () { userGesture = true; }, { passive: true });
  window.addEventListener('touchmove', function () { userGesture = true; }, { passive: true });
  window.addEventListener('pointerdown', function () { userGesture = true; }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'PageDown' || e.key === 'PageUp' || e.key === 'Home' || e.key === 'End' || e.key === ' ') {
      userGesture = true;
    }
  });

  syncFromHash(false);
})();
