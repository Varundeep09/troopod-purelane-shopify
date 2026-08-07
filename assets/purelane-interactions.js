/**
 * Purelane Shopify Interactions
 * Contains extracted section-specific behaviour for the 5 assignment sections.
 */
document.addEventListener('DOMContentLoaded', function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  var revs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { 
        if (e.isIntersecting) { 
          e.target.classList.add('in'); 
          ro.unobserve(e.target); 
        } 
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    revs.forEach(function (el) { ro.observe(el); });
  } else {
    revs.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- hero stage: 1 -> 2 -> 3 products ---------- */
  var hstage = document.getElementById('hstage');
  if (hstage) {
    var hs = [].slice.call(hstage.querySelectorAll('.hslide'));
    var hd = [].slice.call(document.querySelectorAll('#hdots button'));
    var hi = 0, htimer = null;
    function hgo(n) {
      hi = (n + hs.length) % hs.length;
      hs.forEach(function (s, i) { s.classList.toggle('on', i === hi); });
      hd.forEach(function (d, i) { d.classList.toggle('on', i === hi); });
    }
    function hplay() { if (!htimer && !reduce) htimer = setInterval(function () { hgo(hi + 1); }, 3800); }
    function hstop() { if (htimer) { clearInterval(htimer); htimer = null; } }
    hd.forEach(function (d, i) {
      d.addEventListener('click', function () { hstop(); hgo(i); hplay(); });
    });
    hstage.addEventListener('mouseenter', hstop);
    hstage.addEventListener('mouseleave', hplay);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? hplay() : hstop(); });
      }, { threshold: 0.2 }).observe(hstage);
    } else { hplay(); }
  }

  /* ---------- product rotator (best selling combos) ---------- */
  var rot = document.getElementById('rot');
  if (rot) {
    var rimgs = [].slice.call(rot.querySelectorAll('.frame .pimg'));
    var rdots = [].slice.call(rot.querySelectorAll('.dots i'));
    var rcapB = rot.querySelector('.cap b');
    var rcapS = rot.querySelector('.cap span');
    var ri = 0, rtimer = null;
    function rstep() {
      rimgs[ri].classList.remove('on');
      if (rdots[ri]) rdots[ri].classList.remove('on');
      ri = (ri + 1) % rimgs.length;
      rimgs[ri].classList.add('on');
      if (rdots[ri]) rdots[ri].classList.add('on');
      rcapB.innerHTML = rimgs[ri].getAttribute('data-name');
      rcapS.textContent = rimgs[ri].getAttribute('data-note');
    }
    if (!reduce) {
      var rio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !rtimer) rtimer = setInterval(rstep, 2900);
          else if (!e.isIntersecting && rtimer) { clearInterval(rtimer); rtimer = null; }
        });
      }, { threshold: 0.25 });
      rio.observe(rot);
    }
  }

  /* ---------- keyboard navigation for scroll rails ---------- */
  var rails = document.querySelectorAll('[tabindex=\"0\"]');
  rails.forEach(function (rail) {
    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rail.scrollBy({ left: -300, behavior: 'smooth' });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        rail.scrollBy({ left: 300, behavior: 'smooth' });
      }
    });
  });
});
