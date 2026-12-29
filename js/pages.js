/* What's On, Community and Achievements: day picker, copy buttons, compost steps, press list, photo rail. */
(function () {
  'use strict';
  var $ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Day picker: the same week every week, Monday to Sunday, opened at today */
  var list = document.querySelector('.days');
  if (list) {
    var tabs = $('button', list), start = tabs.findIndex(function (t) { return +t.dataset.day === new Date().getDay(); });
    tabs[start].querySelector('b').textContent = 'Today';
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { choose(tab, true); });
      tab.addEventListener('keydown', function (e) {
        var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 6 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        to = tabs[(to + 7) % 7]; to.focus(); choose(to, true);
      });
    });
    var choose = function (tab, play) {
      tabs.forEach(function (t) {
        var on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        panel.hidden = !on; panel.classList.toggle('play', on && play);
      });
    };
    choose(tabs[start], false);
  }

  /* Offers: copy the code */
  $('[data-code]').forEach(function (b) {
    var label = b.querySelector('span'), before = label.textContent, timer;
    b.addEventListener('click', function () {
      var code = b.dataset.code, say = function (t) {
        label.textContent = t; document.querySelector('.copied').textContent = t;
        clearTimeout(timer); timer = setTimeout(function () { label.textContent = before; }, 2200);
      };
      if (!navigator.clipboard) return say('Your code: ' + code);
      navigator.clipboard.writeText(code).then(function () { say('Copied'); }, function () { say('Your code: ' + code); });
    });
  });

  /* A list that changes the photo beside it */
  function follow(items, photos) {
    return function (n) {
      items.forEach(function (el, i) { el.classList.toggle('on', i === n); });
      photos.forEach(function (el, i) { el.classList.toggle('on', i === n); });
    };
  }
  var steps = $('.step');
  if (steps.length) {
    var showStep = follow(steps, $('.loop .loop-photos img'));
    steps.forEach(function (s, n) {
      s.querySelector('button').addEventListener('click', function () {
        showStep(n);
        steps.forEach(function (x, i) { x.querySelector('button').setAttribute('aria-expanded', i === n); });
      });
    });
  }
  var news = $('.news-grid li');
  if (news.length) {
    var showNews = follow(news, $('.news .loop-photos img'));
    news.forEach(function (li, n) {
      li.addEventListener('pointerenter', function () { showNews(n); });
      li.addEventListener('focusin', function () { showNews(n); });
    });
  }

  /* Photo rail: swipe, scroll sideways or use the arrows. No snapping. */
  var rail = document.querySelector('.rail');
  if (rail) {
    var arrows = $('[data-rail]');
    var check = function () {
      arrows[0].disabled = rail.scrollLeft < 4;
      arrows[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4;
    };
    arrows.forEach(function (b) {
      b.addEventListener('click', function () { rail.scrollBy({ left: b.dataset.rail * rail.clientWidth * .6, behavior: calm ? 'auto' : 'smooth' }); });
    });
    rail.addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    check();
  }
})();
