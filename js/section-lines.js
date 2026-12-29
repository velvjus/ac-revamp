/* Section selector: one faint line per section at the left edge; the current one grows longer and dark grey, the last one shrinks back.
   Point at a line to see its name, click it to go there. Away in the hero and the footer.
   A section joins the list when it has data-nav="Name". */
(function () {
  'use strict';
  var sections = Array.from(document.querySelectorAll('[data-nav]'));
  if (sections.length < 2) return;

  var nav = document.createElement('nav');
  nav.className = 'section-lines';
  nav.setAttribute('aria-label', 'Sections on this page');
  // Photos that load on the way can move the section, so check on arrival, unless the visitor scrolls or picks another
  var target = null, tries = 0;
  function goTo(section) { target = section; tries = 3; step(); }
  function step() {
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' });
  }
  addEventListener('scrollend', function () {
    if (!target) return;
    var off = target.getBoundingClientRect().top - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
    if (tries-- > 0 && Math.abs(off) > 4) step(); else target = null;
  });
  ['wheel', 'touchstart', 'keydown'].forEach(function (t) { addEventListener(t, function () { target = null; }, { passive: true }); });

  // One name label, moved to whichever line you point at
  var label = document.createElement('div');
  label.className = 'section-name';
  label.setAttribute('aria-hidden', 'true');
  function show(a) {
    var r = a.getBoundingClientRect(), moving = label.classList.contains('on');
    label.textContent = a.getAttribute('aria-label');
    if (!moving) label.style.transition = 'opacity .15s';
    label.style.transform = 'translateY(' + Math.round(r.top + r.height / 2 - label.offsetHeight / 2) + 'px)';
    label.offsetWidth;
    label.style.transition = '';
    label.classList.add('on');
  }
  function hide() { label.classList.remove('on'); }

  var links = sections.map(function (section, i) {
    if (!section.id) section.id = 'section-' + (i + 1);
    var a = document.createElement('a');
    a.href = '#' + section.id;
    a.setAttribute('aria-label', section.dataset.nav);
    a.addEventListener('pointerenter', function () { show(a); });
    a.addEventListener('focus', function () { if (a.matches(':focus-visible')) show(a); });
    a.addEventListener('blur', hide);
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      goTo(section);
    });
    nav.append(a);
    return a;
  });
  nav.addEventListener('pointerleave', hide);
  // Whole screen pixels at any zoom or display scale, otherwise some lines look thicker than others
  function measure() {
    var d = devicePixelRatio || 1, px = function (n) { return Math.max(1, Math.round(n * d)) / d; };
    var pitch = px(14), thin = px(2), half = pitch * sections.length / 2;
    var sizes = { top: Math.round((innerHeight / 2 - half) * d) / d, pitch: pitch, thin: thin, gap: Math.floor((pitch - thin) / 2 * d) / d };
    Object.keys(sizes).forEach(function (k) { nav.style.setProperty('--' + k, sizes[k] + 'px'); });
  }
  measure();
  document.body.append(nav, label);

  var waiting = false, current = -1, footer = document.querySelector('.ac-footer-section');
  function mark() {
    waiting = false;
    var line = innerHeight * .45, now = 0;
    // Plain white over the full-width photos, otherwise the lines take the opposite of what is behind them
    nav.classList.toggle('on-photo', sections.some(function (s) {
      var r = s.getBoundingClientRect();
      return s.matches('.acts') && r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
    }));
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) now = i; });
    // Away in the hero and in the footer
    var away = now === 0 || (footer && footer.getBoundingClientRect().top <= line);
    nav.classList.toggle('away', away);
    if (away) hide();
    if (now === current) return;
    if (links[current]) links[current].removeAttribute('aria-current');
    links[now].setAttribute('aria-current', 'true');
    current = now;
  }
  function ask() { if (!waiting) { waiting = true; requestAnimationFrame(mark); } }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', function () { measure(); ask(); });
  mark();
})();
