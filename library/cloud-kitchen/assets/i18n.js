/* Which language this page speaks.
   The market decides: Egypt reads Arabic, the United States English, France
   French, the Netherlands Dutch. The order is the visitor's own choice first
   (the switch, or the market they picked on the site), then the market they
   arrived from, then their browser and clock. Nothing here needs the site:
   a template delivered to a buyer's own domain still reads the browser. */
(function () {
  var D = window.HW_CONTENT;
  if (!D) return;
  var OWN = 'hostworld-template-market', SITE = 'hostworld-market';
  var read = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  var write = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var fromUrl = function () {
    try { var m = new URLSearchParams(location.search).get('market'); return m ? m.toUpperCase() : ''; } catch (e) { return ''; }
  };
  var fromBrowser = function () {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(function (l) {
      return String(l).slice(0, 2).toLowerCase();
    });
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] === 'fr') return 'FR';
      if (list[i] === 'nl') return 'NL';
      if (list[i] === 'ar') return 'EG';
      if (list[i] === 'en') return 'US';
    }
    return '';
  };
  var fromClock = function () {
    var z = '';
    try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/Paris|Brussels|Luxembourg|Monaco/.test(z)) return 'FR';
    if (/Amsterdam/.test(z)) return 'NL';
    if (/Cairo|Riyadh|Dubai|Kuwait|Qatar|Bahrain|Muscat|Amman|Beirut|Baghdad|Damascus|Gaza|Hebron|Tripoli|Tunis|Algiers|Casablanca|Nouakchott|Mogadishu|Djibouti|Comoro/.test(z)) return 'EG';
    if (/^America\/|^US\//.test(z)) return 'US';
    return '';
  };
  var chosen = function () { return fromUrl() || read(OWN) || read(SITE) || ''; };
  var guess = function () { return chosen() || fromBrowser() || fromClock() || 'EG'; };
  var langFor = function (code) { return D.marketLang[String(code || '').toUpperCase()] || 'ar'; };
  var get = function (path) {
    var node = D.copy[langFor(current)];
    var parts = String(path).split('.');
    for (var i = 0; i < parts.length && node != null; i += 1) node = node[parts[i]];
    return node;
  };
  var current = 'EG';

  var ITEM = {
    cards: function (it) {
      var d = document.createElement('div');
      d.className = 'card';
      var h = document.createElement('h3'); h.textContent = it.h || '';
      var p = document.createElement('p'); p.textContent = it.p || '';
      d.appendChild(h); d.appendChild(p);
      if (it.cap) { var c = document.createElement('p'); c.className = 'cap'; c.textContent = it.cap; d.appendChild(c); }
      return d;
    },
    steps: function (it, i) {
      var d = document.createElement('div');
      d.className = 'card';
      var n = document.createElement('p'); n.className = 'num'; n.textContent = '0' + (i + 1);
      var h = document.createElement('h3'); h.textContent = it.h || '';
      var p = document.createElement('p'); p.textContent = it.p || '';
      d.appendChild(n); d.appendChild(h); d.appendChild(p);
      return d;
    },
    rows: function (it) {
      var li = document.createElement('li');
      var b = document.createElement('b'); b.textContent = it.name || '';
      if (it.sub) { var s = document.createElement('span'); s.className = 'sub'; s.textContent = it.sub; b.appendChild(s); }
      var p = document.createElement('span'); p.className = 'p'; p.textContent = it.price || '';
      li.appendChild(b); li.appendChild(p);
      return li;
    }
  };

  function apply(code) {
    current = String(code || '').toUpperCase();
    var lang = langFor(current);
    var root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i += 1) {
      var v = get(nodes[i].getAttribute('data-i18n'));
      if (typeof v === 'string') nodes[i].textContent = v;
    }
    var contents = document.querySelectorAll('[data-i18n-content]');
    for (var c = 0; c < contents.length; c += 1) {
      var cv = get(contents[c].getAttribute('data-i18n-content'));
      if (typeof cv === 'string') contents[c].setAttribute('content', cv);
    }
    var alts = document.querySelectorAll('[data-i18n-alt]');
    for (var a = 0; a < alts.length; a += 1) {
      var av = get(alts[a].getAttribute('data-i18n-alt'));
      if (typeof av === 'string') alts[a].setAttribute('alt', av);
    }
    /* the attributes a visitor reads: a phone mask belongs to the market, and a
       placeholder left in Egyptian digits on a French page is a wrong number */
    var ATTRS = [['[data-i18n-ph]', 'data-i18n-ph', 'placeholder'], ['[data-i18n-label]', 'data-i18n-label', 'aria-label'], ['[data-i18n-title]', 'data-i18n-title', 'title']];
    for (var t = 0; t < ATTRS.length; t += 1) {
      var group = document.querySelectorAll(ATTRS[t][0]);
      for (var g = 0; g < group.length; g += 1) {
        var gv = get(group[g].getAttribute(ATTRS[t][1]));
        if (typeof gv === 'string') group[g].setAttribute(ATTRS[t][2], gv);
      }
    }
    /* The market switcher's own labels are baked into the markup as four market
       names, so an English page used to offer "مصر" as its first choice. They are
       painted here in the language on screen; the value stays the market code. */
    var MARKETS = {
      EG: { ar: 'مصر', en: 'Egypt', fr: 'Égypte', nl: 'Egypte' },
      US: { ar: 'الولايات المتحدة', en: 'United States', fr: 'États-Unis', nl: 'Verenigde Staten' },
      FR: { ar: 'فرنسا', en: 'France', fr: 'France', nl: 'Frankrijk' },
      NL: { ar: 'هولندا', en: 'Netherlands', fr: 'Pays-Bas', nl: 'Nederland' }
    };
    var switches = document.querySelectorAll('select[data-lang-switch] option');
    for (var m = 0; m < switches.length; m += 1) {
      var label = MARKETS[String(switches[m].value || '').toUpperCase()];
      if (label && label[lang]) switches[m].textContent = label[lang];
    }
    /* a hidden field the owner receives: the service name in the language the
       visitor ordered in, not the Arabic one it was built with */
    var vals = document.querySelectorAll('[data-i18n-value]');
    for (var v = 0; v < vals.length; v += 1) {
      var vv = get(vals[v].getAttribute('data-i18n-value'));
      if (typeof vv === 'string') vals[v].value = vv;
    }
    var lists = document.querySelectorAll('[data-i18n-list]');
    for (var l = 0; l < lists.length; l += 1) {
      var list = lists[l];
      var items = get(list.getAttribute('data-i18n-list'));
      var make = ITEM[list.getAttribute('data-list')];
      if (!Array.isArray(items) || !make) continue;
      while (list.firstChild) list.removeChild(list.firstChild);
      items.forEach(function (it, n) { list.appendChild(make(it, n)); });
    }
    var sw = document.querySelector('[data-lang-switch]');
    if (sw) sw.value = current;
    var brand = get('brand') || '';
    var page = document.body.getAttribute('data-page') || '';
    var nav = get('nav.' + page) || '';
    var tag = get('tagline') || '';
    var own = get('meta.' + page);
    document.title = typeof own === 'string' && own ? own : brand + (nav ? ' — ' + nav : '') + (tag ? ' | ' + tag : '');
    var desc = document.querySelector('meta[name="description"]');
    var lead = document.querySelector('main .lead');
    if (desc && lead) desc.setAttribute('content', lead.textContent.trim().slice(0, 300));
    window.HW_LANG = lang;
    window.HW_MARKET = current;
    paintTheme();
  }

  /* light and dark: the visitor's system decides the first state, their own
     choice wins after that, and the label follows the language */
  var root = document.documentElement;
  var isDark = function () { return root.getAttribute('data-theme') === 'dark'; };
  function paintTheme() {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    btn.innerHTML = isDark()
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.6 8.6 0 1 0 11 11z"/></svg>';
    btn.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
    var label = get('theme.' + (isDark() ? 'toLight' : 'toDark'));
    if (typeof label === 'string') { btn.setAttribute('aria-label', label); btn.title = label; }
  }

  function start() {
    apply(guess());
    var sw = document.querySelector('[data-lang-switch]');
    if (sw) sw.addEventListener('change', function () {
      write(OWN, sw.value);
      apply(sw.value);
    });
    var themeBtn = document.querySelector('[data-theme-toggle]');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('hostworld-theme', next); } catch (e) {}
      paintTheme();
    });
    paintTheme();
    /* the platform knows the country the request came from; ask it only when the
       visitor has not said, and only from the platform's own origin */
    if (chosen()) return;
    if (!/^https?:$/.test(location.protocol)) return;
    fetch('/api/geo', { headers: { accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.country || chosen()) return;
        var code = String(d.country).toUpperCase();
        if (!D.marketLang[code]) return;
        apply(code);
      })
      .catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
