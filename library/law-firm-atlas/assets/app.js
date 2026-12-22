document.getElementById('burger')?.addEventListener('click', function () {
  var nav = document.getElementById('nav');
  var open = nav.classList.toggle('open');
  this.setAttribute('aria-expanded', open ? 'true' : 'false');
});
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
