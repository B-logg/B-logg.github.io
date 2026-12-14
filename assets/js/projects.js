/* Project cards: play the project's representative video below the title on hover/focus.
   Charts: tooltip for any element with data-tip inside .pchart. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var saveData = navigator.connection && navigator.connection.saveData;

  function stop(card) {
    var v = card.querySelector('.pcard-media video');
    card.classList.remove('is-playing');
    if (!v) return;
    v.pause();
    try { v.currentTime = 0; } catch (e) { /* not seekable yet */ }
  }

  function play(card) {
    var visual = card.querySelector('.pcard-media');
    if (!visual) return;
    if (!visual.style.backgroundImage && visual.dataset.poster) {
      visual.style.backgroundImage = 'url("' + visual.dataset.poster + '")';
    }
    var src = card.dataset.preview;
    if (!src || reduce.matches || saveData) return;
    var v = visual.querySelector('video');
    if (!v) {
      v = document.createElement('video');
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.preload = 'auto';
      v.disablePictureInPicture = true;
      v.setAttribute('aria-hidden', 'true');
      v.addEventListener('playing', function () { card.classList.add('is-playing'); });
      v.src = src;
      visual.appendChild(v);
    }
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  document.querySelectorAll('.pcard').forEach(function (card) {
    var link = card.querySelector('.pcard-link');
    card.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') play(card); });
    card.addEventListener('pointerleave', function () { stop(card); });
    if (link) {
      link.addEventListener('focus', function () { play(card); });
      link.addEventListener('blur', function () { stop(card); });
    }
  });

  /* preload posters once the page is idle so the first hover is instant */
  window.addEventListener('load', function () {
    document.querySelectorAll('.pcard-media[data-poster]').forEach(function (el) {
      var img = new Image();
      img.src = el.dataset.poster;
      el.style.backgroundImage = 'url("' + el.dataset.poster + '")';
    });
  });

  var tip = null;
  function showTip(text, x, y) {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'pchart-tip';
      tip.setAttribute('role', 'status');
      document.body.appendChild(tip);
    }
    tip.textContent = text;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(window.innerWidth - w - 8, x + 14);
    var top = y - h - 12 < 8 ? y + 16 : y - h - 12;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
    tip.classList.add('is-on');
  }
  function hideTip() { if (tip) tip.classList.remove('is-on'); }

  document.querySelectorAll('.pchart-svg').forEach(function (svg) {
    svg.addEventListener('pointermove', function (e) {
      var t = e.target.closest('[data-tip]');
      if (t && svg.contains(t)) showTip(t.getAttribute('data-tip'), e.clientX, e.clientY);
      else hideTip();
    });
    svg.addEventListener('pointerleave', hideTip);
  });
  window.addEventListener('scroll', hideTip, { passive: true });
})();
