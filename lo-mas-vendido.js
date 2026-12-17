/* LO MÁS VENDIDO: botón flotante abajo a la izquierda que abre una hoja desde abajo con 5 productos
   (TOP 1 a TOP 5). Aparece solo en la página de inicio (home).
   - Para cambiar los productos: editar PRODUCTOS (en orden). "codigo" es el SKU entre paréntesis del nombre.
     nombre/precio/url/img se muestran al instante; después se actualizan solos con la tienda
     (precio real y, si un producto se queda sin stock, se oculta y se renumera).
     "img" es el código de la foto en el CDN de Tiendanube (lo que va entre /products/ y -320-0.webp).
   - Precio y stock se consultan recién cuando el cliente toca (o apoya el mouse en) el botón, ~30 KB por producto. */
(function () {
  if (window.__lmvTienda) return;
  window.__lmvTienda = true;

  var TITULO = 'LO MÁS VENDIDO';
  var ICONO = '\uD83C\uDFC6'; // emoji trofeo (escrito así para que no se rompa la codificación)
  var PRODUCTOS = [
    { codigo: 'RF261301', nombre: 'OJOTAS REEF FANNING BLACK AND TAN (RF261301)', precio: '$149.990,00',
      url: '/productos/ojotas-reef-fanning-black-and-tan-rf261301-1vu5a/',
      // Foto 2 del producto (fondo blanco); la 1 es una foto ambientada.
      img: '0135267d-538b-4703-8822-788d1bebef30-40243db6963b15e73617958867850821' },
    { codigo: 'KA069209', nombre: 'SCOOTER STARK BAGGY VERDE (KA069209)', precio: '$226.999,00',
      url: '/productos/scooter-stark-baggy-verde-ka069209-6gavy/',
      img: '000f3283-e2b3-45d2-96e4-4a39a3011d3f-9100d9f4a1b5ac468e17974611419594' },
    { codigo: 'C118015B', nombre: 'ZAPATILLAS CONVERSE CHUCK TAYLOR ALL STAR LONA BLANCA (C118015B)', precio: '$119.500,00',
      url: '/productos/zapatillas-converse-chuck-taylor-all-star-lona-blanca-c118015b/',
      // Foto 2 del producto (zapatilla sola); la 1 es una foto de modelos.
      img: '77d9af60-d0fd-48c6-9f40-ceca5e3f833c-d8b23fdd987db7546317347938628788' },
    { codigo: 'ADID7056', nombre: 'ZAPATILLAS ADIDAS GAZELLE BOLD W CWHITE/CGREEN/MAGBEI (ADID7056)', precio: '$199.999,00',
      url: '/productos/zapatillas-adidas-gazelle-bold-w-cwhite-cgreen-magbei-adid7056-1d1ja/',
      img: '542f3057-0c71-41b3-82f3-04ddd2606ef1-f957884b194084f5e717973769853461' },
    { codigo: 'YW069202', nombre: 'MONOPATÍN SCOOTER STUNT (YW069202)', precio: '$149.999,00',
      url: '/productos/monopatin-scooter-stunt-yw069202-1u8it/',
      img: '6ddb9548-2571-4587-84b3-e3c660aec3fd-405887f5592d2d44d217969443715858' }
  ];
  var CUOTAS = 8; // debajo del precio: "8 cuotas de $X" (el detalle lo ven en el producto). 0 = no mostrar.
  var CDN = 'https://acdn-us.mitiendanube.com/stores/001/245/791/products/';

  var css = '' +
    '.lmv-btn{position:fixed;left:20px;bottom:20px;z-index:9997;background:#e2011b;color:#fff;border:0;' +
    'border-radius:0 8px 0 0;padding:16px 24px;font:400 17px/1 Gabarito,sans-serif;letter-spacing:.3px;cursor:pointer;' +
    'box-shadow:0 2px 8px rgba(0,0,0,.2);transition:bottom .2s}' +
    '.lmv-btn:hover{filter:brightness(.92)}' +
    '.lmv-btn{display:inline-flex;align-items:center;gap:8px}' +
    '.lmv-ico{font-size:1.15em;line-height:1}' +
    '.lmv-ov{position:fixed;inset:0;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .25s;z-index:9998}' +
    '.lmv-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#fff;transform:translateY(100%);' +
    'transition:transform .3s ease;box-shadow:0 -4px 20px rgba(0,0,0,.15);visibility:hidden;font-family:Gabarito,sans-serif;color:#000}' +
    '.lmv-abierto .lmv-ov{opacity:1;pointer-events:auto}' +
    '.lmv-abierto .lmv-sheet{transform:none;visibility:visible}' +
    '.lmv-in{max-width:920px;margin:0 auto;padding:14px 20px 18px;padding-bottom:calc(18px + env(safe-area-inset-bottom))}' +
    '.lmv-head{display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:12px}' +
    '.lmv-head h2{margin:0;font:700 20px Roboto,sans-serif;color:#000;text-transform:none}' +
    '.lmv-x{position:absolute;right:-6px;top:50%;transform:translateY(-50%);background:none;border:0;font:400 26px/1 Gabarito,sans-serif;color:#000;cursor:pointer;padding:4px 8px}' +
    '.lmv-row{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}' +
    '.lmv-card{color:#000!important;text-decoration:none!important;display:block}' +
    '.lmv-img{position:relative;aspect-ratio:1;background:#fff}' +
    '.lmv-img img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.lmv-rank{position:absolute;top:0;left:0;background:#000;color:#fff;font:400 11px/14px Gabarito,sans-serif;padding:6px;border-radius:0 6px 0 0}' +
    '.lmv-name{margin-top:8px;font-size:14px;line-height:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.lmv-price{margin-top:4px;font-size:16px;color:#ff0014}' +
    '.lmv-cuota{margin-top:3px;font-size:13px;line-height:16px;color:#000}' +
    '.lmv-dots{display:none}' +
    '@media (max-width:767px){' +
      '.lmv-btn{left:14px;bottom:16px;padding:10px 12px;font-size:13px;letter-spacing:0;border-radius:0 6px 0 0;gap:6px}' +
      'body.ia-on .lmv-btn{bottom:calc(var(--ia-h,100px) + 12px)}' +
      '.lmv-sheet{border-radius:12px 12px 0 0}' +
      '.lmv-in{padding:10px 0 14px;padding-bottom:calc(14px + env(safe-area-inset-bottom))}' +
      '.lmv-head{margin:0 16px 10px}.lmv-head h2{font-size:18px}' +
      '.lmv-row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding:0 16px;scroll-padding:0 16px;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
      '.lmv-row::-webkit-scrollbar{display:none}' +
      '.lmv-card{flex:0 0 38%;scroll-snap-align:start}' +
      '.lmv-name{font-size:13px;line-height:15px}.lmv-price{font-size:15px}.lmv-cuota{font-size:12px;line-height:15px}' +
      '.lmv-dots{display:flex;justify-content:center;gap:6px;margin-top:10px}' +
      '.lmv-dots span{width:6px;height:6px;border-radius:50%;background:#ccc;transition:background .2s}' +
      '.lmv-dots span.on{background:#000}' +
    '}';

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var lista = PRODUCTOS.map(function (p) {
    return { codigo: p.codigo, nombre: p.nombre, precio: p.precio, url: p.url, img: p.img, stock: true };
  });
  var fila, puntos, consultado = false;

  // "$149.990,00" -> "8 cuotas de $18.748,75" (si el precio no se puede leer, no muestra nada)
  function cuota(precio) {
    var v = parseFloat(String(precio).replace(/[^\d,]/g, '').replace(',', '.'));
    if (!CUOTAS || !v) return '';
    var monto = (v / CUOTAS).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return '<div class="lmv-cuota">' + CUOTAS + ' cuotas de $' + esc(monto) + '</div>';
  }

  function pintar() {
    var visibles = lista.filter(function (p) { return p.stock; });
    fila.innerHTML = visibles.map(function (p, k) {
      return '<a class="lmv-card" href="' + esc(p.url) + '">' +
        '<div class="lmv-img"><img loading="lazy" src="' + CDN + esc(p.img) + '-320-0.webp" alt="' + esc(p.nombre) + '">' +
        '<span class="lmv-rank">TOP ' + (k + 1) + '</span></div>' +
        '<div class="lmv-name">' + esc(p.nombre) + '</div>' +
        '<div class="lmv-price">' + esc(p.precio) + '</div>' + cuota(p.precio) + '</a>';
    }).join('');
    puntos.innerHTML = visibles.map(function (_, k) { return '<span' + (k ? '' : ' class="on"') + '></span>'; }).join('');
    marcarPunto();
  }

  function marcarPunto() {
    var cards = fila.children, ps = puntos.children;
    if (!cards.length || !ps.length) return;
    var paso = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1;
    var max = fila.scrollWidth - fila.clientWidth;
    var i = fila.scrollLeft >= max - 2 ? cards.length - 1 : Math.round(fila.scrollLeft / (paso || 1));
    for (var k = 0; k < ps.length; k++) ps[k].className = k === i ? 'on' : '';
  }

  // Lee precio y stock reales desde la búsqueda de la tienda (versión liviana: results_only).
  function consultar() {
    if (consultado || !window.fetch) return;
    consultado = true;
    Promise.all(lista.map(function (p) {
      return fetch('/search/?q=' + encodeURIComponent(p.codigo) + '&results_only=true', { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (html) {
          if (!html) return;
          var d = new DOMParser().parseFromString(html, 'text/html');
          var items = d.querySelectorAll('.js-item-product'), item = null;
          for (var i = 0; i < items.length; i++) {
            var n = items[i].querySelector('.item-name');
            if (n && n.textContent.toUpperCase().indexOf(p.codigo.toUpperCase()) >= 0) { item = items[i]; break; }
          }
          if (!item) { p.stock = false; return; }       // no aparece en la tienda: no se muestra
          var etiqueta = item.querySelector('.js-stock-label');
          if (etiqueta && !/display\s*:\s*none/i.test(etiqueta.getAttribute('style') || '')) { p.stock = false; return; }
          var precio = item.querySelector('.js-price-display');
          if (precio && precio.textContent.trim()) p.precio = precio.textContent.trim();
          var a = item.querySelector('a[href*="/productos/"]');
          if (a) p.url = a.getAttribute('href').split('?')[0];
        })
        .catch(function () {});
    })).then(pintar);
  }

  // Si el aviso de cookies está abajo, el botón se corre para no taparlo.
  function acomodarCookies(btn) {
    var banner = document.querySelector('.js-notification-cookie-banner');
    if (!banner) return;
    function medir() {
      // (el aviso es position:fixed, por eso no sirve offsetParent)
      var est = getComputedStyle(banner), r = banner.getBoundingClientRect();
      var visible = est.display !== 'none' && est.visibility !== 'hidden' && r.height > 0 && r.top < window.innerHeight;
      // Queda 12 px arriba del borde superior del aviso (en producto/celular el aviso ya está sobre la barra fija).
      var nuevo = visible ? Math.round(window.innerHeight - r.top + 12) + 'px' : '';
      if (btn.style.bottom !== nuevo) btn.style.bottom = nuevo;
    }
    medir();
    // El tema muestra el aviso unos segundos después (sin aviso confiable): se revisa una vez por segundo.
    var timer = setInterval(function () {
      if (!document.body.contains(banner)) { btn.style.bottom = ''; clearInterval(timer); return; }
      medir();
    }, 1000);
    banner.addEventListener('click', function () { setTimeout(medir, 400); });
    window.addEventListener('resize', medir);
  }

  function iniciar() {
    // Solo en la página de inicio (home)
    var esHome = document.body.classList.contains('template-home') || location.pathname === '/';
    if (!esHome) return;
    if (document.querySelector('.lmv-btn')) return;
    var s = document.createElement('style');
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lmv-btn';
    btn.innerHTML = '<span class="lmv-ico" aria-hidden="true">' + ICONO + '</span>' + esc(TITULO);
    btn.setAttribute('aria-haspopup', 'dialog');

    var ov = document.createElement('div');
    ov.className = 'lmv-ov';

    var hoja = document.createElement('div');
    hoja.className = 'lmv-sheet';
    hoja.setAttribute('role', 'dialog');
    hoja.setAttribute('aria-label', TITULO);
    hoja.innerHTML = '<div class="lmv-in"><div class="lmv-head"><h2>' + esc(TITULO) + '</h2>' +
      '<button type="button" class="lmv-x" aria-label="Cerrar">×</button></div>' +
      '<div class="lmv-row"></div><div class="lmv-dots"></div></div>';

    document.body.appendChild(btn);
    document.body.appendChild(ov);
    document.body.appendChild(hoja);
    fila = hoja.querySelector('.lmv-row');
    puntos = hoja.querySelector('.lmv-dots');
    pintar();

    function abrir() { consultar(); document.body.classList.add('lmv-abierto'); fila.scrollLeft = 0; marcarPunto(); }
    function cerrar() { document.body.classList.remove('lmv-abierto'); }
    btn.addEventListener('click', function () {
      if (document.body.classList.contains('lmv-abierto')) cerrar(); else abrir();
    });
    btn.addEventListener('mouseenter', consultar);
    btn.addEventListener('touchstart', consultar, { passive: true });
    ov.addEventListener('click', cerrar);
    hoja.querySelector('.lmv-x').addEventListener('click', cerrar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
    fila.addEventListener('scroll', marcarPunto, { passive: true });

    acomodarCookies(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
