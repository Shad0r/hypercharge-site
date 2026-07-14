/* Hypercharge — shared site chrome (header + footer + cookie consent + analytics).
   SINGLE SOURCE OF TRUTH. Edit here to update every page at once. */
(function () {
  /* ---- Microsoft Clarity ----
     Paste your Clarity project ID between the quotes to activate analytics.
     Clarity loads ONLY after the visitor accepts cookies (see consent banner below). */
  var CLARITY_ID = "xl52cme5x7";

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
    '<div class="wrap foot-line">' +
      '<a href="/">Home</a> <span aria-hidden="true">&middot;</span> ' +
      '<a href="/articles">Articles</a> <span aria-hidden="true">&middot;</span> ' +
      '<a href="/about">About</a> <span aria-hidden="true">&middot;</span> ' +
      '<a href="/glossary">Glossary</a> <span aria-hidden="true">&middot;</span> ' +
      '<a href="/privacy">Privacy Policy</a> <span aria-hidden="true">&middot;</span> ' +
      '<a href="/terms">Terms &amp; Conditions</a> <span aria-hidden="true">&middot;</span> ' +
      '<a href="#" class="js-cookie-settings">Cookie settings</a> <span aria-hidden="true">&middot;</span> ' +
      '&copy; <span id="yr"></span> Hypercharge <span aria-hidden="true">&middot;</span> Cut the busywork. Hypercharge the rest.' +
    '</div>' +
  '</footer>';

  var consentHTML =
  '<div class="cookie-bar" id="hcCookie" role="dialog" aria-label="Cookie consent" aria-live="polite">' +
    '<p class="cookie-text">We use cookies to understand how the site is used and improve it, via Microsoft Clarity. You can accept or decline. See our <a href="/privacy">Privacy Policy</a>.</p>' +
    '<div class="cookie-btns">' +
      '<button class="btn ghost cookie-decline" type="button">Decline</button>' +
      '<button class="btn cookie-accept" type="button">Accept</button>' +
    '</div>' +
  '</div>';

  function loadClarity() {
    if (!CLARITY_ID || window.__hcClarityLoaded) return;
    window.__hcClarityLoaded = true;
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window,document,"clarity","script",CLARITY_ID);
  }

  function getConsent() { try { return localStorage.getItem('hc_consent'); } catch(e){ return null; } }
  function setConsent(v) { try { localStorage.setItem('hc_consent', v); } catch(e){} }

  function showBanner() {
    if (document.getElementById('hcCookie')) return;
    document.body.insertAdjacentHTML('beforeend', consentHTML);
    var bar = document.getElementById('hcCookie');
    bar.querySelector('.cookie-accept').addEventListener('click', function(){
      setConsent('granted'); bar.remove(); loadClarity();
    });
    bar.querySelector('.cookie-decline').addEventListener('click', function(){
      setConsent('denied'); bar.remove();
    });
  }

  function initConsent() {
    if (!CLARITY_ID) return;   // no analytics configured -> no cookies, no banner
    var c = getConsent();
    if (c === 'granted') { loadClarity(); }
    else if (c === 'denied') { /* respect choice, load nothing */ }
    else { showBanner(); }
    // "Cookie settings" link re-opens the banner so choices can be changed
    document.addEventListener('click', function(e){
      var t = e.target.closest ? e.target.closest('.js-cookie-settings') : null;
      if (t) { e.preventDefault(); try{ localStorage.removeItem('hc_consent'); }catch(_){}
        var ex = document.getElementById('hcCookie'); if (ex) ex.remove(); showBanner(); }
    });
  }

  function inject() {
    var h = document.getElementById('hc-header');
    if (h) h.outerHTML = headerHTML;
    var f = document.getElementById('hc-footer');
    if (f) f.outerHTML = footerHTML;
    var yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();
    initConsent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
