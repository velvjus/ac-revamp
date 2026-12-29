/**
 * Must Try and What's On: drag the row sideways with a mouse on small screens.
 * Photo movement lives in js/motion.js.
 */

(function () {
  'use strict';

  // =========================================================================
  // Mobile Horizontal Drag-to-Scroll Support
  // =========================================================================
  var carousels = document.querySelectorAll('.must-try-grid, .whats-on-grid');
  carousels.forEach(function (slider) {
    var isDown = false;
    var startX = 0;
    var scrollLeft = 0;

    slider.addEventListener('mousedown', function (e) {
      if (window.innerWidth > 768) return;
      isDown = true;
      slider.classList.add('is-dragging');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', function () {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mouseup', function () {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - slider.offsetLeft;
      var walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    });
  });
})();
