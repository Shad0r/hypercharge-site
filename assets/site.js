/* Hypercharge — shared site chrome (header + footer).
   SINGLE SOURCE OF TRUTH for the nav. Edit here to update every page at once.
   Pages include: <script src="/assets/site.js" defer></script> in <head>,
   and place <div id="hc-header"></div> / <div id="hc-footer"></div> where they go. */
(function () {
  var headerHTML =
  '<header class="site-head">' +
    '<div class="wrap nav">' +
      '<a class="logo" href="/" aria-label="Hypercharge home">' +
        '<svg width="46" height="30" viewBox="0 0 646 424" aria-hidden="true"><path d="M193 0 L146 45 L146 328 L74 328 L5 413 L196 413 L234 374 L234 252 L366 252 L366 169 L234 169 L234 47 Z" fill="#F5A623"/><path d="M414 12 L370 55 L370 113 L450 171 L450 86 L570 86 L633 12 Z" fill="#FFFFFF"/><path d="M370 164 L370 377 L404 411 L584 411 L614 371 L614 355 L628 355 L628 334 L452 334 L452 230 Z" fill="#FFFFFF"/></svg>' +
        '<span class="name">Hypercharge</span>' +
      '</a>' +
      '<nav class="nav-right">' +
        '<a class="nav-link" href="/articles">Articles</a>' +
        '<button class="btn ghost js-qualify" style="padding:11px 22px;font-size:.95rem">Get started</button>' +
      '</nav>' +
    '</div>' +
  '</header>';

  var footerHTML =
  '<footer class="home-foot">' +
    '<div class="wrap">&copy; <span id="yr"></span> Hypercharge &middot; Cut the busywork. Hypercharge the rest.</div>' +
  '</footer>';

  function inject() {
    var h = document.getElementById('hc-header');
    if (h) h.outerHTML = headerHTML;
    var f = document.getElementById('hc-footer');
    if (f) f.outerHTML = footerHTML;
    var yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
