/**
 * Activities section.
 * The page scrolls normally the whole time: nothing here calls scrollTo on its own.
 * Scroll position picks the activity; the photo then finishes its change by itself,
 * so stopping anywhere always leaves one complete photo on screen.
 */
(function () {
  'use strict';
  var section = document.getElementById('activitiesParallaxSection');
  if (!section) return;
  var stage = section.querySelector('.acts-stage');
  var acts = Array.from(section.querySelectorAll('.act'));
  var links = Array.from(section.querySelectorAll('.acts-nav a'));
  var photos = acts.map(function (a) { return a.querySelector('.act-photo'); });
  var n = acts.length;
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var SPEED = 8.5;               // higher = photo changes finish sooner
  var index = -1, shown = 0, velocity = 0, drift = 0, last = 0, frame = 0;

  section.style.setProperty('--n', n);
  photos.forEach(function (p, i) { p.style.zIndex = i; });
  section.classList.add('is-live');

  function track() { return section.offsetHeight - stage.offsetHeight; }
  function position() {          // 0 to n: whole part = activity, remainder = progress within it
    return Math.max(0, Math.min(n - .001, -section.getBoundingClientRect().top / track() * n));
  }

  function choose(pos) {
    var next = Math.floor(pos);
    // a small overlap so tiny movements at a boundary do not flicker between two photos
    if (index >= 0 && Math.abs(next - index) === 1) {
      var edge = Math.max(next, index);
      if (Math.abs(pos - edge) < .06) next = index;
    }
    if (next === index) return;
    index = next;
    acts.forEach(function (a, i) {
      a.classList.toggle('on', i === index);
      a.classList.toggle('past', i < index);
    });
    links.forEach(function (l, i) {
      if (i === index) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
  }

  function draw(pos) {
    photos.forEach(function (p, i) {
      var t = i === 0 ? 1 : Math.max(0, Math.min(1, shown - i + 1));
      var covered = i < n - 1 ? Math.max(0, Math.min(1, shown - i)) : 0;
      p.hidden = t <= 0 || covered >= 1;
      p.style.setProperty('--t', t.toFixed(4));
      // slow drift with the scroll, plus a counter-move while one photo passes over another
      var d = calm.matches ? 0 : Math.max(-1, Math.min(1, drift - i - .5)) * -3.5 + (1 - t) * 4 - covered * 4;
      p.style.setProperty('--drift', Math.max(-7, Math.min(7, d)).toFixed(3) + '%');
    });
    links.forEach(function (l, i) {
      l.style.setProperty('--fill', Math.max(0, Math.min(1, pos - i)).toFixed(3));
    });
  }

  function tick(now) {
    var dt = Math.min(.034, (now - last) / 1000 || .016);
    last = now;
    var pos = position();
    choose(pos);
    if (calm.matches) { shown = index; velocity = 0; drift = pos; }
    else {
      velocity += ((index - shown) * SPEED * SPEED - 2 * SPEED * velocity) * dt;   // eases in and out, no overshoot
      shown += velocity * dt;
      drift += (pos - drift) * (1 - Math.exp(-dt * 9));
    }
    var settled = Math.abs(index - shown) < .0008 && Math.abs(velocity) < .003 && Math.abs(pos - drift) < .001;
    if (settled) { shown = index; velocity = 0; drift = pos; }
    draw(pos);
    frame = settled ? 0 : requestAnimationFrame(tick);
  }
  function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }

  function go(i, how) {
    var top = section.getBoundingClientRect().top + scrollY + track() * (i + .3) / n;
    scrollTo({ top: top, behavior: calm.matches ? 'instant' : how });
  }
  links.forEach(function (l, i) {
    l.addEventListener('click', function (e) { e.preventDefault(); go(i, 'smooth'); });
  });
  // Menu links such as #do-river-cruise open the page at that activity
  var names = acts.map(function (a) { return '#do-' + a.querySelector('.act-btn').hash.replace('#explore-', ''); });
  function fromHash(how) { var i = names.indexOf(location.hash); if (i > -1) go(i, how); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="#do-"]'), i = a ? names.indexOf(a.hash) : -1;
    if (i > -1 && a.pathname === location.pathname) { e.preventDefault(); history.replaceState(null, '', a.hash); go(i, 'smooth'); }
  });
  if (document.readyState === 'complete') fromHash('instant'); else addEventListener('load', function () { fromHash('instant'); });
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake, { passive: true });
  choose(position()); shown = index; drift = position(); draw(drift);
})();
