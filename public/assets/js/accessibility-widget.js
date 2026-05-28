/* accessibility-widget.js — Widget נגישות | גיל סיטון — מטפלת רגשית */
/* Phase 3: Floating Accessibility Widget — Zero external dependencies */
'use strict';

(function () {

  /* ========================
     CSS Injection
     ======================== */
  var STYLE_ID = 'a11y-widget-styles';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      /* Overrides applied to html element */
      'html.a11y-font-1 { font-size: 110% !important; }',
      'html.a11y-font-2 { font-size: 125% !important; }',
      'html.a11y-high-contrast { filter: contrast(1.5) !important; }',
      'html.a11y-inverted { filter: invert(1) hue-rotate(180deg) !important; }',
      'html.a11y-grayscale { filter: grayscale(1) !important; }',
      'html.a11y-underline-links a { text-decoration: underline !important; }',
      'html.a11y-highlight-focus *:focus { outline: 4px solid #ff0 !important; outline-offset: 2px !important; }',
      'html.a11y-stop-animations *, html.a11y-stop-animations *::before, html.a11y-stop-animations *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }',
      'html.a11y-readable-font * { font-family: Arial, sans-serif !important; }',
      'html.a11y-text-spacing * { line-height: 1.8 !important; letter-spacing: 0.12em !important; }',

      /* FAB Button */
      '#a11y-fab {',
      '  position: fixed;',
      '  bottom: 24px;',
      '  right: 24px;',
      '  width: 56px;',
      '  height: 56px;',
      '  border-radius: 50%;',
      '  background: var(--color-primary, #D28769);',
      '  border: none;',
      '  cursor: pointer;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  box-shadow: 0 4px 16px rgba(0,0,0,0.25);',
      '  z-index: 9998;',
      '  transition: transform 0.15s ease, box-shadow 0.15s ease;',
      '  padding: 0;',
      '}',
      '#a11y-fab:hover { transform: scale(1.08); box-shadow: 0 6px 20px rgba(0,0,0,0.3); }',
      '#a11y-fab:focus-visible { outline: 3px solid #ff0; outline-offset: 3px; }',
      '#a11y-fab svg { pointer-events: none; }',

      /* Panel */
      '#a11y-panel {',
      '  position: fixed;',
      '  bottom: 92px;',
      '  right: 24px;',
      '  width: 300px;',
      '  max-height: 80vh;',
      '  overflow-y: auto;',
      '  background: var(--color-surface, #fff);',
      '  border: 1px solid var(--color-border, #e5e0d9);',
      '  border-radius: 16px;',
      '  box-shadow: 0 8px 32px rgba(0,0,0,0.18);',
      '  z-index: 9999;',
      '  padding: 20px;',
      '  direction: rtl;',
      '  display: none;',
      '  font-family: inherit;',
      '}',
      '#a11y-panel.is-open { display: block; }',

      /* Panel header */
      '#a11y-panel-header {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  margin-bottom: 16px;',
      '  border-bottom: 1px solid var(--color-border, #e5e0d9);',
      '  padding-bottom: 12px;',
      '}',
      '#a11y-panel-title {',
      '  font-size: 1rem;',
      '  font-weight: 700;',
      '  color: var(--color-text, #2d2a27);',
      '  margin: 0;',
      '}',
      '#a11y-close {',
      '  background: none;',
      '  border: none;',
      '  cursor: pointer;',
      '  padding: 4px;',
      '  color: var(--color-text-muted, #888);',
      '  border-radius: 4px;',
      '  font-size: 1.2rem;',
      '  line-height: 1;',
      '}',
      '#a11y-close:focus-visible { outline: 2px solid var(--color-primary, #D28769); }',

      /* Section labels */
      '.a11y-section-label {',
      '  font-size: 0.75rem;',
      '  font-weight: 600;',
      '  color: var(--color-text-muted, #888);',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.05em;',
      '  margin: 12px 0 6px;',
      '  display: block;',
      '}',

      /* Option buttons */
      '.a11y-options { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }',
      '.a11y-btn {',
      '  background: var(--color-surface-2, #f5f0eb);',
      '  border: 1.5px solid transparent;',
      '  border-radius: 8px;',
      '  padding: 6px 10px;',
      '  font-size: 0.82rem;',
      '  cursor: pointer;',
      '  color: var(--color-text, #2d2a27);',
      '  transition: border-color 0.1s;',
      '  min-height: 36px;',
      '}',
      '.a11y-btn:hover { border-color: var(--color-primary, #D28769); }',
      '.a11y-btn[aria-pressed="true"] { border-color: var(--color-primary, #D28769); background: var(--color-primary, #D28769); color: #fff; }',
      '.a11y-btn:focus-visible { outline: 2px solid var(--color-primary, #D28769); outline-offset: 2px; }',

      /* Reset button */
      '#a11y-reset {',
      '  width: 100%;',
      '  margin-top: 14px;',
      '  padding: 8px;',
      '  background: transparent;',
      '  border: 1.5px solid var(--color-border, #e5e0d9);',
      '  border-radius: 8px;',
      '  cursor: pointer;',
      '  font-size: 0.85rem;',
      '  color: var(--color-text-muted, #888);',
      '  min-height: 40px;',
      '}',
      '#a11y-reset:hover { border-color: var(--color-primary, #D28769); color: var(--color-primary, #D28769); }',
      '#a11y-reset:focus-visible { outline: 2px solid var(--color-primary, #D28769); outline-offset: 2px; }',

      /* Footer link */
      '#a11y-footer-link {',
      '  display: block;',
      '  text-align: center;',
      '  margin-top: 10px;',
      '  font-size: 0.75rem;',
      '  color: var(--color-text-faint, #aaa);',
      '}',
      '#a11y-footer-link a { color: inherit; }',
    ].join('\n');
    document.head.appendChild(style);
  }

  /* ========================
     Build Widget HTML
     ======================== */
  function buildWidget() {
    var container = document.getElementById('a11y-widget');
    if (!container) return;

    /* FAB */
    var fab = document.createElement('button');
    fab.id = 'a11y-fab';
    fab.setAttribute('aria-label', 'פתח תפריט נגישות');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'a11y-panel');
    fab.setAttribute('aria-haspopup', 'dialog');
     fab.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="5" r="2" fill="white"/>' +
      '<path d="M12 7v7"/>' +
      '<path d="M5 10c3 1.5 11 1.5 14 0"/>' +
      '<path d="M8 20l4-6 4 6"/>' +
      '</svg>';

    /* Panel */
    var panel = document.createElement('div');
    panel.id = 'a11y-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'a11y-panel-title');
    panel.setAttribute('dir', 'rtl');

    panel.innerHTML =
      '<div id="a11y-panel-header">' +
        '<h2 id="a11y-panel-title">הגדרות נגישות</h2>' +
        '<button id="a11y-close" aria-label="סגור תפריט נגישות">✕</button>' +
      '</div>' +

      '<span class="a11y-section-label">גודל טקסט</span>' +
      '<div class="a11y-options" role="group" aria-label="גודל טקסט">' +
        '<button class="a11y-btn" data-action="font" data-value="" aria-pressed="true">רגיל</button>' +
        '<button class="a11y-btn" data-action="font" data-value="a11y-font-1" aria-pressed="false">גדול</button>' +
        '<button class="a11y-btn" data-action="font" data-value="a11y-font-2" aria-pressed="false">ענק</button>' +
      '</div>' +

      '<span class="a11y-section-label">ניגודיות</span>' +
      '<div class="a11y-options" role="group" aria-label="ניגודיות">' +
        '<button class="a11y-btn" data-action="contrast" data-value="" aria-pressed="true">רגילה</button>' +
        '<button class="a11y-btn" data-action="contrast" data-value="a11y-high-contrast" aria-pressed="false">גבוהה</button>' +
        '<button class="a11y-btn" data-action="contrast" data-value="a11y-inverted" aria-pressed="false">הפוכה</button>' +
      '</div>' +

      '<span class="a11y-section-label">אפשרויות נוספות</span>' +
      '<div class="a11y-options">' +
        '<button class="a11y-btn" data-action="toggle" data-class="a11y-grayscale" aria-pressed="false">גווני אפור</button>' +
        '<button class="a11y-btn" data-action="toggle" data-class="a11y-underline-links" aria-pressed="false">הדגש קישורים</button>' +
        '<button class="a11y-btn" data-action="toggle" data-class="a11y-highlight-focus" aria-pressed="false">הדגש פוקוס</button>' +
        '<button class="a11y-btn" data-action="toggle" data-class="a11y-stop-animations" aria-pressed="false">עצור אנימציות</button>' +
        '<button class="a11y-btn" data-action="toggle" data-class="a11y-readable-font" aria-pressed="false">גופן קריא</button>' +
        '<button class="a11y-btn" data-action="toggle" data-class="a11y-text-spacing" aria-pressed="false">ריווח טקסט</button>' +
      '</div>' +

      '<button id="a11y-reset">↺ אפס הגדרות</button>' +
      '<div id="a11y-footer-link"><a href="accessibility.html">הצהרת נגישות</a></div>';

    container.appendChild(fab);
    container.appendChild(panel);
  }

  /* ========================
     Panel Open / Close
     ======================== */
  var panelOpen = false;

  function openPanel() {
    var panel = document.getElementById('a11y-panel');
    var fab = document.getElementById('a11y-fab');
    panel.classList.add('is-open');
    fab.setAttribute('aria-expanded', 'true');
    fab.setAttribute('aria-label', 'סגור תפריט נגישות');
    panelOpen = true;
    /* Focus first focusable inside */
    var first = panel.querySelector('button, a, [tabindex]');
    if (first) first.focus();
  }

  function closePanel(returnFocus) {
    var panel = document.getElementById('a11y-panel');
    var fab = document.getElementById('a11y-fab');
    panel.classList.remove('is-open');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-label', 'פתח תפריט נגישות');
    panelOpen = false;
    if (returnFocus !== false) fab.focus();
  }

  /* Focus trap */
  function trapFocus(e) {
    if (!panelOpen) return;
    var panel = document.getElementById('a11y-panel');
    var focusable = Array.from(panel.querySelectorAll('button, a, [tabindex="0"]')).filter(function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    if (e.key === 'Escape') {
      closePanel(true);
    }
  }

  /* ========================
     Radio-style Actions (font / contrast)
     ======================== */
  var FONT_CLASSES = ['a11y-font-1', 'a11y-font-2'];
  var CONTRAST_CLASSES = ['a11y-high-contrast', 'a11y-inverted'];

  function handleAction(btn) {
    var action = btn.getAttribute('data-action');
    var html = document.documentElement;

    if (action === 'font') {
      /* Clear all font classes */
      FONT_CLASSES.forEach(function (c) { html.classList.remove(c); });
      /* Update pressed states in group */
      btn.closest('.a11y-options').querySelectorAll('.a11y-btn').forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      var val = btn.getAttribute('data-value');
      if (val) html.classList.add(val);
      btn.setAttribute('aria-pressed', 'true');
    }

    if (action === 'contrast') {
      /* Clear all contrast classes */
      CONTRAST_CLASSES.forEach(function (c) { html.classList.remove(c); });
      /* Update pressed states */
      btn.closest('.a11y-options').querySelectorAll('.a11y-btn').forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      var cval = btn.getAttribute('data-value');
      if (cval) html.classList.add(cval);
      btn.setAttribute('aria-pressed', 'true');
    }

    if (action === 'toggle') {
      var cls = btn.getAttribute('data-class');
      var pressed = html.classList.toggle(cls);
      btn.setAttribute('aria-pressed', String(pressed));
    }
  }

  /* ========================
     Reset All
     ======================== */
  var ALL_CLASSES = FONT_CLASSES.concat(CONTRAST_CLASSES).concat([
    'a11y-grayscale', 'a11y-underline-links', 'a11y-highlight-focus',
    'a11y-stop-animations', 'a11y-readable-font', 'a11y-text-spacing'
  ]);

  function resetAll() {
    ALL_CLASSES.forEach(function (c) { document.documentElement.classList.remove(c); });
    var panel = document.getElementById('a11y-panel');
    /* Reset all toggle buttons */
    panel.querySelectorAll('.a11y-btn[data-action="toggle"]').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
    });
    /* Reset radio groups — first button gets pressed */
    panel.querySelectorAll('.a11y-options[role="group"]').forEach(function (group) {
      var btns = group.querySelectorAll('.a11y-btn');
      btns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); });
    });
  }

  /* ========================
     Click Outside
     ======================== */
  function handleDocClick(e) {
    if (!panelOpen) return;
    var panel = document.getElementById('a11y-panel');
    var fab = document.getElementById('a11y-fab');
    if (!panel.contains(e.target) && !fab.contains(e.target)) {
      closePanel(false);
    }
  }

  /* ========================
     Init
     ======================== */
  function init() {
    injectStyles();
    buildWidget();

    var fab = document.getElementById('a11y-fab');
    var panel = document.getElementById('a11y-panel');
    var closeBtn = document.getElementById('a11y-close');
    var resetBtn = document.getElementById('a11y-reset');

    fab.addEventListener('click', function () {
      if (panelOpen) { closePanel(true); } else { openPanel(); }
    });

    closeBtn.addEventListener('click', function () { closePanel(true); });
    resetBtn.addEventListener('click', resetAll);

    panel.addEventListener('click', function (e) {
      var btn = e.target.closest('.a11y-btn');
      if (btn) handleAction(btn);
    });

    document.addEventListener('keydown', trapFocus);
    document.addEventListener('click', handleDocClick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
