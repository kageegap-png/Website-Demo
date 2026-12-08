/* Feature Lab – demo by Kyle Agee. Vanilla JS, no dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = function () { return reduceMQ.matches; };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------- shared: toast + demo links ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-demo-link]');
    if (!a) return;
    e.preventDefault();
    var what = a.getAttribute('data-demo-link');
    toast('Demo link' + (what ? ' (' + what + ')' : '') + ' – a real site would open the client\'s own page here.');
  });

  /* shared: simple horizontal swipe via pointer events (mouse drag works too) */
  function onSwipe(el, cb) {
    var sx, sy, active = false, id = null;
    el.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, a')) return;
      active = true; sx = e.clientX; sy = e.clientY; id = e.pointerId;
    });
    function end(e, cancel) {
      if (!active || e.pointerId !== id) return;
      active = false;
      if (cancel) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) cb(dx < 0 ? 1 : -1);
    }
    el.addEventListener('pointerup', function (e) { end(e, false); });
    el.addEventListener('pointercancel', function (e) { end(e, true); });
  }

  /* ---------- top bar: height var, jump-nav highlight, shortlist ---------- */
  var topbar = $('#topbar');
  function setTopbar() { document.documentElement.style.setProperty('--topbar-h', (topbar.offsetHeight + 8) + 'px'); }
  setTopbar(); window.addEventListener('resize', setTopbar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setTopbar);

  var jump = $('#jump'), links = $$('a', jump), sections = $$('.feature');
  links.forEach(function (a) { a.title = $('.t', a).textContent; });
  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      if (on) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
      if (on && jump.scrollWidth > jump.clientWidth) {
        jump.scrollTo({ left: a.offsetLeft - jump.clientWidth / 2 + a.offsetWidth / 2, behavior: reduced() ? 'auto' : 'smooth' });
      }
    });
  }
  if ('IntersectionObserver' in window) {
    var visible = {};
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
      var best = null, bestV = 0;
      sections.forEach(function (s) { if ((visible[s.id] || 0) > bestV) { bestV = visible[s.id]; best = s.id; } });
      if (best) setActive(best); else { links.forEach(function (a) { a.removeAttribute('aria-current'); }); jump.scrollTo({ left: 0, behavior: 'auto' }); }
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] });
    sections.forEach(function (s) { navIO.observe(s); });
  }

  var picks = [];
  try { picks = JSON.parse(store.get('featurelab-picks') || '[]'); } catch (e) { picks = []; }
  function renderPicks() {
    $$('.pick').forEach(function (b) {
      var on = picks.indexOf(b.getAttribute('data-pick')) > -1;
      b.setAttribute('aria-pressed', on);
      b.textContent = on ? '★ Shortlisted' : '☆ Shortlist';
    });
    links.forEach(function (a) { a.classList.toggle('picked', picks.indexOf(a.getAttribute('href').slice(2)) > -1); });
    var sorted = picks.slice().sort(function (a, b) { return a - b; });
    $('#picks-list').textContent = sorted.length ? sorted.map(function (n) { return '#' + n + ' ' + $('#t' + n).textContent.replace(/["“”]/g, ''); }).join(' · ') : 'nothing yet – tap ☆ Shortlist on a feature';
    $('#picks-clear').hidden = !sorted.length;
    store.set('featurelab-picks', JSON.stringify(picks));
  }
  $$('.pick').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.getAttribute('data-pick'), i = picks.indexOf(n);
      if (i > -1) picks.splice(i, 1); else picks.push(n);
      renderPicks();
    });
  });
  $('#picks-clear').addEventListener('click', function () { picks = []; renderPicks(); });
  renderPicks();

  /* ---------- 1. scroll reveal ---------- */
  var anims = $$('[data-anim]');
  var revealIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }) : null;
  anims.forEach(function (el) { if (revealIO) revealIO.observe(el); else el.classList.add('in'); });
  $('#replay').addEventListener('click', function () {
    anims.forEach(function (el) { el.classList.remove('in'); });
    $('#reveal-grid').getBoundingClientRect();
    setTimeout(function () { anims.forEach(function (el) { if (revealIO) revealIO.observe(el); else el.classList.add('in'); }); }, reduced() ? 0 : 350);
  });

  /* ---------- 2. video hero ---------- */
  var vid = $('#hero-video'), vpp = $('#video-pp');
  function vidLabel() {
    var playing = !vid.paused;
    vpp.textContent = playing ? '❚❚' : '▶';
    vpp.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
  }
  if (reduced()) { vid.removeAttribute('autoplay'); vid.pause(); }
  vid.addEventListener('play', vidLabel); vid.addEventListener('pause', vidLabel);
  vpp.addEventListener('click', function () { if (vid.paused) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else vid.pause(); });
  vidLabel();

  /* ---------- 3. parallax (transform based; static if reduced motion) ---------- */
  var px = $('#parallax'), layers = $$('[data-speed]', px), ticking = false;
  function pxUpdate() {
    ticking = false;
    if (reduced()) { layers.forEach(function (l) { l.style.transform = ''; }); return; }
    var r = px.getBoundingClientRect(), vh = window.innerHeight;
    if (r.bottom < -100 || r.top > vh + 100) return;
    var mid = (r.top + r.height / 2) - vh / 2;               // 0 when centred in view
    var k = (window.matchMedia('(pointer:coarse)').matches ? 0.6 : 1);   // gentler on touch devices
    layers.forEach(function (l) {
      var s = parseFloat(l.getAttribute('data-speed'));
      var maxShift = px.offsetHeight * 0.13;
      var y = Math.max(-maxShift, Math.min(maxShift, -mid * s * k));
      l.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });
  }
  function pxReq() { if (!ticking) { ticking = true; requestAnimationFrame(pxUpdate); } }
  window.addEventListener('scroll', pxReq, { passive: true });
  window.addEventListener('resize', pxReq);
  if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', pxReq);
  pxUpdate();

  /* ---------- 4. before/after ---------- */
  (function () {
    var ba = $('#ba'), knob = $('#ba-knob'), dragging = false, pos = 50;
    function set(p) {
      pos = Math.max(0, Math.min(100, p));
      ba.style.setProperty('--pos', pos + '%');
      knob.setAttribute('aria-valuenow', Math.round(pos));
      knob.setAttribute('aria-valuetext', Math.round(pos) + ' percent before');
    }
    function fromEvent(e) { var r = ba.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); }
    ba.addEventListener('pointerdown', function (e) {
      dragging = true; fromEvent(e);
      try { ba.setPointerCapture(e.pointerId); } catch (x) {}
    });
    ba.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    function stop() { dragging = false; }
    ba.addEventListener('pointerup', stop); ba.addEventListener('pointercancel', stop); ba.addEventListener('lostpointercapture', stop);
    knob.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 10 : 3, handled = true;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') set(pos - step);
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') set(pos + step);
      else if (e.key === 'Home') set(0);
      else if (e.key === 'End') set(100);
      else handled = false;
      if (handled) e.preventDefault();
    });
    set(50);
  })();

  /* ---------- 5. flip cards ---------- */
  $$('.flip').forEach(function (f) {
    f.addEventListener('click', function () {
      var on = f.classList.toggle('on');
      f.setAttribute('aria-pressed', on);
    });
  });

  /* ---------- 6. tabs ---------- */
  (function () {
    var tabs = $$('[role=tab]'), panels = $$('[role=tabpanel]');
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  })();

  /* ---------- 7. quote calculator (EXAMPLE pricing) ---------- */
  (function () {
    var sq = $('#sqft'), out = $('#sqft-out'), total = $('#total'), bd = $('#breakdown');
    var money = function (n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
    function calc() {
      var lvl = $('input[name=level]:checked'), rate = parseFloat(lvl.value), feet = parseInt(sq.value, 10);
      out.textContent = feet.toLocaleString('en-US') + ' sq ft';
      var base = Math.max(90, rate * feet), rows = [[lvl.getAttribute('data-name') + ' (' + feet.toLocaleString('en-US') + ' sq ft)', base]];
      var sum = base;
      $$('input[name=addon]:checked').forEach(function (c) { var v = parseFloat(c.value); rows.push([c.getAttribute('data-name'), v]); sum += v; });
      var f = $('#freq'), disc = parseFloat(f.value);
      if (disc) { var d = -sum * disc; rows.push([f.selectedOptions[0].getAttribute('data-name') + ' discount (' + Math.round(disc * 100) + '%)', d]); sum += d; }
      if ($('#rush').checked) { var r = sum * 0.2; rows.push(['Same-day rush (+20%)', r]); sum += r; }
      total.textContent = money(Math.round(sum * 100) / 100);
      bd.innerHTML = '';
      rows.forEach(function (r) {
        var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
        a.textContent = r[0]; b.textContent = (r[1] < 0 ? '−' : '') + money(Math.abs(Math.round(r[1] * 100) / 100));
        li.appendChild(a); li.appendChild(b); bd.appendChild(li);
      });
    }
    $('#calc').addEventListener('input', calc); $('#calc').addEventListener('change', calc);
    $('#quote-cta').addEventListener('click', function () { toast('Demo only – a real site would send this estimate to the business (' + total.textContent + ').'); });
    calc();
  })();

  /* ---------- 8. open now (America/Phoenix) ---------- */
  (function () {
    var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    // EXAMPLE hours, minutes from midnight; null = closed
    var HOURS = [[12 * 60, 20 * 60], null, [11 * 60, 21 * 60], [11 * 60, 21 * 60], [11 * 60, 21 * 60], [11 * 60, 22 * 60], [11 * 60, 22 * 60]];
    var fmtT = function (m) { var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap; };
    var tbody = $('#hours tbody');
    DAYS.forEach(function (d, i) {
      var tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td');
      th.scope = 'row'; th.textContent = d; td.textContent = HOURS[i] ? fmtT(HOURS[i][0]) + ' – ' + fmtT(HOURS[i][1]) : 'Closed';
      tr.appendChild(th); tr.appendChild(td); tr.setAttribute('data-day', i); tbody.appendChild(tr);
    });
    var dtf = (window.Intl && Intl.DateTimeFormat) ? new Intl.DateTimeFormat('en-US', { timeZone: 'America/Phoenix', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' }) : null;
    function phoenixNow() {
      if (!dtf) { var d = new Date(); return { day: d.getUTCDay(), sec: d.getUTCHours() * 3600 - 7 * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds() }; }
      var o = {}; dtf.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
      return { day: SHORT.indexOf(o.weekday), sec: (+o.hour % 24) * 3600 + (+o.minute) * 60 + (+o.second) };
    }
    var sim = null; // { day, sec, t0 }
    function now() {
      if (!sim) return phoenixNow();
      var el = Math.floor((Date.now() - sim.t0) / 1000), total = sim.day * 86400 + sim.sec + el, wk = ((total % 604800) + 604800) % 604800;
      return { day: Math.floor(wk / 86400), sec: wk % 86400 };
    }
    function status(day, sec) {
      var h = HOURS[day];
      if (h && sec >= h[0] * 60 && sec < h[1] * 60) return { state: 'open', left: h[1] * 60 - sec };
      if (h && sec < h[0] * 60) return { state: 'closed', next: 'today at ' + fmtT(h[0]) };
      for (var i = 1; i <= 7; i++) {
        var d = (day + i) % 7;
        if (HOURS[d]) return { state: 'closed', next: (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + fmtT(HOURS[d][0]) };
      }
      return { state: 'closed', next: '' };
    }
    function dur(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60, p2 = function (n) { return (n < 10 ? '0' : '') + n; }; return h ? h + 'h ' + p2(m) + 'm ' + p2(x) + 's' : m + 'm ' + p2(x) + 's'; }
    var badge = $('#open-badge'), title = $('#open-title'), sub = $('#open-sub'), live = $('#open-live'), clock = $('#clock-text'), lastState = '';
    function tick() {
      var n = now(), st = status(n.day, n.sec), cls, t, s;
      if (st.state === 'open') {
        var soon = st.left <= 3600; cls = soon ? 'soon' : 'open';
        t = soon ? 'Open now · closing soon' : 'Open now'; s = 'Closes in ' + dur(st.left) + ' (at ' + fmtT(HOURS[n.day][1]) + ')';
      } else { cls = 'closed'; t = 'Closed'; s = 'Closed – opens ' + st.next; }
      badge.className = 'badge ' + cls; title.textContent = t; sub.textContent = s;
      if (cls !== lastState) { live.textContent = t + '. ' + s; lastState = cls; }
      var hh = Math.floor(n.sec / 3600), mm = Math.floor(n.sec % 3600 / 60), ss = n.sec % 60;
      clock.textContent = (sim ? 'Preview: ' : 'Live Phoenix time: ') + SHORT[n.day] + ' ' + fmtT(hh * 60 + mm).replace(' ', ':' + (ss < 10 ? '0' : '') + ss + ' ');
      $$('#hours tr').forEach(function (tr) { if (+tr.getAttribute('data-day') === n.day) tr.setAttribute('aria-current', 'date'); else tr.removeAttribute('aria-current'); });
    }
    var dsel = $('#sim-day'), tin = $('#sim-time');
    function applySim() {
      if (dsel.value === 'live') { sim = null; tin.disabled = true; }
      else { var p = tin.value.split(':'); sim = { day: +dsel.value, sec: (+p[0]) * 3600 + (+p[1] || 0) * 60, t0: Date.now() }; tin.disabled = false; }
      lastState = ''; tick();
    }
    dsel.addEventListener('change', applySim); tin.addEventListener('input', applySim); tin.addEventListener('change', applySim);
    $$('[data-sim]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-sim');
        if (v === 'live') { dsel.value = 'live'; } else { var p = v.split(','); dsel.value = p[0]; tin.value = p[1]; }
        applySim();
      });
    });
    tick(); setInterval(tick, 250);
  })();

  /* ---------- 9. lightbox ---------- */
  (function () {
    var lb = $('#lb'), img = $('#lb-img'), cap = $('#lb-cap'), count = $('#lb-count'), stage = $('#lb-stage');
    var thumbs = $$('#gallery button'), idx = 0, opener = null;
    function show(i) {
      idx = (i + thumbs.length) % thumbs.length;
      var t = $('img', thumbs[idx]);
      img.src = t.getAttribute('data-full'); img.alt = t.alt;
      cap.textContent = t.alt + ' — Photo: ' + thumbs[idx].getAttribute('data-credit');
      count.textContent = (idx + 1) + ' / ' + thumbs.length;
      var n = new Image(); n.src = $('img', thumbs[(idx + 1) % thumbs.length]).getAttribute('data-full');
    }
    function open(i, from) {
      opener = from; show(i);
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lb-lock');
      $('#lb-close').focus();
    }
    function close() {
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lb-lock');
      if (opener) opener.focus();
    }
    thumbs.forEach(function (b, i) { b.addEventListener('click', function () { open(i, b); }); b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ': ' + $('img', b).alt); });
    $('#lb-close').addEventListener('click', close);
    $('#lb-prev').addEventListener('click', function () { show(idx - 1); });
    $('#lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage) close(); });
    onSwipe(stage, function (d) { show(idx + d); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      else if (e.key === 'Tab') {
        var f = $$('button', lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    });
  })();

  /* ---------- 10. reviews carousel ---------- */
  (function () {
    var car = $('#carousel'), track = $('#c-track'), slides = $$('.slide', track), dotsEl = $('#c-dots');
    var pp = $('#c-pp'), status = $('#c-status'), i = 0, timer = null, userPaused = reduced(), hover = false, focus = false, inView = true;
    slides.forEach(function (s, n) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'dot-b';
      b.setAttribute('aria-label', 'Go to review ' + (n + 1)); b.innerHTML = '<span></span>';
      b.addEventListener('click', function () { go(n); }); dotsEl.appendChild(b);
    });
    var dots = $$('.dot-b', dotsEl);
    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      slides.forEach(function (s, k) { if (k === i) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
      dots.forEach(function (d, k) { if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    }
    function paused() { return userPaused || hover || focus || !inView || reduced(); }
    function label() {
      pp.textContent = userPaused ? '▶' : '❚❚';
      pp.setAttribute('aria-label', userPaused ? 'Start automatic rotation' : 'Pause automatic rotation');
      status.textContent = userPaused ? 'Auto-rotation is off.' : (hover || focus ? 'Paused while you interact.' : 'Rotates every 5 seconds. Pauses on hover and focus.');
    }
    function loop() { clearInterval(timer); timer = setInterval(function () { if (!paused()) go(i + 1); }, 5000); }
    $('#c-prev').addEventListener('click', function () { go(i - 1); });
    $('#c-next').addEventListener('click', function () { go(i + 1); });
    pp.addEventListener('click', function () { userPaused = !userPaused; label(); loop(); });
    car.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; hover = true; label(); });
    car.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; hover = false; label(); loop(); });
    car.addEventListener('focusin', function (e) { if (!e.target.matches(':focus-visible')) return; focus = true; label(); });
    car.addEventListener('focusout', function () { focus = false; label(); loop(); });
    onSwipe($('#c-viewport'), function (d) { go(i + d); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }).observe(car);
    go(0); label(); loop();
  })();

  /* ---------- 13. instagram tiles ---------- */
  $$('.ig-tile').forEach(function (t) {
    t.addEventListener('click', function (e) {
      if (e.target.closest('.like')) return;
      var on = !t.classList.contains('show');
      $$('.ig-tile.show').forEach(function (o) { o.classList.remove('show'); });
      if (on) t.classList.add('show');
    });
    t.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === t) { e.preventDefault(); t.classList.toggle('show'); } });
  });
  $$('.like').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true', base = +b.getAttribute('data-likes');
      b.setAttribute('aria-pressed', on); $('.n', b).textContent = base + (on ? 1 : 0);
    });
  });

  /* ---------- 14. theme + fonts ---------- */
  (function () {
    var root = document.documentElement, mq = window.matchMedia('(prefers-color-scheme: dark)');
    var quick = $('#theme-quick'), status = $('#mode-status'), seg = $$('[data-mode]');
    function saved() { var s = store.get('featurelab-theme'); return (s === 'dark' || s === 'light') ? s : 'system'; }
    function effective() { var s = saved(); return s === 'system' ? (mq.matches ? 'dark' : 'light') : s; }
    function render() {
      var s = saved(), e = effective();
      if (s === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', s);
      seg.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === s); });
      quick.setAttribute('aria-label', e === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      status.textContent = s === 'system' ? 'Following your device setting (currently ' + e + ').' : 'Saved: ' + s + ' mode (remembered on this device).';
    }
    seg.forEach(function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-mode');
        if (m === 'system') store.del('featurelab-theme'); else store.set('featurelab-theme', m);
        render();
      });
    });
    quick.addEventListener('click', function () { store.set('featurelab-theme', effective() === 'dark' ? 'light' : 'dark'); render(); });
    if (mq.addEventListener) mq.addEventListener('change', render);
    render();

    var PAIRS = {
      editorial: ['"Playfair Display", Georgia, serif', '"Inter", system-ui, sans-serif'],
      bold: ['"Oswald", Impact, sans-serif', '"Lora", Georgia, serif'],
      modern: ['"Space Grotesk", system-ui, sans-serif', '"DM Sans", system-ui, sans-serif']
    };
    var sample = $('#brand-sample'), all = $('#font-all'), cur = 'editorial', pairBtns = $$('[data-pair]');
    function applyFonts() {
      var p = PAIRS[cur];
      sample.style.setProperty('--bh', p[0]); sample.style.setProperty('--bb', p[1]);
      if (all.checked) { root.style.setProperty('--font-head', p[0]); root.style.setProperty('--font-body', p[1]); }
      else { root.style.removeProperty('--font-head'); root.style.removeProperty('--font-body'); }
      pairBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pair') === cur); });
      setTopbar();
    }
    pairBtns.forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-pair'); applyFonts(); }); });
    all.addEventListener('change', applyFonts);
    applyFonts();
  })();
})();
