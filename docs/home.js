/* Bringup homepage draft — menu, preview tabs, click-to-copy */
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
})();
