/* NorCal Ride Report — small helpers. No libraries. */
(function () {
  var cfg = window.NRR || {};
  var desktop = window.matchMedia('(min-width: 761px)');

  /* ---------- Signup forms -> Google Sheet (Apps Script web app) ---------- */
  document.querySelectorAll('form[data-signup]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var status = form.querySelector('[data-signup-status]');
      var email = form.querySelector('input[type="email"]');
      if (form.website && form.website.value) return; // bot trap
      if (!email.value || !email.checkValidity()) { status.textContent = 'Please enter a valid email address.'; email.focus(); return; }
      if (!cfg.signupEndpoint) {
        status.innerHTML = 'Signups open soon. Until then, email <a href="mailto:' + cfg.email + '?subject=Subscribe">' + cfg.email + '</a> and we’ll add you.';
        return;
      }
      var btn = form.querySelector('button'); btn.disabled = true; status.textContent = 'Subscribing…';
      var body = new URLSearchParams({ email: email.value.trim(), source: form.source ? form.source.value : '', page: location.pathname });
      fetch(cfg.signupEndpoint, { method: 'POST', mode: 'no-cors', body: body })
        .then(function () { form.classList.add('is-done'); status.textContent = 'You’re in. The next issue arrives Thursday at 6 a.m.'; })
        .catch(function () { btn.disabled = false; status.textContent = 'That didn’t go through. Please try again in a minute.'; });
    });
  });

  /* ---------- Issue page: table of contents + quick bites ---------- */
  var body = document.querySelector('.issue-body');
  if (body) {
    var heads = body.querySelectorAll('h2[id]');
    var chips = document.querySelector('[data-toc-chips]');
    var toc = document.querySelector('[data-toc]');
    heads.forEach(function (h) {
      var label = h.textContent.replace(/^Event spotlight:\s*/, 'Spotlight: ');
      if (chips) { var a = document.createElement('a'); a.href = '#' + h.id; a.textContent = label; chips.appendChild(a); }
      if (toc) { var li = document.createElement('li'); var b = document.createElement('a'); b.href = '#' + h.id; b.textContent = label; li.appendChild(b); toc.appendChild(li); }
    });

    var qb = document.getElementById('quick-bites');
    var list = qb && qb.nextElementSibling;
    while (list && list.tagName !== 'UL' && list.tagName !== 'H2') list = list.nextElementSibling;
    if (list && list.tagName === 'UL') {
      list.classList.add('bites');
      list.querySelectorAll(':scope > li').forEach(function (li) {
        var strong = li.querySelector('strong');
        if (!strong || strong.parentNode !== li && strong.parentNode.parentNode !== li) return;
        var m = strong.textContent.match(/^\s*\[([^\]]+)\]\s*(.*?)\.?\s*$/);
        var tag = m ? m[1] : '';
        var name = m ? m[2] : strong.textContent;
        strong.remove();
        var bodyDiv = document.createElement('div'); bodyDiv.className = 'bite-body';
        bodyDiv.innerHTML = li.innerHTML.replace(/^\s*/, '');
        var details = document.createElement('details');
        var summary = document.createElement('summary');
        if (tag) { var t = document.createElement('span'); t.className = 'tag tag-' + tag.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, ''); t.textContent = tag; summary.appendChild(t); }
        var s = document.createElement('strong'); s.textContent = name; summary.appendChild(s);
        summary.insertAdjacentHTML('beforeend', '<svg class="chev" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8 L10 13 L15 8" fill="none" stroke="#0B5B43" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
        details.appendChild(summary); details.appendChild(bodyDiv);
        li.innerHTML = ''; li.appendChild(details);
        summary.addEventListener('click', function (e) { if (desktop.matches) e.preventDefault(); });
      });
      var hint = document.createElement('p'); hint.className = 'muted small bites-hint'; hint.textContent = 'Tap a headline for the details.';
      list.parentNode.insertBefore(hint, list);
      var sync = function () {
        list.querySelectorAll('details').forEach(function (d) { d.open = desktop.matches; });
        hint.hidden = desktop.matches;
      };
      sync(); desktop.addEventListener('change', sync);
    }
  }

  /* ---------- Events page filters ---------- */
  var events = document.querySelector('[data-events]');
  if (events) {
    var state = { type: 'All', region: 'All' };
    var params = new URLSearchParams(location.search);
    if (params.get('region')) state.region = params.get('region');
    if (params.get('type')) state.type = params.get('type');
    var countEl = document.querySelector('[data-count]');
    var empty = events.querySelector('[data-empty]');
    var apply = function () {
      document.querySelectorAll('[data-filter]').forEach(function (group) {
        var key = group.getAttribute('data-filter');
        group.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-value') === state[key])); });
      });
      var n = 0;
      events.querySelectorAll('[data-month]').forEach(function (month) {
        var visible = 0;
        month.querySelectorAll('.event-card').forEach(function (card) {
          var ok = (state.type === 'All' || card.dataset.type === state.type) && (state.region === 'All' || card.dataset.region === state.region);
          card.hidden = !ok; if (ok) visible++;
        });
        month.hidden = visible === 0; n += visible;
      });
      if (empty) empty.hidden = n !== 0;
      if (countEl) countEl.textContent = 'Showing ' + n + (n === 1 ? ' event' : ' events');
    };
    document.querySelectorAll('[data-filter]').forEach(function (group) {
      var key = group.getAttribute('data-filter');
      group.addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return;
        state[key] = c.getAttribute('data-value');
        var p = new URLSearchParams(location.search);
        if (state[key] === 'All') p.delete(key); else p.set(key, state[key]);
        history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
        apply();
      });
    });
    apply();
  }
})();
