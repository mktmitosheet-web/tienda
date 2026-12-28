/* =====================================================================
   HOME NUEVA (opción A) - solo en el inicio
   Ordena las secciones que ya existen en Tiendanube, agrega los beneficios
   y les da el aspecto de la maqueta. No toca productos, precios ni stock:
   "New in" y "Renová tus remeras" siguen saliendo de sus secciones reales.
   "Armá tu look" y Captain Fin Active los pone looks-active-nuevo.js.
   ===================================================================== */
(function () {
  if (window.__homeNueva) return;   // por si se carga dos veces
  window.__homeNueva = true;
  if (location.pathname !== '/' || /[?&]look=/.test(location.search)) return;

  function s(n) { return '[data-store="home-' + n + '"]'; }
  // Orden del inicio. El video NO se mueve (se cortaría): lo demás se acomoda alrededor.
  var VIDEO = s('video');
  var ORDEN = [s('slider'), '.hn-benef', s('banner-categories'), s('banner-promotional'), '.lkh', '.lka-arriba', VIDEO, '.lka-looks',
    s('products-new'), s('products-sale'), s('banner-news')];
  var SACAR = [s('institutional-message'), s('welcome-message'), s('products-featured'), '[data-store="banner-services"]'];   // banner-services: lo reemplazan los beneficios
  var BANNER_REPETIDO = '/hombre1/remeras-ynyro/4x3-uyriu';   // ya está en las categorías

  // Banners de promos: se arman con texto, botón y foto. El link es el del banner de Tiendanube.
  // [parte de la dirección del banner, título, bajada, botón, foto (en img/promos/)]. Un banner que no esté acá se ve con su imagen.
  var PROMOS = [
    ['/accesorios/boxers/5x4', '5x4 en<br>boxers', 'Llevás 5, pagás 4', 'Ver boxers', 'boxers.jpg'],
    ['/nino/remeras2/4x3', '4x3 en<br>remeras<br>kids', 'Llevás 4, pagás 3', 'Ver remeras', 'remeras-kids.jpg']
  ];
  var IMG = 'https://mktmitosheet-web.github.io/tienda/img/promos/';

  var BENEFICIOS = [
    ['<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>', 'Envío gratis', 'Desde $159.999 (Córdoba $125.000)', '/politicadeenvios/'],
    ['<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>', '6 cuotas sin interés', 'Con tarjeta de débito'],
    ['<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="3"/>', '5% de descuento', 'Pagando por transferencia', '/formas-de-pago/'],
    ['<path d="M4 9h15l-4-4M20 15H5l4 4"/>', 'Cambios y devoluciones', 'Conocé la política', '/politica-de-devolucion/']
  ];
  var REMERAS = {
    titulo: 'Renová tus remeras', bajada: 'Combiná modelos y marcas: llevás 4 y pagás 3.', todo: '/hombre1/remeras-ynyro/4x3-uyriu/',
    // siempre dentro del 4x3
    botones: [['Captain Fin', '/hombre1/remeras-ynyro/4x3-uyriu/?m_marca=Captain%20Fin'], ['Zimith', '/hombre1/remeras-ynyro/4x3-uyriu/?m_marca=Zimith'], ['Lo más nuevo', '/hombre1/remeras-ynyro/4x3-uyriu/?sort_by=created-descending']]
  };

  // las dos tipografías del diseño de Tiendanube: títulos y textos
  var T = 'var(--heading-font,Roboto,sans-serif)', F = 'var(--body-font,Gabarito,sans-serif)';
  var CAT = s('banner-categories'), PRO = s('banner-promotional'), NEW = s('products-new'), SAL = s('products-sale'), DEP = s('banner-news'), SLI = s('slider');
  var CSS =
    '.hn{font-family:' + F + ';color:#111}.hn-sacar{display:none!important}' +
    '.hn .container,.hn .container-fluid,.hn-benef>div{max-width:1360px;margin:0 auto;padding-left:40px;padding-right:40px;box-sizing:border-box}' +
    '.hn h2.hn-t{font:700 32px/1.1 ' + T + ';letter-spacing:0;text-transform:none;text-align:left;margin:0;color:#111}' +
    // slider: flechas a los costados
    SLI + '{position:relative;padding-bottom:0!important}' + SLI + ' .js-home-main-slider-container{position:relative}' + SLI + ' .row,' + SLI + ' .row>[class*="col"]{position:static;margin-top:0!important;margin-bottom:0!important}' +
    SLI + ' [class*="js-swiper-home-pagination"]{display:none!important}' +
    SLI + ' .swiper-button-prev,' + SLI + ' .swiper-button-next{position:absolute;top:50%;z-index:5;display:grid!important;place-items:center;width:44px;height:44px;margin:-22px 0 0;padding:0;border-radius:50%;background:rgba(255,255,255,.92);color:#111}' +
    SLI + ' .swiper-button-prev{left:20px;right:auto}' + SLI + ' .swiper-button-next{right:20px;left:auto}' + SLI + ' [class*="swiper-button"] svg{fill:#111;margin:0}' +
    // beneficios
    '.hn-benef{border-bottom:1px solid #dcdcdc}.hn-benef>div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;padding-top:22px;padding-bottom:22px}' +
    '.hn-benef a,.hn-benef span.hn-b{display:flex;gap:14px;align-items:flex-start;color:#111;text-decoration:none}.hn-benef svg{flex:none;color:#d9040f}' +
    '.hn-benef strong{display:block;font-size:16px;line-height:1.25;font-weight:700}.hn-benef small{display:block;margin-top:2px;font-size:14px;line-height:1.3;color:#555}' +
    // categorías y banners
    CAT + '{padding:48px 0 0!important}' + PRO + '{padding:64px 0 0!important;scroll-margin-top:170px}' +
    CAT + ' .row,' + PRO + ' .row{margin-left:0;margin-right:0}' + CAT + ' [class^="col"],' + PRO + ' [class^="col"]{padding:0}' +
    CAT + ' .row.mb-4{margin-bottom:20px!important;padding:0!important}.hn' + CAT + ' h2.hn-t{font-size:28px}' +
    CAT + ' .row-grid,' + PRO + ' .row-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}' + PRO + ' .row-grid{grid-template-columns:repeat(2,minmax(0,1fr))}' +
    CAT + ' .col-grid,' + PRO + ' .col-grid{width:100%;max-width:none;flex:none}' + CAT + ' .textbanner,' + PRO + ' .textbanner{margin:0}' +
    PRO + ' .textbanner-image{aspect-ratio:2.6/1;overflow:hidden}' + PRO + ' .textbanner-image img{height:100%!important;object-fit:cover}' +
    '.hn-pr{position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;height:280px;padding-left:36px;box-sizing:border-box;overflow:hidden;background:#efedea;color:#111!important;text-decoration:none!important}' +
    '.hn-pr h3{margin:0;font:700 40px/1.05 ' + T + ';letter-spacing:0;text-transform:none;color:#111}.hn-pr p{margin:10px 0 0;font-size:18px;line-height:1.3;color:#111}' +
    '.hn-pr b{display:inline-block;margin-top:18px;padding:13px 22px;background:#d9040f;color:#fff;font-size:16px;line-height:1.2;font-weight:700}.hn-pr:hover b{background:#111}' +
    '.hn-pr span{flex:none}.hn-pr img{flex:0 1 auto;min-width:0;object-fit:contain}.hn-pr img.hn-pie{align-self:flex-end;height:260px;object-position:right bottom;margin-right:14px}.hn-pr img:not(.hn-pie){width:52%;margin-right:22px}' +
    '@media(max-width:991px){' + PRO + ' .row-grid{grid-template-columns:minmax(0,1fr)}}' +
    // productos
    NEW + ',' + SAL + '{padding:72px 0 0!important}' + NEW + ' .row,' + SAL + ' .row{margin-bottom:0!important;padding-bottom:0!important}' +
    // las flechas del carrusel quedaban debajo de los productos y no se podían tocar
    NEW + ' .swiper-pagination-bottom,' + SAL + ' .swiper-pagination-bottom{z-index:2;bottom:26px}' +
    '.hn .swiper-pagination-bottom [class*="swiper-button"]{display:inline-flex!important;align-items:center;justify-content:center;width:44px;height:44px;margin:0;vertical-align:middle;cursor:pointer}' +
    '.hn-cab{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}' +
    '.hn-cab a{padding:10px 0;font-size:15px;font-weight:600;color:#111;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}' +
    '.hn-baj{margin:-14px 0 24px;font-size:16px;line-height:1.4;color:#555}' +
    '.hn-bot{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}.hn-bot a{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:0 18px;border:1px solid #111;border-radius:22px;font-size:15px;font-weight:600;color:#111;text-decoration:none}' +
    NEW + ' .item-product,' + SAL + ' .item-product,' + NEW + ' .item-name,' + SAL + ' .item-name{font-family:' + F + '}' +
    NEW + ' .item-price,' + SAL + ' .item-price{color:#111!important;font-size:20px;font-weight:800}' + NEW + ' .item-name,' + SAL + ' .item-name{font-size:15px;line-height:1.3;font-weight:500}' + NEW + ' .item-description,' + SAL + ' .item-description{padding-left:0;padding-right:0}' +
    // deportes
    DEP + '{padding:72px 0!important}.hn' + DEP + ' .container{max-width:none;padding:0 40px}.hn' + DEP + ' .container-fluid{max-width:none;padding:0 20px}' + DEP + ' .row.mb-4{margin-bottom:24px!important;padding:0!important}' +
    DEP + ' .row{margin-left:0;margin-right:0}' + DEP + ' .row>[class^="col"]{padding-left:0;padding-right:0}.hn' + DEP + ' h2.hn-t{text-transform:uppercase}' +
    '.hn a:focus-visible{outline:3px solid #2b7bff;outline-offset:2px}' +
    '@media(max-width:767px){.hn .container,.hn .container-fluid,.hn-benef>div{padding-left:16px;padding-right:16px}.hn h2.hn-t{font-size:24px}.hn' + CAT + ' h2.hn-t{font-size:22px}' +
      SLI + ' .swiper-button-prev{left:8px}' + SLI + ' .swiper-button-next{right:8px}' +
      // beneficios en celular: una sola fila que se desliza con el dedo
      '.hn-benef>div{display:flex;gap:26px;padding-top:12px;padding-bottom:12px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:16px;scrollbar-width:none}.hn-benef>div::-webkit-scrollbar{display:none}' +
      '.hn-benef a,.hn-benef span.hn-b{flex:none;gap:9px;align-items:center;scroll-snap-align:start;white-space:nowrap}.hn-benef svg{width:22px;height:22px}.hn-benef strong{font-size:14px;line-height:1.2}.hn-benef small{margin-top:1px;font-size:12px}' +
      CAT + '{padding-top:28px!important}' + PRO + '{padding-top:40px!important}' + CAT + ' .row-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}' + PRO + ' .row-grid{grid-template-columns:minmax(0,1fr);gap:20px}' +
      NEW + ',' + SAL + '{padding-top:44px!important}' + DEP + '{padding:44px 0!important}.hn' + DEP + ' .container{padding:0 16px}.hn' + DEP + ' .container-fluid{padding:0}' +
      '.hn-pr{height:216px;padding-left:18px;gap:8px}.hn-pr h3{font-size:26px}.hn-pr p{margin-top:8px;font-size:15px}.hn-pr b{margin-top:14px;padding:12px 14px;font-size:15px}.hn-pr img.hn-pie{height:196px;margin-right:6px}.hn-pr img:not(.hn-pie){width:54%;margin-right:12px}' +
      '.hn-cab{margin-bottom:16px}.hn-baj{margin:-6px 0 16px}}';

  function q(x) { return document.querySelector(x); }
  function ordenar() {
    var lista = ORDEN.map(q).filter(Boolean), v = q(VIDEO) || lista[0], i = lista.indexOf(v), ref = v, k;
    if (!v) return;
    for (k = i - 1; k >= 0; k--) { if (ref.previousElementSibling !== lista[k]) v.parentNode.insertBefore(lista[k], ref); ref = lista[k]; }
    ref = v;
    for (k = i + 1; k < lista.length; k++) { if (ref.nextElementSibling !== lista[k]) v.parentNode.insertBefore(lista[k], ref.nextSibling); ref = lista[k]; }
  }
  function titulo(sec, texto) {
    var h = sec && sec.querySelector('h2');
    if (h) { h.textContent = texto; h.className = 'hn-t'; }
  }
  // Título a la izquierda y "Ver todo" a la derecha (si se pasa la dirección), arriba del carrusel de Tiendanube
  function cabecera(sec, texto, todo, extra) {
    var cont = sec && sec.querySelector('.container-fluid, .container');
    if (!cont) return;
    var viejo = sec.querySelector('h2'); if (viejo) viejo.remove();
    var d = document.createElement('div');
    d.innerHTML = '<div class="hn-cab"><h2 class="hn-t">' + texto + '</h2>' + (todo ? '<a href="' + todo + '" aria-label="Ver todo: ' + texto + '">Ver todo</a>' : '') + '</div>' + (extra || '');
    cont.insertBefore(d, cont.firstChild);
  }

  function iniciar() {
    var slider = q(SLI);
    if (!slider) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var b = document.createElement('section');
    b.className = 'hn-benef'; b.setAttribute('aria-label', 'Beneficios');
    b.innerHTML = '<div>' + BENEFICIOS.map(function (x) {
      var t = x[3] ? 'a' : 'span';
      return '<' + t + (x[3] ? ' href="' + x[3] + '"' : '') + ' class="hn-b"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + x[0] +
        '</svg><span><strong>' + x[1] + '</strong><small>' + x[2] + '</small></span></' + t + '>';
    }).join('') + '</div>';
    slider.parentNode.insertBefore(b, slider.nextSibling);

    ORDEN.forEach(function (x) { var e = q(x); if (e && x !== VIDEO && !/^\.lk/.test(x)) e.classList.add('hn'); });
    SACAR.forEach(function (x) { var e = q(x); if (e) e.classList.add('hn-sacar'); });

    titulo(q(CAT), '¿Qué te gustaría comprar?');
    titulo(q(DEP), 'Equipate para ser el mejor');
    cabecera(q(NEW), 'New in');   // sin "Ver todo"
    cabecera(q(SAL), REMERAS.titulo, REMERAS.todo, '<p class="hn-baj">' + REMERAS.bajada + '</p><div class="hn-bot">' +
      REMERAS.botones.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('') + '</div>');

    var promo = q(PRO);
    if (promo) {
      promo.id = 'promos';
      [].forEach.call(promo.querySelectorAll('.col-grid'), function (c) {
        var a = c.querySelector('a');
        if (a && a.getAttribute('href').replace(/\/$/, '').slice(-BANNER_REPETIDO.length) === BANNER_REPETIDO) c.classList.add('hn-sacar');
        var p = a && PROMOS.filter(function (x) { return a.getAttribute('href').indexOf(x[0]) >= 0; })[0];
        if (p) c.innerHTML = '<a class="hn-pr" href="' + a.getAttribute('href') + '"><span><h3>' + p[1] + '</h3><p>' + p[2] + '</p><b>' + p[3] + '</b></span>' +
          '<img src="' + IMG + p[4] + '" alt="" loading="lazy"' + (p[4] === 'remeras-kids.jpg' ? ' class="hn-pie"' : '') + '></a>';
      });
    }
    ordenar();
    window.addEventListener('looks:listos', ordenar);   // los looks pueden llegar antes o después
    // Si se entra desde otra página con el botón Promos, el lugar recién existe ahora
    if (location.hash === '#promos' && promo) setTimeout(function () { promo.scrollIntoView(); }, 300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
