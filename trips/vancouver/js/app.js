/* Vancouver trip pitch by Kyle Agee. Vanilla JS, no dependencies, no network requests. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = function () { return reduceMQ.matches; };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- dark mode ---------- */
  (function () {
    var btn = $('#theme-toggle');
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    function effective() {
      var t = document.documentElement.getAttribute('data-theme');
      return t || (mq.matches ? 'dark' : 'light');
    }
    function label() {
      var dark = effective() === 'dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
      var next = effective() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('van-trip-theme', next);
      label();
    });
    if (mq.addEventListener) mq.addEventListener('change', label);
    label();
  })();

  /* ---------- scroll reveal ---------- */
  (function () {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduced()) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- parallax (transform only; off for reduced motion) ---------- */
  (function () {
    var pairs = [[$('#hero-media'), $('.hero')], [$('#vote-bg'), $('#vote')]];
    var ticking = false;
    function update() {
      ticking = false;
      if (reduced()) { pairs.forEach(function (p) { if (p[0]) p[0].style.transform = ''; }); return; }
      pairs.forEach(function (p) {
        var layer = p[0], host = p[1];
        if (!layer || !host) return;
        var r = host.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        var shift = (progress - 0.5) * r.height * 0.12;
        layer.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', update);
    update();
  })();

  /* ---------- nav highlight ---------- */
  (function () {
    var links = $$('.nav a');
    if (!('IntersectionObserver' in window) || !links.length) return;
    var map = {};
    links.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) map[s.id] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          if (map[en.target.id]) map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  })();

  /* ---------- flip cards: tap toggles (hover + focus-visible handled in CSS) ---------- */
  $$('.flip').forEach(function (card) {
    card.addEventListener('click', function () { var on = card.classList.toggle('on'); card.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  });

  /* ---------- generic tabs helper ---------- */
  function setupTabs(tablist, onChange) {
    var tabs = $$('[role="tab"]', tablist);
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) tabs[i].focus();
      if (onChange) onChange(i);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i, false); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
    return { select: select, tabs: tabs };
  }
  setupTabs($('#day-tabs'));

  /* ---------- hike filters ---------- */
  (function () {
    var btns = $$('#hike-filters button'), cards = $$('#hike-grid .hike'), count = $('#hike-count');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter'), shown = 0;
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        cards.forEach(function (c) {
          var stretch = c.getAttribute('data-stretch') === 'true';
          var show = f === 'all' || (f === 'stretch' ? stretch : (!stretch && c.getAttribute('data-level') === f));
          c.hidden = !show;
          if (show) { shown++; c.classList.add('in'); }
        });
        count.textContent = 'Showing ' + shown + (shown === 1 ? ' hike' : ' hikes');
      });
    });
  })();

  /* ---------- gallery filters + lightbox ---------- */
  (function () {
    var fbtns = $$('#gal-filters button'), items = $$('#gallery .g-item');
    fbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-gal');
        fbtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-cat') === f); });
      });
    });

    var lb = $('#lb'), img = $('#lb-img'), cap = $('#lb-cap'), cnt = $('#lb-count');
    var list = [], idx = 0, lastFocus = null;
    function visible() { return items.filter(function (it) { return !it.hidden; }); }
    function show(i) {
      idx = (i + list.length) % list.length;
      var it = list[idx];
      img.src = it.getAttribute('data-full');
      img.alt = $('img', it).alt;
      cap.textContent = it.getAttribute('data-caption');
      cnt.textContent = (idx + 1) + ' / ' + list.length;
    }
    function open(it) {
      list = visible();
      lastFocus = it;
      show(list.indexOf(it));
      lb.hidden = false;
      requestAnimationFrame(function () { lb.classList.add('open'); });
      document.body.style.overflow = '';
      $('#lb-close').focus();
    }
    function close() {
      lb.classList.remove('open');
      var done = function () { lb.hidden = true; };
      if (reduced()) done(); else setTimeout(done, 250);
      if (lastFocus) lastFocus.focus();
    }
    items.forEach(function (it) { it.addEventListener('click', function () { open(it); }); });
    $('#lb-close').addEventListener('click', close);
    $('#lb-prev').addEventListener('click', function () { show(idx - 1); });
    $('#lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      else if (e.key === 'Tab') {
        var f = $$('button', lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var sx = null, sy = null;
    lb.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; sx = e.clientX; sy = e.clientY; });
    lb.addEventListener('pointercancel', function () { sx = null; });
    lb.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) show(idx + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------- cost calculator ---------- */
  (function () {
    var FX = 1.4339; // CAD per 1 USD, Bank of Canada, Dec 24, 2026
    var AIRBNB_FEES = 200;
    var TRANSIT_CAD = 11.60 + 5.10 + 3.50 * 6;
    var people = 5, lodging = 'airbnb';
    var nights = $('#nights'), flight = $('#flight'), food = $('#food'), buffer = $('#buffer');
    var airbnbRate = $('#airbnb-rate'), hotelRate = $('#hotel-rate');
    var acts = $$('[data-act]');
    var fmt = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

    function calc() {
      var n = parseInt(nights.value, 10) || 3;
      var fl = Math.max(0, parseFloat(flight.value) || 0);
      var foodDay = parseFloat(food.value) || 0;
      $('#food-out').textContent = foodDay;
      var rooms = Math.ceil(people / 2);
      var airNight = Math.max(0, parseFloat(airbnbRate.value) || 0);
      var hotelNight = Math.max(0, parseFloat(hotelRate.value) || 0);
      var lodgeCAD = lodging === 'airbnb' ? airNight * n + AIRBNB_FEES : hotelNight * rooms * n;
      var actCAD = acts.reduce(function (s, c) { return s + (c.checked ? parseFloat(c.getAttribute('data-act')) : 0); }, 0);
      var days = n + 1;
      var rows = [
        ['Flights PHX ↔ YVR', fl, 'c-flight'],
        ['Lodging (' + (lodging === 'airbnb' ? 'Airbnb, whole place' : rooms + ' hotel room' + (rooms > 1 ? 's' : '')) + ', ' + n + ' nights)', (lodgeCAD / FX) / people, 'c-lodge'],
        ['Transit', TRANSIT_CAD / FX, 'c-transit'],
        ['Activities', actCAD / FX, 'c-act'],
        ['Food (' + days + ' days)', (foodDay * days) / FX, 'c-food']
      ];
      var sub = rows.reduce(function (s, r) { return s + r[1]; }, 0);
      if (buffer.checked) rows.push(['Buffer (10%)', sub * 0.10, 'c-buf']);
      var total = rows.reduce(function (s, r) { return s + r[1]; }, 0);
      $('#out-pp').textContent = fmt(total);
      $('#out-group').textContent = fmt(total * people);
      $('#out-group-lbl').textContent = 'Group of ' + people;
      $('#people-out').textContent = people;
      $('#out-rows').innerHTML = rows.map(function (r) {
        return '<tr><th scope="row">' + r[0] + '</th><td class="num">' + fmt(r[1]) + '</td><td class="num">' + fmt(r[1] * people) + '</td></tr>';
      }).join('') + '<tr><th scope="row"><strong>Total</strong></th><td class="num"><strong>' + fmt(total) + '</strong></td><td class="num"><strong>' + fmt(total * people) + '</strong></td></tr>';
      $('#out-bar').innerHTML = rows.map(function (r) { return '<i class="' + r[2] + '" style="width:' + (total ? (r[1] / total * 100).toFixed(2) : 0) + '%"></i>'; }).join('');
      $('#out-note').textContent = 'Estimates in USD at 1 USD = ' + FX + ' CAD. Lodging total C$' + Math.round(lodgeCAD).toLocaleString('en-US') + ' split ' + people + ' ways. Hotel assumes 2 people per room. Food counted for nights + 1 days.';
    }
    $('#people-minus').addEventListener('click', function () { people = Math.max(1, people - 1); calc(); });
    $('#people-plus').addEventListener('click', function () { people = Math.min(12, people + 1); calc(); });
    $$('[data-lodging]').forEach(function (b) {
      b.addEventListener('click', function () {
        lodging = b.getAttribute('data-lodging');
        $$('[data-lodging]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        calc();
      });
    });
    [[airbnbRate, 'airbnb'], [hotelRate, 'hotel']].forEach(function (pair) {
      pair[0].addEventListener('input', function () {
        lodging = pair[1];
        $$('[data-lodging]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-lodging') === lodging ? 'true' : 'false'); });
      });
    });
    [nights, airbnbRate, hotelRate, flight, food, buffer].concat(acts).forEach(function (el) { el.addEventListener('input', calc); el.addEventListener('change', calc); });
    $('#calc').addEventListener('submit', function (e) { e.preventDefault(); });
    $('#calc-reset').addEventListener('click', function () {
      people = 5; lodging = 'airbnb'; nights.value = '3'; airbnbRate.value = '400'; hotelRate.value = '400'; flight.value = '450'; food.value = '85'; buffer.checked = true;
      acts.forEach(function (c, i) { c.checked = i < 3; });
      $$('[data-lodging]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-lodging') === 'airbnb' ? 'true' : 'false'); });
      calc();
    });
    calc();
  })();

  /* ---------- packing checklist (in-memory only) ---------- */
  (function () {
    var boxes = $$('.cl input[type="checkbox"]'), status = $('#cl-status'), bar = $('#cl-bar');
    function update() {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      status.textContent = done + ' of ' + boxes.length + ' checked';
      bar.style.width = (boxes.length ? done / boxes.length * 100 : 0) + '%';
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    $('#cl-reset').addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); update(); });
    update();
  })();

  /* ---------- vote ---------- */
  (function () {
    var btn = $('#vote-yes'), conf = $('#vote-confirm'), tally = $('#vote-tally'), votes = 0;
    btn.addEventListener('click', function () {
      votes++;
      btn.setAttribute('aria-pressed', 'true');
      conf.hidden = false;
      tally.textContent = votes === 1 ? 'Your vote is showing on this screen. Text Kyle to lock it in.' : 'Tapped ' + votes + ' times. Enthusiasm noted!';
      if (!reduced()) confetti();
    });
    function confetti() {
      var c = $('#confetti'), ctx = c.getContext('2d');
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = window.innerWidth * dpr; c.height = window.innerHeight * dpr;
      c.style.width = window.innerWidth + 'px'; c.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.hidden = false;
      var colors = ['#f0b95a', '#4fd1b5', '#ffffff', '#ef6c4d', '#0f6b5c'];
      var parts = [];
      for (var i = 0; i < 120; i++) parts.push({ x: window.innerWidth / 2 + (Math.random() - 0.5) * 200, y: window.innerHeight * 0.7, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3, c: colors[i % colors.length] });
      var start = performance.now();
      function frame(t) {
        var el = t - start;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        parts.forEach(function (p) {
          p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - el / 2600);
          ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore();
        });
        if (el < 2600) requestAnimationFrame(frame); else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); c.hidden = true; }
      }
      requestAnimationFrame(frame);
    }
  })();

  /* ---------- mobile bar: hide while the vote section is on screen ---------- */
  (function () {
    var bar = $('#mobilebar'), vote = $('#vote');
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (en) { bar.classList.toggle('hide', en[0].isIntersecting); }, { threshold: 0.25 }).observe(vote);
  })();
})();
