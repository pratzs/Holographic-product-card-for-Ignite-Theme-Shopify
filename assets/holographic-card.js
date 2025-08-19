/* Holographic Product Card – JS */
/* Adds cursor-follow sheen and subtle tilt to elements with [data-holo-card] */
(function () {
  if (window.__holoCardInitialized) return;
  window.__holoCardInitialized = true;

  var supportsPointer = typeof window !== 'undefined' && 'matchMedia' in window;
  var reducedMotion = supportsPointer && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function handlePointerMove(event) {
    var card = event.currentTarget;
    var rect = card.getBoundingClientRect();

    var clientX = (event.touches && event.touches[0] ? event.touches[0].clientX : event.clientX);
    var clientY = (event.touches && event.touches[0] ? event.touches[0].clientY : event.clientY);

    var x = clamp((clientX - rect.left) / rect.width, 0, 1);
    var y = clamp((clientY - rect.top) / rect.height, 0, 1);

    card.style.setProperty('--mx', (x * 100).toFixed(2) + '%');
    card.style.setProperty('--my', (y * 100).toFixed(2) + '%');

    if (!reducedMotion) {
      var tiltMax = 8; // deg
      var rotateY = (x - 0.5) * tiltMax * 2;
      var rotateX = (0.5 - y) * tiltMax * 2;
      card.style.transform = 'perspective(800px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
    }
  }

  function handleLeave(event) {
    var card = event.currentTarget;
    card.style.removeProperty('--mx');
    card.style.removeProperty('--my');
    if (!reducedMotion) {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    }
  }

  function bindCard(card) {
    if (!card || card.__holoBound) return;
    card.__holoBound = true;

    card.addEventListener('mousemove', handlePointerMove, { passive: true });
    card.addEventListener('mouseleave', handleLeave, { passive: true });
    card.addEventListener('touchstart', handlePointerMove, { passive: true });
    card.addEventListener('touchmove', handlePointerMove, { passive: true });
    card.addEventListener('touchend', handleLeave, { passive: true });
  }

  function init() {
    try {
      var cards = document.querySelectorAll('[data-holo-card]');
      if (!cards || !cards.length) return;
      for (var i = 0; i < cards.length; i++) bindCard(cards[i]);
    } catch (e) {
      // Fail silently; visual enhancement only
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

