document.getElementById('burger')?.addEventListener('click', function () {
  const nav = document.getElementById('nav');
  const open = nav.classList.toggle('open');
  this.setAttribute('aria-expanded', open ? 'true' : 'false');
});

/* motion is a courtesy, not a requirement: anyone who asks their device for
   less movement gets the page still and complete */
(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) return;
  var alt = document.querySelector('.hero-shot img.alt');
  if (alt) {
    var on = false;
    setInterval(function () {
      on = !on;
      alt.classList.toggle('on', on);
    }, 7000);
  }
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  var blocks = [].slice.call(document.querySelectorAll('section > .wrap > *')).filter(function (el) {
    return !el.querySelector('h1');
  });
  blocks.forEach(function (el) {
    /* what is already on screen is shown at once: the reveal is for what comes
       up as the visitor scrolls, never a page that hides its own content */
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    io.observe(el);
  });
  /* and if anything goes wrong with the observer, nothing stays hidden */
  setTimeout(function () {
    blocks.forEach(function (el) { el.classList.add('in'); });
  }, 4000);
})();
