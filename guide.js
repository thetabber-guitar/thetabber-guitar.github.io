// Guía de uso: recordar el idioma elegido, marcar la sección que se lee,
// plegar el índice en el móvil y buscar iconos. Sin JavaScript, la guía se
// lee igual.
(function () {
  document.querySelector('[data-lang]').addEventListener('click', function () {
    try { localStorage.setItem('lang', this.getAttribute('data-lang')); } catch (e) {}
    this.hash = location.hash;
  });

  var toc = document.querySelector('nav details');
  var links = {};
  toc.querySelectorAll('a').forEach(function (a) { links[a.hash.slice(1)] = a; });
  if (matchMedia('(max-width:860px)').matches) {
    toc.open = false;
    toc.addEventListener('click', function (ev) {
      if (ev.target.closest('a')) toc.open = false;
    });
  }
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        for (var id in links) links[id].removeAttribute('aria-current');
        links[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-20% 0px -75% 0px' });
    document.querySelectorAll('main section').forEach(function (s) { seen.observe(s); });
  }

  // Sin mayúsculas ni acentos: «metronomo» encuentra «Metrónomo».
  function plain(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  var input = document.getElementById('find');
  input.parentNode.hidden = false;
  input.addEventListener('input', function () {
    var q = plain(input.value.trim());
    var any = false;
    document.querySelectorAll('.group').forEach(function (g) {
      var inGroup = false;
      g.querySelectorAll('li').forEach(function (li) {
        li.hidden = plain(li.textContent).indexOf(q) < 0;
        if (!li.hidden) inGroup = true;
      });
      g.hidden = !inGroup;
      any = any || inGroup;
    });
    document.getElementById('none').hidden = any;
  });
})();
