/**
 * Shared motion (home and the subpages): photos that move slower than their frames, and entrances.
 * Scrolling itself is left to the browser. Skipped when the visitor asks for less motion.
 */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var root = document.documentElement;
  root.classList.add('motion');

  /* ---- Parallax ---- [what is measured, distance in px at the screen edge, what receives --drift] */
  var items = [];
  function add(measure, distance, target) {
    document.querySelectorAll(measure).forEach(function (el) {
      var t = target ? el.querySelector(target) : el;
      if (t) items.push({ el: el, t: t, by: distance, now: null, seen: false });
    });
  }
  add('.must-try-media-frame', 34, 'img');
  add('.more-things-stage', 46);
  add('.more-things-mobile-img', 26, 'img');
  add('.brands-carousel-stage', 34);
  add('.app-panel', 60, '.app-photo');
  add('.app-panel', -34, '.app-phone');
  add('.drift', 34, 'img');
  add('.foot-scene', 50, '.foot-film');
  document.querySelectorAll('.whats-on-card').forEach(function (card, i) {
    items.push({ el: card.parentElement, t: card, by: i % 2 ? -26 : 0, now: null, seen: false });
  });
  items = items.filter(function (i) { return i.by; });

  var hero = document.getElementById('heroSection');
  var last = 0, frame = 0, heroNow = 0;
  function tick(now) {
    var dt = Math.min(.05, (now - last) / 1000 || .016), ease = 1 - Math.exp(-dt * 10), vh = innerHeight, moving = false;
    last = now;
    // read everything first, then write, so the browser lays the page out once
    var rects = items.map(function (i) { return i.el.getBoundingClientRect(); });
    var heroGoal = hero ? Math.min(1, scrollY / hero.offsetHeight) : 0;
    items.forEach(function (i, k) {
      var r = rects[k];
      if (r.bottom < -200 || r.top > vh + 200 || !r.height) { i.now = null; return; }
      var goal = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2))) * -i.by;
      i.now = i.now === null ? goal : i.now + (goal - i.now) * ease;
      if (Math.abs(goal - i.now) > .1) moving = true; else i.now = goal;
      i.t.style.setProperty('--drift', i.now.toFixed(2) + 'px');
    });
    if (hero && (heroGoal < 1 || heroNow < 1)) {
      heroNow += (heroGoal - heroNow) * ease;
      if (Math.abs(heroGoal - heroNow) > .0005) moving = true; else heroNow = heroGoal;
      hero.style.setProperty('--leave', heroNow.toFixed(4));
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
  }
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake, { passive: true });
  wake();

  /* ---- Entrances: a whole group plays once, its parts one after another ---- */
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.must-try-header, .must-try-grid, .whats-on-header, .whats-on-grid, .more-things-header, .more-things-grid, .brands-header-wrap, .brands-carousel-stage, .app-panel, .foot-scene, .ac-footer-grid').forEach(function (group) {
    group.classList.add('enter');
    Array.from(group.children).forEach(function (c, i) { c.style.setProperty('--i', i); });
    seen.observe(group);
  });
})();
