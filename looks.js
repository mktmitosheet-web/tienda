/* LOOKS DE NAVIDAD: muestra un look armado (foto del modelo + las 4 prendas) adentro de la tienda,
   en lugar de las secciones del inicio. Solo aparece si la dirección termina en ?look=NOMBRE:
     https://www.indonesiashop.com.ar/?look=paths
     https://www.indonesiashop.com.ar/?look=arken
     https://www.indonesiashop.com.ar/?look=arty
   Sin ?look= no hace nada (la tienda se ve igual que siempre).
   - Para cambiar prendas: editar LOOKS. "codigo" es el SKU entre paréntesis del nombre del producto.
     nombre/precio/url/img se muestran al instante; después se actualizan solos con la tienda
     (precio real; si una prenda se queda sin stock aparece "Sin stock").
     "img" es el código de la foto en el CDN de Tiendanube (lo que va entre /products/ y -640-0.webp).
   - Las fotos del modelo (lookbook) y los logos están en img/looks/ de este repositorio.
   - Estética alineada con las piezas de Instagram del lookbook (fondo gris, Noches Buenas, Últimos días).
   - Usado por los botones "Ver look completo" del email de Navidad 2026 (Perfit). */
(function () {
  if (window.__looksTienda) return;
  window.__looksTienda = true;

  var KICKER = 'Noches Buenas';
  var BASE = 'https://mktmitosheet-web.github.io/tienda/img/looks/';
  var CDN = 'https://acdn-us.mitiendanube.com/stores/001/245/791/products/';
  var LOOKS = {
    paths: { num: '01', nombre: 'Paths', foto: 'lb-paths.jpg', prendas: [
      { codigo: 'ZH050017', nombre: 'Gorra Zimith Odet', precio: '$39.900', url: '/productos/gorra-zimith-odet-zh050017-nnsjh/',
        img: '7b3c4ac5-3334-412f-8beb-7f6f076eb3fa-86ce22e862166681f417690153224694' },
      { codigo: 'ZH267101', nombre: 'Camisa Zimith Paths', precio: '$70.000', url: '/productos/camisa-zimith-paths-zh267101-12pp7/',
        img: '276b7a25-2bd0-4218-afcc-3ad0288942a7-6bc027a931be209f4f17895886385588' },
      { codigo: 'ZH253507', nombre: 'Bermuda Zimith Presh', precio: '$35.000', url: '/productos/bermuda-zimith-presh-zh253507-n1c1z/',
        img: '2899af77-64e0-444e-b141-2b964402303c-0497a80f639112bc0317647691789131' },
      { codigo: 'CA15627C', nombre: 'Converse Day One Classic', precio: '$69.900', url: '/productos/zapatillas-converse-day-one-classic-ox-ca15627c-1qnon/',
        img: '1a848d70-d73a-405a-a9f2-6070980230b5-3154da8a35de9a9b3517895883948763' }
    ] },
    arken: { num: '02', nombre: 'Arken', foto: 'lb-arken.jpg', prendas: [
      { codigo: 'ZH050016', nombre: 'Gorra Zimith Grunge', precio: '$35.000', url: '/productos/gorra-zimith-grunge-zh050016-ec0fl/',
        img: '5da6c647-dd3f-4650-91fa-0ad5f0d3b5a3-e509d3aed05fff2e3617690153188474' },
      { codigo: 'ZH267107', nombre: 'Camisa Zimith Arken', precio: '$70.000', url: '/productos/camisa-zimith-arken-zh267107-i9wr0/',
        img: 'a795668c-0f5f-4690-a773-cc28fe0b2422-b832804ff477c7f75517895886622042' },
      { codigo: 'ZH233104', nombre: 'Bermuda Zimith Andy', precio: '$59.000', url: '/productos/bermuda-zimith-andy-zh233104-zkjlp/',
        img: 'b6027f30-fa5b-4cdd-b1d5-1d2a474540e7-41de42bca0ff32d85917860668957470' },
      { codigo: 'FR012006', nombre: 'Freeday Hero Caramelo', precio: '$110.000', url: '/productos/zapatillas-freeday-hero-branco-caramelo-fr12006-fr012006/',
        img: 'b8e61574-2161-4f1d-a87e-ba1d0c0cff60-183083f9d506beda4c17488722289933' }
    ] },
    arty: { num: '03', nombre: 'Arty', foto: 'lb-arty.jpg', prendas: [
      { codigo: 'ZH040010', nombre: 'Gorra Zimith Roger', precio: '$29.900', url: '/productos/gorra-zimith-roger-zh040010/',
        img: '935809b6-54c6-4006-a6f6-c800ce3763b7-ff7a42b262ffa7f90617476700521680' },
      { codigo: 'ZH266805', nombre: 'Buzo m/c Zimith Arty', precio: '$59.000', url: '/productos/buzo-manga-corta-zimith-arty-zh266805-v7jhg/',
        img: '235baa86-49e3-4ca8-9c22-3250a8583812-e7df6b42f336e6f06c17950300897452' },
      { codigo: 'ZH253102', nombre: 'Bermuda Zimith Ranger', precio: '$85.000', url: '/productos/bermuda-zimith-ranger-zh253102-acjde/',
        img: '285f5918-29c0-42df-bdd1-527b835cf28f-7f21c76d402b4d337517860676317075' },
      { codigo: 'FR023003', nombre: 'Freeday Steel', precio: '$89.000', url: '/productos/zapatillas-freeday-steel-pretob-branco-fr23003-fr023003/',
        img: '088afd33-ef46-43b1-bab4-903094410a56-3cda9dda7ec9e9913917279015119002' }
    ] }
  };
  var ORDEN = ['paths', 'arken', 'arty'];

  var m = location.search.match(/[?&]look=([a-z]+)/i);
  var clave = m && m[1].toLowerCase();
  if (!clave || !LOOKS[clave]) return;
  var look = LOOKS[clave];

  var css = '' +
    'body.lk-on .js-home-sections-container,body.lk-on .lmv-btn,body.lk-on .lmv-ov,body.lk-on .lmv-sheet,' +
    'body.lk-on #pn-santa,body.lk-on .pn-trail{display:none!important}' +
    '.lk{font-family:Gabarito,sans-serif;color:#191817;background:#ecedee}' +
    '.lk *{box-sizing:border-box}' +
    '.lk a{text-decoration:none!important}' +
    '.lk-hero{background:#ecedee;color:#191817}' +
    '.lk-hero-in{max-width:1200px;margin:0 auto;padding:48px 20px 8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px;align-items:center}' +
    '.lk-foto{background:#e8e8e8;aspect-ratio:4/5;overflow:hidden}' +
    '.lk-foto img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.lk-top{display:flex;align-items:center;gap:14px;font-size:14px;font-weight:500;letter-spacing:5px;text-transform:uppercase;margin:0}' +
    '.lk-top img{height:17px;width:auto;display:block}' +
    '.lk-nb{display:block;width:min(400px,100%);height:auto;margin:22px 0 4px -6px}' +
    '.lk-h1{font:800 92px/1 Gabarito,sans-serif;letter-spacing:-2px;text-transform:uppercase;margin:6px 0 14px;color:#191817}' +
    '.lk-lead{font-size:17px;line-height:1.5;color:#55524f;max-width:430px;margin:0}' +
    '.lk-cuo{margin-top:30px;font-family:Oswald,Impact,sans-serif;text-transform:uppercase;text-shadow:2px 3px 6px rgba(0,0,0,.14)}' +
    '.lk-cuo-row{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap}' +
    '.lk-ult{color:#e2011b;font-weight:600;font-size:24px;line-height:1;letter-spacing:5px}' +
    '.lk-de{font-weight:500;font-size:34px;line-height:1;margin-top:6px}' +
    '.lk-monto{font-weight:700;font-size:84px;line-height:.82}' +
    '.lk-cuo small{display:block;font:600 15px/1.4 Gabarito,sans-serif;text-transform:none;margin-top:14px;text-shadow:none}' +
    '.lk-envio{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#55524f;margin-top:8px}' +
    '.lk-cta{display:inline-block;margin-top:26px;background:#191817;color:#fff!important;font-size:15px;font-weight:700;' +
      'letter-spacing:1px;text-transform:uppercase;padding:15px 28px;border-radius:0 8px 0 0}' +
    '.lk-cta:hover{background:#e2011b}' +
    '.lk-sec{max-width:1200px;margin:0 auto;padding:48px 20px 0}' +
    '.lk-h2{font:500 15px Gabarito,sans-serif;letter-spacing:5px;text-transform:uppercase;margin:0 0 20px;color:#191817}' +
    '.lk-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}' +
    '.lk-card{display:flex;flex-direction:column;color:#191817!important}' +
    '.lk-img{position:relative;aspect-ratio:1;background:#fff;overflow:hidden}' +
    '.lk-img img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .4s}' +
    '.lk-card:hover .lk-img img{transform:scale(1.04)}' +
    '.lk-sin{position:absolute;top:0;left:0;background:#000;color:#fff;font-size:12px;padding:6px 8px;border-radius:0 6px 0 0}' +
    '.lk-name{margin-top:12px;font-size:16px;font-weight:700;line-height:19px;min-height:38px}' +
    '.lk-price{margin-top:4px;font-size:17px;color:#191817}' +
    '.lk-btn{margin-top:12px;background:#191817;color:#fff;text-align:center;font-size:13px;font-weight:700;letter-spacing:1px;' +
      'text-transform:uppercase;padding:12px 6px;border-radius:0 8px 0 0}' +
    '.lk-card:hover .lk-btn{background:#e2011b}' +
    '.lk-more{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;padding-bottom:56px}' +
    '.lk-more a{display:block;color:#191817!important}' +
    '.lk-more .lk-mi{overflow:hidden;background:#e8e8e8;aspect-ratio:4/5}' +
    '.lk-more img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .4s}' +
    '.lk-more a:hover img{transform:scale(1.04)}' +
    '.lk-more span{display:block;margin-top:12px;text-align:center;font-size:15px;font-weight:600;letter-spacing:5px;text-transform:uppercase}' +
    '@media (max-width:767px){' +
      '.lk-hero-in{grid-template-columns:minmax(0,1fr);gap:24px;padding:0 0 8px}' +
      '.lk-hero-txt{padding:0 16px}' +
      '.lk-top{font-size:12px;letter-spacing:4px}.lk-top img{height:14px}' +
      '.lk-nb{width:78%;margin-top:16px}' +
      '.lk-h1{font-size:60px}' +
      '.lk-cuo-row{flex-wrap:nowrap;gap:10px}.lk-ult,.lk-de{white-space:nowrap}.lk-ult{font-size:15px;letter-spacing:3px}.lk-de{font-size:21px}.lk-monto{font-size:44px;white-space:nowrap}' +
      '.lk-sec{padding:36px 16px 0}' +
      '.lk-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}' +
      '.lk-name{font-size:14px;line-height:17px;min-height:34px}.lk-price{font-size:15px}' +
      '.lk-btn{font-size:12px;letter-spacing:.5px}' +
      '.lk-more{gap:12px}.lk-more span{font-size:12px;letter-spacing:3px}' +
    '}';
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function aNumero(p) { return parseInt(String(p).replace(/,\d{1,2}\s*$/, '').replace(/\D/g, ''), 10) || 0; }
  function aCuota(n) { return n % 1 ? '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : aPrecio(n); }
  function aPrecio(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  var raiz, prendas = look.prendas.map(function (p) {
    return { codigo: p.codigo, nombre: p.nombre, precio: p.precio, url: p.url, img: p.img, stock: true };
  });

  function pintarPrendas() {
    raiz.querySelector('.lk-grid').innerHTML = prendas.map(function (p) {
      return '<a class="lk-card" href="' + esc(p.url) + '">' +
        '<div class="lk-img"><img loading="lazy" src="' + CDN + esc(p.img) + '-640-0.webp" alt="' + esc(p.nombre) + '">' +
        (p.stock ? '' : '<span class="lk-sin">Sin stock</span>') + '</div>' +
        '<div class="lk-name">' + esc(p.nombre) + '</div>' +
        '<div class="lk-price">' + esc(aPrecio(aNumero(p.precio))) + '</div>' +
        '<div class="lk-btn">Elegí tu talle</div></a>';
    }).join('');
    var total = prendas.reduce(function (s, p) { return s + aNumero(p.precio); }, 0);
    raiz.querySelector('.lk-total').textContent = aPrecio(total);
    raiz.querySelector('.lk-monto').textContent = aCuota(total / 8);
  }

  // Precio y stock reales desde la búsqueda de la tienda (igual que lo-mas-vendido.js).
  // Si no encuentra la prenda deja los datos de arriba (no la oculta, para no romper el look).
  function consultar() {
    if (!window.fetch) return;
    Promise.all(prendas.map(function (p) {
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
          if (!item) return;
          var etiqueta = item.querySelector('.js-stock-label');
          if (etiqueta && !/display\s*:\s*none/i.test(etiqueta.getAttribute('style') || '')) p.stock = false;
          var precio = item.querySelector('.js-price-display');
          if (precio && precio.textContent.trim()) p.precio = precio.textContent.trim();
          var a = item.querySelector('a[href*="/productos/"]');
          if (a) p.url = a.getAttribute('href').split('?')[0];
        })
        .catch(function () {});
    })).then(pintarPrendas);
  }

  function iniciar() {
    var home = document.querySelector('.js-home-sections-container');
    if (!home || document.querySelector('.lk')) return;

    if (!document.querySelector('link[href*="family=Oswald"]')) {
      var f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&display=swap';
      document.head.appendChild(f);
    }
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);

    var otros = ORDEN.filter(function (k) { return k !== clave; }).map(function (k) {
      var l = LOOKS[k];
      return '<a href="/?look=' + k + '"><div class="lk-mi"><img loading="lazy" src="' + BASE + l.foto + '" alt="Look ' + esc(l.nombre) + '"></div>' +
        '<span>Look ' + l.num + ' · ' + esc(l.nombre) + '</span></a>';
    }).join('');

    raiz = document.createElement('div');
    raiz.className = 'lk';
    raiz.innerHTML =
      '<section class="lk-hero"><div class="lk-hero-in">' +
        '<div class="lk-foto"><img src="' + BASE + look.foto + '" alt="Outfit completo ' + esc(look.nombre) + '"></div>' +
        '<div class="lk-hero-txt">' +
          '<p class="lk-top"><img src="' + BASE + 'zimith.png" alt="Zimith"><span>Look ' + look.num + '</span></p>' +
          '<img class="lk-nb" src="' + BASE + 'noches-buenas.png" alt="Noches Buenas">' +
          '<h1 class="lk-h1">' + esc(look.nombre) + '</h1>' +
          '<p class="lk-lead">Armado de pies a cabeza. Entrá a cada prenda, elegí tu talle y sumala al carrito.</p>' +
          '<div class="lk-cuo"><div class="lk-cuo-row"><div><div class="lk-ult">Últimos días</div><div class="lk-de">8 cuotas de</div></div>' +
            '<div class="lk-monto"></div></div>' +
            '<small>Sin interés con débito vía GOcuotas · Look completo <span class="lk-total"></span></small></div>' +
          '<div class="lk-envio">Envío gratis desde $159.999</div>' +
          '<a class="lk-cta" href="#lk-prendas">Armá tu look ↓</a>' +
        '</div></div></section>' +
      '<section class="lk-sec" id="lk-prendas"><h2 class="lk-h2">El look completo</h2><div class="lk-grid"></div></section>' +
      '<section class="lk-sec"><h2 class="lk-h2">Mirá los otros looks</h2><div class="lk-more">' + otros + '</div></section>';

    home.parentNode.insertBefore(raiz, home);
    document.body.classList.add('lk-on');
    document.title = 'Look ' + look.num + ' ' + look.nombre + ' | Indonesia';
    pintarPrendas();
    consultar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
