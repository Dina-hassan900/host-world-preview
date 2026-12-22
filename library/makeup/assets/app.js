(function () {
  var b = document.querySelector('.burger'), m = document.querySelector('.menu');
  if (b && m) {
    b.addEventListener('click', function () {
      var open = m.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    m.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        m.classList.remove('open');
        b.setAttribute('aria-expanded', 'false');
      });
    });
  }
  var f = document.getElementById('book'), out = document.getElementById('out');
  if (f && out) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      out.style.display = 'block';
      out.textContent = 'النموذج ده تجريبي ومش متوصل بأي نظام، فمفيش بيانات اتسجلت ومفيش طلب ميعاد اتبعت. للحجز الفعلي، كلميني من الاستوديو في مواعيد الشغل.';
    });
  }
})();
