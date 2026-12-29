/* About Us: section entrances and the timeline photo that follows the scroll. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');

  var rise = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rise').forEach(function (el) { rise.observe(el); });

  var items = Array.from(document.querySelectorAll('.tl li'));
  var photos = document.querySelectorAll('.tl-photos img');
  var current = -1, waiting = false;
  function follow() {
    waiting = false;
    var middle = innerHeight * 0.5, best = 0, distance = Infinity;
    items.forEach(function (li, i) {
      var r = li.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - middle);
      if (d < distance) { distance = d; best = i; }
    });
    if (best === current) return;
    current = best;
    items.forEach(function (li, i) { li.classList.toggle('on', i === best); });
    photos.forEach(function (img, i) { img.classList.toggle('on', i === best); });
  }
  addEventListener('scroll', function () { if (!waiting) { waiting = true; requestAnimationFrame(follow); } }, { passive: true });
  addEventListener('resize', follow);
  follow();
})();
