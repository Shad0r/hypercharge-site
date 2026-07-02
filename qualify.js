/* Hypercharge — lead qualifier.
   - Any element with class "js-qualify" opens the modal.
   - Only a qualified lead (budget >= $1,500 = an MQL) is shown the booking link.
   - Lead details are POSTed to FORM_ENDPOINT (→ Telegram). No email is ever exposed in page source.
   - Optional: set window.HC_VERTICAL before this script loads to pre-select the industry. */
(function () {
  /* ====== CONFIG ====================================================== */
  // The initial-call Proton booking link — shown to MQLs only.
  const BOOKING_URL_INITIAL = 'https://calendar.proton.me/bookings#PvryPdnnTIuKnj9v08FVj9F-iwG8A6aU6VtI6MZYX_M=';
  // Where qualified leads are sent. '/api/lead' = the Vercel function that pings Telegram.
  const FORM_ENDPOINT = '/api/lead';
  /* =================================================================== */

  const PREFILL = window.HC_VERTICAL || '';

  const modalHTML = `
  <div class="overlay" id="hcOverlay" role="dialog" aria-modal="true" aria-label="Get started">
    <div class="modal">
      <button class="close" id="hcClose" aria-label="Close">&times;</button>
      <form id="hcForm">
        <h2>Let's see if we're a fit.</h2>
        <p class="lead">If we can 10x a corner of your business, we'll show you how.</p>

        <label><span class="q-num">1.</span> What kind of business do you run?</label>
        <input type="text" name="industry" placeholder="e.g. recruitment agency, accountancy firm, e-commerce store&hellip;" value="${PREFILL}" required>

        <label><span class="q-num">2.</span> How big is your team?</label>
        <select name="team" required>
          <option value="" disabled selected>Choose one&hellip;</option>
          <option>Just me</option><option>2&ndash;10</option><option>11&ndash;50</option><option>50+</option>
        </select>

        <label><span class="q-num">3.</span> What eats the most time in your week?</label>
        <textarea name="painpoint" placeholder="e.g. chasing documents, sourcing candidates, quoting and renewals&hellip;" required></textarea>

        <label><span class="q-num">4.</span> Assuming it is ROI positive, what could you invest monthly to fix it?</label>
        <select name="budget" required>
          <option value="" disabled selected>Choose one&hellip;</option>
          <option>&lt; $1,500</option><option>$1,500 &ndash; $5,000</option><option>&gt; $5,000</option>
        </select>

        <label><span class="q-num">5.</span> Where do we send your audit invite?</label>
        <div class="row2">
          <input type="text" name="name" placeholder="Your name" required>
          <input type="email" name="email" placeholder="Work email" required>
        </div>

        <button type="submit" class="btn submit">See if I qualify &rarr;</button>
        <p class="err" id="hcErr">Please fill in every field.</p>
      </form>

      <div class="result hidden" id="hcPass">
        <h2>You're a fit. &#x26A1;</h2>
        <p>Book your free 20-minute workflow audit below &mdash; we'll map your biggest time-sink and show your AI employee doing it live.</p>
        <a class="btn" id="hcBook" href="#" target="_blank" rel="noopener">Book my audit call &rarr;</a>
        <p class="note" style="margin-top:18px">Your details are on their way to us. See you on the call.</p>
      </div>

      <div class="result hidden" id="hcLow">
        <h2>We may not be the fit &mdash; yet.</h2>
        <p>A Hypercharge AI employee does the work of a junior hire around the clock &mdash; and it's an investment at that level. Below it, we're not the right call today.</p>
        <p class="note">Revisit us when the time you'd save is worth it &mdash; we'll be here.</p>
      </div>
    </div>
  </div>`;

  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const overlay = document.getElementById('hcOverlay');
    const form = document.getElementById('hcForm');
    const err = document.getElementById('hcErr');

    const open = () => overlay.classList.add('open');
    const close = () => overlay.classList.remove('open');
    document.querySelectorAll('.js-qualify').forEach(el => el.addEventListener('click', e => { e.preventDefault(); open(); }));
    document.getElementById('hcClose').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      if (!d.industry || !d.team || !d.painpoint || !d.budget || !d.name || !d.email) { err.style.display = 'block'; return; }
      err.style.display = 'none';

      const qualified = d.budget !== '< $1,500';

      if (qualified) {
        // Best-effort lead delivery to Telegram. Booking via Proton captures the lead regardless.
        d.source = window.HC_VERTICAL || 'Homepage';
        try {
          fetch(FORM_ENDPOINT, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d)
          }).catch(() => {});
        } catch (_) {}
        document.getElementById('hcBook').href = BOOKING_URL_INITIAL;
        form.classList.add('hidden');
        document.getElementById('hcPass').classList.remove('hidden');
      } else {
        form.classList.add('hidden');
        document.getElementById('hcLow').classList.remove('hidden');
      }
    });
  });
})();
