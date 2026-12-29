/* Vancouver v2 – inspiration showcase by Kyle Agee. Vanilla JS, no dependencies, no network requests. */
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

  /* ---------- header: transparent over hero, solid after ---------- */
  (function () {
    var bar = $('#topbar'), hero = $('.hero');
    function update() {
      var limit = hero ? hero.offsetHeight - bar.offsetHeight - 10 : 40;
      bar.classList.toggle('solid', window.scrollY > limit);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ---------- scroll reveal ---------- */
  (function () {
    var els = $$('.reveal, .reveal-zoom');
    if (!('IntersectionObserver' in window) || reduced()) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- parallax (transform only; off for reduced motion) ---------- */
  (function () {
    var layers = $$('[data-parallax]');
    var ticking = false;
    function update() {
      ticking = false;
      layers.forEach(function (layer) {
        if (reduced()) { layer.style.transform = ''; return; }
        var host = layer.parentElement;
        var r = host.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var speed = parseFloat(layer.getAttribute('data-parallax')) || 0.12;
        var center = r.top + r.height / 2 - window.innerHeight / 2;
        layer.style.transform = 'translate3d(0,' + (-center * speed).toFixed(1) + 'px,0)';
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

  /* ---------- flip cards: tap toggles, aria-pressed tracks state ---------- */
  $$('.flip').forEach(function (card) {
    card.addEventListener('click', function () {
      var on = card.classList.toggle('on');
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });

  /* ---------- vibe tabs ---------- */
  var vibeTabs = (function () {
    var tablist = $('#vibe-tabs');
    if (!tablist) return { selectByName: function () {} };
    var tabs = $$('[role="tab"]', tablist);
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) {
          p.hidden = !on;
          if (on) $$('.reveal', p).forEach(function (el) { el.classList.add('in'); });
        }
      });
      if (focus) tabs[i].focus();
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
    return {
      selectByName: function (name) {
        var i = tabs.findIndex(function (t) { return t.id === 'tab-' + name; });
        if (i > -1) select(i, false);
      }
    };
  })();
  $$('[data-goto]').forEach(function (a) {
    a.addEventListener('click', function () { vibeTabs.selectByName(a.getAttribute('data-goto')); });
  });

  /* ---------- lightbox gallery ---------- */
  (function () {
    var items = $$('#gallery-grid .g-item');
    var lb = $('#lb'), img = $('#lb-img'), cap = $('#lb-cap'), cnt = $('#lb-count');
    var idx = 0, lastFocus = null;
    function show(i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      img.src = it.getAttribute('data-full');
      img.alt = $('img', it).alt;
      cap.textContent = it.getAttribute('data-caption');
      cnt.textContent = (idx + 1) + ' / ' + items.length;
    }
    function open(it) {
      lastFocus = it;
      show(items.indexOf(it));
      lb.hidden = false;
      requestAnimationFrame(function () { lb.classList.add('open'); });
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

  /* ---------- vote (local only) ---------- */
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
      for (var i = 0; i < 130; i++) parts.push({ x: window.innerWidth / 2 + (Math.random() - 0.5) * 200, y: window.innerHeight * 0.7, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3, c: colors[i % colors.length] });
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
