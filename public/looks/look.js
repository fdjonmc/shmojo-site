/* The look of the whole site: the home page and every game read this one file.

   TO CHANGE THE LOOK FOR EVERYONE: change the word below, then publish. */
var SITE_LOOK = 'cute';

/* Every look that is ready to use. 'cute' is the original design built into each page.
   The others are written in looks.css, and their pictures are in art.js. */
var LOOKS = ['cute', 'glass', 'modern'];

/* TO PREVIEW A LOOK without publishing it: add ?look=NAME to any page's address.
   It stays on in that browser tab only, from page to page. ?look=off ends the preview.

   This file runs before the page is drawn, so the wrong look never flashes. It sets these on <html>:
     data-look   the look in use
     data-skin   present for every look except cute
     data-mode   light or dark, whichever the page is showing (each game's own setting still wins)
   It saves nothing except the preview, which is gone when the tab closes, and sends nothing anywhere.
   If this file is missing, such as in a game downloaded on its own, the page simply stays cute. */
var shmojoLook = (function () {
  var root = document.documentElement, KEY = 'shmojo-look-preview', preview = null;
  var device = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: false };
  function known(name) { return LOOKS.indexOf(name) >= 0; }

  try { preview = sessionStorage.getItem(KEY); } catch (e) {}
  var asked = /[?&]look=([a-z]+)/.exec(location.search);
  if (asked) {
    preview = known(asked[1]) ? asked[1] : null;
    try { if (preview) sessionStorage.setItem(KEY, preview); else sessionStorage.removeItem(KEY); } catch (e) {}
  }
  var look = known(preview) ? preview : known(SITE_LOOK) ? SITE_LOOK : 'cute';
  root.setAttribute('data-look', look);
  if (look !== 'cute') root.setAttribute('data-skin', '');

  function value(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

  function follow() {
    var theme = root.getAttribute('data-theme');
    var dark = root.hasAttribute('data-dark') || theme === 'dark' || (theme !== 'light' && device.matches);
    var mode = dark ? 'dark' : 'light';
    if (root.getAttribute('data-mode') !== mode) root.setAttribute('data-mode', mode);
    var bar = look !== 'cute' && value('--lk-bar'); /* the color phones show around the page */
    if (!bar) return;
    var metas = document.querySelectorAll('meta[name=theme-color]');
    if (!metas.length) { metas = [document.head.appendChild(document.createElement('meta'))]; metas[0].name = 'theme-color'; }
    [].forEach.call(metas, function (m) { m.content = bar; });
  }

  /* Until the page applies its own setting, use the sun/moon choice made on the home page. */
  if (look !== 'cute' && !root.hasAttribute('data-theme')) {
    var saved = null;
    try { saved = localStorage.getItem('shmojo-theme'); } catch (e) {}
    root.setAttribute('data-mode', saved === 'dark' || saved === 'light' ? saved : device.matches ? 'dark' : 'light');
  } else follow();
  if (window.MutationObserver) new MutationObserver(follow).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-dark'] });
  if (device.addEventListener) device.addEventListener('change', follow);
  document.addEventListener('DOMContentLoaded', follow);

  /* The pictures for the other looks. A page in the cute look never downloads them. */
  if (look !== 'cute' && document.currentScript) document.write('<script src="' + document.currentScript.src.replace('look.js', 'art.js') + '"><\/script>');

  return {
    name: look,
    /* Confetti drawn on a canvas can't be colored by looks.css, so it asks here. Null means use the page's own colors. */
    confetti: function () { var c = value('--lk-confetti'); return c ? c.split(/\s*,\s*/) : null; }
  };
})();
