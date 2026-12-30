/* The look of the whole site. The home page and every game read this one file.

   THE LIST OF LOOKS. The look button on the home page steps through it from top to bottom and then starts again,
   and the Look choice in each game's Settings is built from it. The first look is the one new players see.

   To add a look, add a line here, then write its paint box in looks.css (section 2, under [data-look=NAME])
   and place the text on its home page cards (section 6).
   If its pictures should be redrawn too, give it a palette in art.js. Without one it keeps the cute pictures.
   To remove a look, delete its line. Anyone who was using it goes back to the first look. */
var LOOKS = [
  { name: 'cute',   label: 'Cute' },     /* the original design, built into each page */
  { name: 'modern', label: 'Modern' },
  { name: 'glass',  label: 'Glass' }
];

/* This file runs before the page is drawn, so the wrong look never flashes. It sets these on <html>:
     data-look   the look in use
     data-skin   present for every look except cute
     data-mode   light or dark, whichever the page is showing
   The player's choice is saved on their device only, under "shmojo-look". Nothing is sent anywhere.
   If this file is missing, such as in a game downloaded on its own, the page simply stays cute and offers no Look choice.

   A page can offer the choice in any of these ways, and this file does the rest:
     <button id="look" hidden>                       steps to the next look
     <select data-look-pick>                         is filled with every look
     <button data-look-pick="NAME">                  picks one look
     <input type="radio" name="look" value="NAME">   picks one look
   Anything marked data-look-row stays hidden unless this file is here. */
var shmojoLook = (function () {
  var KEY = 'shmojo-look', root = document.documentElement, look, art;
  var artFile = document.currentScript && document.currentScript.src.replace('look.js', 'art.js');
  var device = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: false };

  function find(name) { return LOOKS.filter(function (l) { return l.name === name; })[0]; }
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function after(l) { return LOOKS[(LOOKS.indexOf(l) + 1) % LOOKS.length]; }
  function each(css, f) { [].forEach.call(document.querySelectorAll(css), f); }
  function value(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

  function mark() { root.setAttribute('data-look', look.name); root.toggleAttribute('data-skin', look.name !== 'cute'); }

  /* The color phones show around the page. Each page's own color is kept, for going back to cute. */
  function bar() {
    var color = look.name !== 'cute' && value('--lk-bar'), metas = document.querySelectorAll('meta[name=theme-color]');
    if (color && !metas.length) { var m = document.head.appendChild(document.createElement('meta')); m.name = 'theme-color'; m.lookMade = true; metas = [m]; }
    [].forEach.call(metas, function (m) {
      if (m.content !== m.lookColor) m.ownColor = m.content;
      if (color) m.content = m.lookColor = color;
      else if (m.lookMade) m.remove();
      else if (m.lookColor) { m.content = m.ownColor; m.lookColor = null; }
    });
  }

  function follow() {
    var theme = root.getAttribute('data-theme');
    var dark = root.hasAttribute('data-dark') || theme === 'dark' || (theme !== 'light' && device.matches);
    var mode = dark ? 'dark' : 'light';
    if (root.getAttribute('data-mode') !== mode) root.setAttribute('data-mode', mode);
    bar();
  }

  /* Make every Look control on the page show the look in use. */
  function show() {
    each('[data-look-row]', function (e) { e.hidden = false; });
    each('select[data-look-pick]', function (s) {
      if (!s.options.length) LOOKS.forEach(function (l) { s.add(new Option(l.label, l.name)); });
      s.value = look.name;
    });
    each('button[data-look-pick]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-look-pick') === look.name)); });
    each('input[type=radio][name=look]', function (r) { r.checked = r.value === look.name; });
    var next = document.getElementById('look');
    if (next) { var say = 'Look: ' + look.label + '. Switch to ' + after(look).label; next.setAttribute('aria-label', say); next.title = say; next.hidden = LOOKS.length < 2; }
  }

  /* Change the page in place, so nothing a player is doing is lost. */
  function wear(name) {
    look = find(name) || LOOKS[0];
    show();
    if (look.name === 'cute' || art === 'ready' || !artFile) return dress();
    if (art) return; /* the pictures are on their way, and dress() runs when they arrive */
    art = 'coming';
    var s = document.createElement('script');
    s.src = artFile;
    s.onload = function () { art = 'ready'; dress(); };
    s.onerror = function () { art = null; dress(); };
    document.head.appendChild(s);
  }
  function dress() { mark(); follow(); if (window.shmojoArt) shmojoArt(); }

  function set(name) {
    if (!find(name)) return;
    try { localStorage.setItem(KEY, name); } catch (e) {}
    wear(name);
  }
  function next() { set(after(look).name); }
  function refresh() { var l = find(saved()); if (l && l !== look) wear(l.name); }

  look = find(saved()) || LOOKS[0];
  mark();

  /* Until the page applies the light or dark choice, use the one that is saved. */
  if (look.name !== 'cute' && !root.hasAttribute('data-theme')) {
    var theme = null;
    try { theme = localStorage.getItem('shmojo-theme'); } catch (e) {}
    root.setAttribute('data-mode', theme === 'dark' || theme === 'light' ? theme : device.matches ? 'dark' : 'light');
  } else follow();
  if (window.MutationObserver) new MutationObserver(follow).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-dark'] });
  if (device.addEventListener) device.addEventListener('change', follow);

  document.addEventListener('DOMContentLoaded', function () { follow(); show(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#look,button[data-look-pick]');
    if (b) { if (b.id === 'look') next(); else set(b.getAttribute('data-look-pick')); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('select[data-look-pick],input[type=radio][name=look]')) set(t.value);
  });
  /* A look picked in another tab, or in a game before coming back to this page, shows here too. */
  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', refresh);

  /* The pictures for the other looks. A page that stays cute never downloads them. */
  if (look.name !== 'cute' && artFile) { art = 'ready'; document.write('<script src="' + artFile + '"><\/script>'); }

  return {
    list: LOOKS,
    get name() { return look.name; },
    set: set,
    next: next,
    /* Confetti drawn on a canvas can't be colored by looks.css, so it asks here. Null means use the page's own colors. */
    confetti: function () { var c = value('--lk-confetti'); return c ? c.split(/\s*,\s*/) : null; }
  };
})();
