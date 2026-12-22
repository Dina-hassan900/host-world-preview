document.getElementById('burger')?.addEventListener('click', function () {
  var nav = document.getElementById('nav');
  var open = nav.classList.toggle('open');
  this.setAttribute('aria-expanded', open ? 'true' : 'false');
});
/* a gallery that opens: one dialog, the picture swapped in, Escape closes it */
(function () {
  var panel = document.querySelector('[data-lightbox-panel]');
  if (!panel) return;
  var big = panel.querySelector('img');
  document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      if (!img) return;
      big.src = img.src; big.alt = img.alt || '';
      panel.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  var close = function () { panel.classList.remove('open'); document.body.style.overflow = ''; };
  panel.addEventListener('click', function (e) { if (e.target === panel || e.target.hasAttribute('data-lightbox-close')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
/* a booking request: the slot is chosen here, the owner confirms it */
(function () {
  var box = document.querySelector('[data-slots]');
  if (!box) return;
  var chosen = document.querySelector('[data-slot-chosen]');
  var copy = (window.HW_CONTENT && window.HW_CONTENT.copy[window.HW_LANG || 'ar']) || null;
  box.querySelectorAll('[data-slot]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      box.querySelectorAll('[data-slot]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      if (!chosen) return;
      var page = document.body.getAttribute('data-page') || 'contact';
      var dict = copy && copy[page] && copy[page].booking;
      var template = dict && dict.chosen;
      chosen.textContent = template ? template.replace('{slot}', btn.textContent.trim()) : btn.textContent.trim();
    });
  });
})();
/* before and after on one handle, by pointer or by keyboard */
(function () {
  var ba = document.querySelector('[data-ba]');
  if (!ba) return;
  var after = ba.querySelector('.after');
  var range = ba.querySelector('[data-ba-range]');
  if (!after || !range) return;
  var apply = function () { after.style.clipPath = 'inset(0 0 0 ' + range.value + '%)'; };
  range.addEventListener('input', apply);
  apply();
})();
/* the calculator: the pack names the inputs and the rate, this does the sum */
(function () {
  var calc = document.querySelector('[data-calc]');
  if (!calc) return;
  var out = calc.querySelector('[data-calc-out]');
  var inputs = Array.prototype.slice.call(calc.querySelectorAll('[data-calc-input]'));
  var fromCopy = function () {
    var page = document.body.getAttribute('data-page') || 'contact';
    var dict = window.HW_CONTENT && window.HW_CONTENT.copy[window.HW_LANG || 'ar'];
    return (dict && dict[page] && dict[page].calc) || null;
  };
  var rate = Number(calc.getAttribute('data-rate')) || 0;
  var unit = calc.getAttribute('data-unit') || '';
  var currency = calc.getAttribute('data-currency') || '';
  var sync = function () {
    var c = fromCopy();
    if (!c) return;
    rate = Number(c.rate) || rate;
    unit = c.unit || unit;
    currency = c.currency || currency;
  };
  var sum = function () {
    sync();
    var total = inputs.reduce(function (acc, el) { return acc * (Number(el.value) || 0); }, 1);
    var value = Math.round(total * rate);
    out.textContent = value.toLocaleString() + ' ' + (currency || unit);
  };
  inputs.forEach(function (el) { el.addEventListener('input', sum); });
  document.addEventListener('hw:lang', sum);
  sum();
})();
/* tabs: one panel at a time, keyboard reachable because they are real buttons */
(function () {
  document.querySelectorAll('[data-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var list = btn.parentElement;
      list.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      var section = list.parentElement;
      section.querySelectorAll('.tabpanel').forEach(function (p) {
        p.hidden = p.getAttribute('aria-labelledby') !== btn.id;
      });
    });
  });
})();
/* the category bar marks the section the visitor is reading */
(function () {
  var bar = document.querySelector('[data-catbar]');
  if (!bar) return;
  var links = Array.prototype.slice.call(bar.querySelectorAll('a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + entry.target.id); });
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();
/* the enquiry form posts to the platform, and says so in the reader's language */
document.querySelectorAll('form[data-enquiry]').forEach(function (f) {
  var t = function (path) {
    var node = window.HW_CONTENT && window.HW_CONTENT.copy[window.HW_LANG || 'ar'];
    var parts = String(path).split('.');
    var page = document.body.getAttribute('data-page');
    node = node && node[page] && node[page].form;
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
      if (button) button.disabled = false;
      if (hint) hint.textContent = t('error');
    });
  });
});
