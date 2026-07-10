(function () {
  'use strict';

  const isNativeInteractive = (el) => {
    const tag = el.tagName.toLowerCase();
    if (tag === 'a') return el.hasAttribute('href');
    return ['button', 'input', 'select', 'textarea', 'summary'].includes(tag);
  };

  const splitArgs = (argsExpr) => {
    const parts = [];
    let current = '';
    let quote = null;
    let escaped = false;

    for (const char of argsExpr) {
      if (escaped) {
        current += char;
        escaped = false;
        continue;
      }

      if (char === '\\') {
        current += char;
        escaped = true;
        continue;
      }

      if (quote) {
        current += char;
        if (char === quote) quote = null;
        continue;
      }

      if (char === '\'' || char === '"') {
        quote = char;
        current += char;
        continue;
      }

      if (char === ',') {
        const trimmed = current.trim();
        if (trimmed) parts.push(trimmed);
        current = '';
        continue;
      }

      current += char;
    }

    const last = current.trim();
    if (last) parts.push(last);
    return parts;
  };

  const parseInvokeToken = (token, event, el) => {
    if (token === 'this' || token === 'el') return el;
    if (token === 'event') return event;
    if (token === 'this.value' || token === 'el.value') return el.value;
    if (/^-?\d+(\.\d+)?$/.test(token)) return Number(token);

    const quoted = token.match(/^(['"])([\s\S]*)\1$/);
    if (quoted) {
      return quoted[2]
        .replace(/\\\\/g, '\\')
        .replace(/\\'/g, '\'')
        .replace(/\\"/g, '"');
    }

    const qs = token.match(/^document\.querySelector\((['"])([\s\S]*)\1\)$/);
    if (qs) {
      return document.querySelector(qs[2]);
    }

    return token;
  };

  const parseInvokeArgs = (argsExpr, event, el) => {
    if (!argsExpr || !argsExpr.trim()) return [];
    return splitArgs(argsExpr).map((token) => parseInvokeToken(token, event, el));
  };

  const setA11yForCustomClickable = (el) => {
    if (isNativeInteractive(el)) return;

    if (!el.hasAttribute('role')) {
      el.setAttribute('role', 'button');
    }
    if (!el.hasAttribute('tabindex')) {
      el.setAttribute('tabindex', '0');
    }

    el.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.click();
      }
    });
  };

  const actionHandlers = {
    invoke(el, event) {
      const fnName = el.dataset.fn;
      if (!fnName) return;

      const fn = window[fnName];
      if (typeof fn !== 'function') {
        console.warn(`Missing function "${fnName}" for data-action="invoke"`, el);
        return;
      }

      const args = parseInvokeArgs(el.dataset.args || '', event, el);
      fn(...args);
    },

    'toggle-class'(el) {
      const cls = el.dataset.class;
      if (cls) el.classList.toggle(cls);
    },

    'toggle-check-item'(el) {
      el.classList.toggle('checked');
      const checkBox = el.querySelector('.check-box');
      if (checkBox) {
        checkBox.textContent = el.classList.contains('checked') ? 'â' : '';
      }
    },

    'set-loading-label'(el) {
      const loadingLabel = el.dataset.loadingLabel || 'Chargement...';
      const defaultLabel = el.dataset.defaultLabel || 'Voir plus';
      const delay = parseInt(el.dataset.delay || '1500', 10);

      el.textContent = loadingLabel;
      window.setTimeout(() => {
        el.textContent = defaultLabel;
      }, Number.isNaN(delay) ? 1500 : delay);
    },

    noop() {},
  };

  // Declarative interaction binding: HTML only keeps action metadata.
  // Event delegation for data-action elements
  document.addEventListener('click', function(event) {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    
    const eventName = (el.dataset.event || 'click').toLowerCase();
    if (eventName !== 'click') return; // We only delegate clicks this way for now

    if (el.dataset.stopPropagation === 'true') {
      event.stopPropagation();
    }

    const action = el.dataset.action;
    const handler = actionHandlers[action];
    if (typeof handler === 'function') {
      handler(el, event);
    } else {
      console.warn(`Unknown data-action "${action}"`, el);
    }
  });

  const nav = document.querySelector('nav');
  if (!nav || nav.id === 'main-nav') return;

  const hamburger = nav.querySelector('.hamburger');
  const navLinks = nav.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  if (!navLinks.id) {
    navLinks.id = 'nav-links';
  }
  if (!hamburger.hasAttribute('aria-controls')) {
    hamburger.setAttribute('aria-controls', navLinks.id);
  }
  if (!hamburger.hasAttribute('aria-label')) {
    hamburger.setAttribute('aria-label', 'Ouvrir le menu principal');
  }

  const setMenuState = (isOpen) => {
    hamburger.classList.toggle('open', isOpen);
    navLinks.classList.toggle('mobile-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMenu = () => {
    setMenuState(false);
  };

  const toggleMenu = () => {
    setMenuState(!hamburger.classList.contains('open'));
  };

  // Keep a global function for compatibility with page scripts.
  window.toggleMenu = toggleMenu;
  hamburger.addEventListener('click', toggleMenu);

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
})();
