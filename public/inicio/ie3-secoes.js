// Seções levadas da página IE-3 para a home: entrada ao rolar (igual à IE-3). O carrossel de depoimentos é o do DS
// (ligarCarrosselDeDepoimentos, em src/em-breve.ts).
(function () {
  var raiz = document.getElementById('ie3-home');
  if (!raiz || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  raiz.classList.add('ie3-revelar');
  var secoes = Array.prototype.slice.call(raiz.querySelectorAll('section'));
  var obsSec = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('ei3-visivel');
      else if (e.boundingClientRect.top > 0) e.target.classList.remove('ei3-visivel');
    });
  }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  secoes.forEach(function (s) { obsSec.observe(s); });
  var mapa = {
    depoimentos: ':scope > div > :not(.flex-wrap):not(.mb-10), .flex-wrap > span, #testimonials-track',
    artigos: ':scope > div > :not(.relative), article',
    'empresas-atendidas': ':scope > div > :not(style)'
  };
  var todos = [];
  Object.keys(mapa).forEach(function (id) {
    var sec = document.getElementById(id);
    if (!sec) return;
    Array.prototype.forEach.call(sec.querySelectorAll(mapa[id]), function (el) { if (todos.indexOf(el) < 0) todos.push(el); });
    if (id === 'depoimentos') { var c = sec.querySelector('.ds-carrossel-depoimentos__nav'); if (c) todos.push(c); }
  });
  todos.forEach(function (el) { el.classList.add('ei3-a'); });
  var obs = new IntersectionObserver(function (es) {
    var entrando = es.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
    entrando.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
    entrando.forEach(function (el, k) { el.style.setProperty('--d', Math.min(k * 0.08, 0.8) + 's'); el.classList.add('ei3-in'); });
    es.forEach(function (e) {
      if (e.isIntersecting) return;
      if (e.boundingClientRect.top > 0) e.target.classList.remove('ei3-in');
      else { e.target.style.setProperty('--d', '0s'); e.target.classList.add('ei3-in'); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  todos.forEach(function (el) { obs.observe(el); });
  var agendado = false;
  function acima() { agendado = false; todos.forEach(function (el) {
    if (!el.classList.contains('ei3-in') && el.getBoundingClientRect().bottom < 0) { el.style.setProperty('--d', '0s'); el.classList.add('ei3-in'); }
  }); }
  window.addEventListener('scroll', function () { if (!agendado) { agendado = true; requestAnimationFrame(acima); } }, { passive: true });
})();
