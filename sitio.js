// Enlaces de descarga: apuntan a la última versión publicada en GitHub Releases.
// El repositorio lo escribe publicar.ps1 en <meta name="repo">. Sin repositorio, los botones avisan.
document.documentElement.classList.remove('sin-js');

// El plano se traza cuando se ve.
(function () {
  const p = document.querySelector('.plano');
  if (!('IntersectionObserver' in window)) { p.classList.add('ver'); return; }
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { p.classList.add('ver'); io.disconnect(); } }, { threshold: 0.4 });
  io.observe(p);
})();

(function () {
  const repo = (document.querySelector('meta[name=repo]') || {}).content || '';
  const archivos = { exe: 'BODEX-Setup.exe', apk: 'BODEX.apk' };
  if (!repo) document.querySelector('.aviso-pub').hidden = false;
  document.querySelectorAll('[data-descarga]').forEach(a => {
    const f = archivos[a.dataset.descarga];
    if (repo) {
      a.href = 'https://github.com/' + repo + '/releases/latest/download/' + f;
      a.setAttribute('download', f);
    } else if (a.closest('#descargas')) {
      a.setAttribute('aria-disabled', 'true');
      a.addEventListener('click', e => e.preventDefault());
    }
  });
})();
