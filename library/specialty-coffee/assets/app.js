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

/* the enquiry form: on the library it says so in the reader's language, and on a
   delivered site it posts to the platform and answers in that same language */
document.querySelectorAll('form[data-enquiry]').forEach(function (f) {
  var t = function (path) {
    var node = window.HW_CONTENT && window.HW_CONTENT.copy[window.HW_LANG || 'ar'];
    var page = document.body.getAttribute('data-page');
    node = node && node[page] && node[page].form;
    var parts = String(path).split('.');
    for (var i = 0; i < parts.length && node != null; i += 1) node = node[parts[i]];
    return typeof node === 'string' ? node : '';
  };
  var button = f.querySelector('button[type=submit]');
  var hint = f.querySelector('.hint');
  var demo = f.getAttribute('action').indexOf('__ENQUIRY_URL__') !== -1;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (demo) {
      if (hint) hint.textContent = t('hint');
      return;
    }
    var body = {};
    new FormData(f).forEach(function (v, k) { body[k] = v; });
    if (button) { button.disabled = true; }
    fetch(f.getAttribute('action'), {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      f.innerHTML = '<p class="hint">' + t('done') + '</p>';
    }).catch(function () {
      if (button) { button.disabled = false; }
      if (hint) { hint.textContent = t('error'); }
    });
  });
});
