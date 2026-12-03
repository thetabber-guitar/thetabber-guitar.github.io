// Idioma de la web: ?lang=xx > elección guardada > idioma del navegador.
// Inglés por defecto; español si el navegador lo prefiere.
(function () {
  var html = document.documentElement;
  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try {
      var saved = localStorage.getItem('lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    var langs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var l = (langs[i] || '').toLowerCase().slice(0, 2);
      if (l === 'es') return 'es';
      if (l === 'en') return 'en';
    }
    return 'en';
  }
  function apply(l) {
    html.setAttribute('data-ui', l);
    html.lang = l;
  }
  apply(pick());
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-set-lang]');
    if (!a) return;
    ev.preventDefault();
    var l = a.getAttribute('data-set-lang');
    try { localStorage.setItem('lang', l); } catch (e) {}
    apply(l);
  });
})();
