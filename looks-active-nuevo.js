/* =====================================================================
   LOOKS (versión nueva de looks-active.js, home opción A)
   Dos secciones con el mismo panel para elegir color y talle, y mandar todo
   el look junto al carrito:
   - "Armá tu look" (varias marcas): solo en el inicio.
   - Captain Fin Active: en el inicio, alrededor del video, y en /activewear/,
     debajo del video de la landing. La landing (Vercel) deja un hueco y esta
     sección se ubica encima; si no responde, va arriba de la landing.
   Precio, colores, talles y stock se leen solos de cada producto.
   Un look desaparece solo si se agota una prenda que no es opcional.

   Para cambiar un look: editar ARMA o ACTIVE, y sus prendas en PRENDAS.
   Fotos: img/looks-home/ (Armá tu look) e img/looks-active/ (Active, vertical 4:5).
   ===================================================================== */
(function () {
  if (window.__looksActive) return;   // por si se carga dos veces
  window.__looksActive = true;
  var enInicio = location.pathname === '/' && !/[?&]look=/.test(location.search);
  var enActive = /^\/activewear\/?$/.test(location.pathname);
  if (!enInicio && !enActive) return;

  var CUOTAS = 6;               // igual que en gocuotas.js
  var ENVIO_GRATIS = 159999;    // igual que en envio-gratis.js
  var yo = document.currentScript;
  var BASE = yo && yo.src ? yo.src.replace(/[^\/]*$/, '') : 'https://mktmitosheet-web.github.io/tienda/';
  var IMG = BASE + 'img/looks-home/', FOTOS = BASE + 'img/looks-active/';

  // Equivalencias del calzado, tomadas de la guía de talles de cada producto (como en talles.js)
  var VANS_ZAPAS = ['EUR', { '4': '35', '4.5': '36', '5': '36.5', '5.5': '37', '6': '38', '6.5': '38.5', '7': '39', '7.5': '40', '8': '40.5', '8.5': '41', '9': '42', '9.5': '42.5', '10': '43', '10.5': '44', '11': '44.5', '12': '46', '13': '47' }];
  var VANS_CHANCLAS = ['AR', { '3.5': '34.5', '5.5': '37', '7.5': '39.5', '8': '40', '9': '41.5', '10': '42.5', '11': '44' }];
  var REEF_MUJER = ['AR', { '6': '36', '7': '37', '8': '38', '9': '39' }];

  // código: [nombre, tipo (para la línea corta), precio (se actualiza solo), link, ¿el look puede ir sin esta prenda?, equivalencia de talles US]
  var PRENDAS = {
    // Armá tu look
    cf265104: ['Remera Sea Spirit', 'remera', 35000, 'remera-captain-fin-sea-spirit-standard-fit-cf265104-tl782'],
    vs221401: ['Chanclas La Costa', 'chanclas', 79000, 'chancla-vans-la-costa-slide-on-vs221401', false, VANS_CHANCLAS],
    cf264111: ['Short de baño Zane', 'short de baño', 65000, 'short-de-bano-captain-fin-zane-cf264111-4i5l1'],
    rg264100: ['Corpiño Cedar', 'corpiño', 56990, 'corpino-bikini-rusty-cedar-scoop-bik-top-ld-black-rg264100-sptmf'],
    rf261610: ['Sandalias Cushion Vista Higher', 'sandalias', 135990, 'sandalias-reef-cushion-vista-higher-black-rf261610-1tcbf', false, REEF_MUJER],
    rg263600: ['Short Byron Coast', 'short', 64990, 'short-rusty-byron-coast-rg263600-13ro9'],
    zh265901: ['Remera Escape boxy', 'remera', 69000, 'remera-zimith-escape-boxy-zh265901-rh7ip'],
    vs051108: ['Zapatillas Skate Old Skool', 'zapatillas', 199900, 'zapatillas-vans-skate-old-skool-36-vs051108', false, VANS_ZAPAS],
    zh264128: ['Short de baño Dreamer', 'short de baño', 65000, 'short-de-bano-hybrid-zimith-dreamer-zh264128-dqh5b'],
    cj265201: ['Remera UV Sunniva', 'remera UV', 49000, 'remera-uv-sunniva-kid-cj265201-s04dj'],
    cj261401: ['Chanclas Tango', 'chanclas', 49000, 'chanclas-captain-fin-tango-white-kid-cj261401-1qqsz'],
    zn264102: ['Short de baño Blurred', 'short de baño', 44000, 'short-de-bano-zimith-blurred-kid-zn264102-1qgcp'],
    // Captain Fin Active
    cf060038: ['Gorra Trail Peak', 'gorra', 59000, 'gorra-captain-fin-trail-peak-active-cf060038-1xeok', true],
    cf060033: ['Gorra Trailhead', 'gorra', 50000, 'gorra-captain-fin-trailhead-active-cf060033-te3xf', true],
    cf255118: ['Remera Roger', 'remera', 59000, 'remera-deportiva-captain-fin-roger-active-cf255118-v1czk'],
    cf265127: ['Remera Storm', 'remera', 59000, 'remera-captain-fin-storm-active-cf265127-bz5by'],
    cf255101: ['Remera Williams', 'remera', 59000, 'remera-deportiva-captain-fin-williams-active-cf255101-btv3v'],
    cf235600: ['Musculosa Ation', 'musculosa', 45000, 'musculosa-captain-fin-ation-active-cf235600'],
    cf255504: ['Musculosa Tide Tested', 'musculosa', 35000, 'musculosa-captain-fin-tide-tested-active-cf255504-c8ugy'],
    cf263605: ['Short Blaze', 'short', 69000, 'short-captain-fin-blaze-active-cf263605-1y004'],
    cf263604: ['Short Spyke', 'short', 69000, 'short-captain-fin-spyke-active-cf263604-347oz'],
    cf263601: ['Short Norris', 'short', 69000, 'short-captain-fin-norris-active-cf263601-1s1si']
  };
  // Logos: [archivo, nombre, alto en px]
  var LOGOS = { vans: ['logo-vans.png', 'Vans', 34], cf: ['logo-captain-fin.png', 'Captain Fin', 25], rusty: ['logo-rusty.png', 'Rusty', 48], reef: ['logo-reef.png', 'Reef', 48], zimith: ['logo-zimith.png', 'Zimith', 22] };
  // [logos, fotos (la primera es la grande), prendas "código COLOR DE LA FOTO"]
  var ARMA = [
    [['vans', 'cf'], ['remera-sea-spirit', 'chanclas-la-costa', 'short-zane'], ['cf265104 BLANCO', 'vs221401 BLANCO', 'cf264111 NEGRO']],
    [['rusty', 'reef'], ['corpino-cedar', 'sandalias-vista', 'short-byron'], ['rg264100 NEGRO', 'rf261610 NEGRO', 'rg263600 NEGRO']],
    [['vans', 'zimith'], ['remera-escape', 'zapatillas-old-skool', 'short-dreamer'], ['zh265901 CELESTE', 'vs051108 NEGRO', 'zh264128 MARRON']],
    [['cf', 'zimith'], ['remera-uv-sunniva', 'chanclas-tango', 'short-blurred'], ['cj265201 NEGRO', 'cj261401 BLANCO', 'zn264102 MARRON']]
  ];
  // [foto, nombre, prendas "código COLOR DE LA FOTO"]
  var ACTIVE = [
    ['running', 'Running', ['cf255118 GRIS', 'cf263605 NEGRO', 'cf060038 NEGRO']],
    ['padel', 'P\u00e1del', ['cf255101 NEGRO', 'cf263604 BEIGE']],
    ['playa', 'Playa', ['cf235600 GRIS', 'cf263601 GRIS', 'cf060033 NEGRO']],
    ['training', 'Training', ['cf265127 BEIGE', 'cf263604 NEGRO']],
    ['urbano', 'Urbano', ['cf255504 MELANGE GRIS', 'cf263605 GRIS', 'cf060038 GRIS']]
  ];

  // las dos tipografías del diseño de Tiendanube: títulos y textos
  var T = 'var(--heading-font,Roboto,sans-serif)', C = 'var(--body-font,Gabarito,sans-serif)';
  var CSS =
    '.lka,.lkh,.lka-panel{font-family:' + C + ';color:#111}.lka *,.lkh *,.lka-panel *{box-sizing:border-box}' +
    '.lk-in{max-width:1360px;margin:0 auto;padding:0 40px}' +
    // Armá tu look
    '.lkh{padding-top:72px;background:#fff}' +
    '.lkh-cab{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}.lkh-cab h2{font:700 32px/1.1 ' + T + ';letter-spacing:0;text-transform:none;margin:0;color:#111}' +
    '.lkh-cab a{padding:10px 0;font-size:15px;font-weight:600;color:#111;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}' +
    '.lkh .lka-tira{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}' +
    '.lkh-fotos{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:4px;aspect-ratio:1.1/1;width:100%}' +
    '.lkh-fotos span{display:block;overflow:hidden;min-height:0;background:#eceae6}.lkh-fotos span:first-child{grid-row:span 2}' +
    '.lkh-fotos img{display:block;width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply}.lkh-fotos span:first-child img{object-position:50% top}' +
    '.lkh-logos{display:flex;align-items:center;justify-content:center;gap:14px;height:50px;margin:18px 0 12px}.lkh-logos img{display:block;width:auto;flex:none}.lkh-logos i{width:1px;height:30px;background:#111;flex:none}' +
    // tarjeta de look (las dos secciones)
    '.lka-tira{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none}.lka-tira::-webkit-scrollbar{display:none}' +
    '.lka-look{display:flex;flex-direction:column;align-items:stretch;flex:1 0 200px;min-width:0;scroll-snap-align:start;border:0;background:none;padding:0;text-align:center;cursor:pointer;color:inherit;font:400 16px/1.4 ' + C + '}' +
    '.lka-look[hidden]{display:none}' +
    '.lka-que{display:block;font-size:15px;line-height:1.35;color:#333}.lka-cuo{display:block;margin-top:10px;font-size:20px;line-height:1.2;font-weight:700}.lka-sin{display:block;margin-top:3px;font-size:14px;color:#444}' +
    '.lka-ver{display:grid;place-items:center;min-height:48px;margin-top:auto;background:#d9040f;color:#fff;font-size:16px;font-weight:700;transition:opacity .2s}.lka-sin{margin-bottom:14px}' +
    '@media(hover:hover){.lka-look:hover .lka-ver,.lka-todo:hover{opacity:.85}}' +
    // flechas y puntos: solo se ven cuando los looks no entran todos en la pantalla
    '.lka-car{position:relative}.lka-fl{position:absolute;z-index:2;display:grid;place-items:center;width:44px;height:44px;margin-top:-22px;padding:0;border:0;border-radius:50%;background:#fff;color:#111;box-shadow:0 1px 6px rgba(0,0,0,.3);cursor:pointer}' +
    '.lka-fl[hidden],.lka-pun[hidden]{display:none}.lka-fl.ant{left:8px}.lka-fl.sig{right:8px}.lka-fl svg{display:block}' +
    '.lka-pun{display:flex;justify-content:center;gap:8px;margin-top:18px}.lka-pun i{width:8px;height:8px;border-radius:4px;background:#c4c4c4;transition:width .2s,background .2s}.lka-pun i.on{width:24px;background:#d9040f}.lka .lka-pun i{background:#5c5c5c}.lka .lka-pun i.on{background:#fff}' +
    // Captain Fin Active
    '.lka{background:#111;color:#fff}.lka-arriba{padding:64px 0 32px;margin-top:72px}.lka-looks{padding:0 0 64px}.lka-sola{padding:56px 0 64px}' +
    '.lka-cab{display:flex;align-items:center;justify-content:space-between;gap:16px}.lka-cab h2{margin:0;line-height:0}.lka-cab img{display:block;height:72px;width:auto}' +
    '.lka-todo{display:grid;place-items:center;min-height:48px;padding:0 32px;background:#d9040f;color:#fff!important;font-size:16px;font-weight:700;text-decoration:none;white-space:nowrap}' +
    '.lka-pre{text-align:center;margin-bottom:28px}.lka-pre img{display:block;height:56px;width:auto;margin:0 auto 16px}.lka-pre h2{font:700 32px/1.1 ' + T + ';margin:0;color:#fff}.lka-pre p{max-width:470px;margin:10px auto 0;font-size:16px;line-height:1.4;color:#cfcfcf}' +
    '.lka-foto{display:block;aspect-ratio:4/5;overflow:hidden;background:#262624}.lka-foto img{display:block;width:100%;height:100%;object-fit:cover}' +
    '.lka .lka-nom{display:block;margin:14px 0 6px;font:700 20px/1.1 ' + T + '}.lka .lka-que,.lka .lka-sin{color:#cfcfcf}.lka .lka-cuo{font-size:19px}.lka .lka-ver{min-height:44px;background:#fff;color:#111;font-size:15px}' +
    // el video de Tiendanube, dentro del bloque negro
    '.lka-video{background:#111;margin:0!important;padding:0 40px 32px}.lka-video .home-video-text{display:none!important}.lka-video .home-video{max-width:1280px;margin:0 auto;overflow:hidden}' +
    '@media(min-width:768px){.lka-video .home-video{aspect-ratio:2.2/1;height:auto;padding:0}.lka-video .home-video:before{display:none!important}.lka-video .home-video iframe{height:123.75%!important;top:-11.875%!important}}' +
    // panel
    '.lka-panel{border:0;padding:0;margin:0 0 0 auto;width:460px;max-width:100%;height:100dvh;max-height:none;background:#fff;overflow:hidden}' +
    '.lka-panel[open]{display:flex;flex-direction:column}.lka-panel::backdrop{background:rgba(0,0,0,.6)}' +
    '.lka-top{display:flex;justify-content:space-between;align-items:center;padding:10px 10px 10px 20px;background:#111;color:#fff}.lka-top h3{font:700 20px/1.2 ' + T + ';margin:0;color:#fff}' +
    '.lka-x{width:44px;height:44px;border:0;background:none;font-size:28px;line-height:1;cursor:pointer;color:#fff}' +
    '.lka-cuerpo{flex:1;overflow-y:auto;padding:0 20px;overscroll-behavior:contain}' +
    '.lka-pr{display:grid;grid-template-columns:84px minmax(0,1fr);gap:14px;padding:16px 0;border-top:1px solid #e4e4e4}.lka-pr:first-child{border-top:0}' +
    '.lka-pr>img,.lka-pr>i{width:84px;height:105px;object-fit:cover;background:#f3f3f3;display:block}.lka-pr.off>img,.lka-pr.off .lka-t{opacity:.35}' +
    '.lka-n{display:flex;justify-content:space-between;gap:10px;font-size:16px;line-height:1.3;font-weight:700}.lka-n a{color:inherit;text-decoration:none}' +
    '.lka-c{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px;color:#555}.lka-c>span{text-transform:capitalize}' +
    '.lka-c button{border:0;background:none;padding:8px 0;font:inherit;color:#111;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-left:auto}' +
    '.lka-t{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;font-size:14px;color:#555}.lka-col{margin:0 0 8px}' +
    '.lka-t button{min-width:44px;min-height:44px;padding:0 8px;border:1px solid #999;border-radius:0;background:#fff;color:#111;font:600 14px/1.15 ' + C + ';cursor:pointer}.lka-t button small{display:block;font-size:12px;font-weight:400}' +
    '.lka-col button{text-transform:capitalize;padding:0 12px}' +
    '.lka-t button.on{background:#111;border-color:#111;color:#fff}.lka-t button:disabled{color:#8a8a8a;border-color:#e4e4e4;text-decoration:line-through;cursor:default}' +
    '.lka-pr.falta .lka-tal button:not(:disabled){border-color:#d9040f}' +
    '.lka-pie{padding:14px 20px 18px;border-top:1px solid #111}' +
    '.lka-tot{display:flex;justify-content:space-between;align-items:baseline;font-size:16px;font-weight:700}.lka-tot b{font-size:26px;font-weight:800}' +
    '.lka-nota{font-size:14px;line-height:1.45;color:#555;margin:4px 0 12px}.lka-nota b{color:#1c7a3d;font-weight:600}' +
    '.lka-btn{display:block;width:100%;min-height:52px;border:0;border-radius:0;background:#d9040f;color:#fff;font:700 16px/1.2 ' + C + ';cursor:pointer}.lka-btn:disabled{opacity:.5;cursor:default}' +
    '.lka-msg{font-size:14px;font-weight:600;color:#d9040f;margin:8px 0 0}.lka-msg:empty{display:none}' +
    '.lka :focus-visible,.lkh :focus-visible,.lka-panel :focus-visible{outline:3px solid #2b7bff;outline-offset:2px}.lka-tira .lka-look:focus-visible{outline-offset:-3px}' +
    '@media(max-width:1023px) and (min-width:768px){.lkh .lka-tira{grid-auto-columns:300px}}' +
    '@media(max-width:767px){.lk-in{padding:0 16px}.lkh{padding-top:44px}.lkh-cab{margin-bottom:16px}.lkh-cab h2{font-size:24px}.lkh .lka-tira{grid-auto-columns:100%}' +
      // un look entero por vez, sin el siguiente cortado
      '.lka-tira{gap:16px;margin:0 -16px;padding:0 16px;scroll-padding:0 16px;scroll-snap-type:x mandatory}.lka-look{scroll-snap-stop:always}.lka .lka-look{flex:0 0 100%}' +
      '.lka-arriba{padding:36px 0 20px;margin-top:44px}.lka-looks{padding-bottom:40px}.lka-sola{padding:36px 0 40px}.lka-cab img{height:44px}.lka-todo{padding:0 24px}.lka-pre img{height:44px}.lka-pre h2{font-size:24px}.lka-video{padding:0 16px 20px}' +
      '.lka-panel{width:100%;margin:auto 0 0;height:auto;max-height:88dvh}}' +
    '@media(prefers-reduced-motion:reduce){.lka-ver,.lka-pun i{transition:none}}';

  var prods = {}, elegido = {}, abierto = null, ocupado = false, panel, grupos = [];
  Object.keys(PRENDAS).forEach(function (c) {
    var p = PRENDAS[c];
    prods[c] = { nombre: p[0], tipo: p[1], precio: p[2], url: '/productos/' + p[3] + '/', extra: !!p[4], guia: p[5], estado: 'cargando' };
  });
  function prendas(l) {
    return l.map(function (k) { return { clave: k, cod: k.split(' ')[0], color: k.slice(k.indexOf(' ') + 1) }; });
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nomColor(c) { return esc(c.toLowerCase().replace(/\bmarron\b/, 'marrón')); }
  function plata(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function el(x) { return elegido[x.clave] || (elegido[x.clave] = {}); }
  function todas(x) { return prods[x.cod].vars || []; }
  function colores(x) {   // solo los que tienen algún talle; primero el de la foto
    var cs = [];
    todas(x).forEach(function (v) { if (v.ok && cs.indexOf(v.color) < 0) cs.push(v.color); });
    return cs.sort(function (a, b) { return (b === x.color) - (a === x.color); });
  }
  function color(x) { var cs = colores(x), c = el(x).color; return cs.indexOf(c) >= 0 ? c : cs[0] || x.color; }
  function vars(x) { var c = color(x); return todas(x).filter(function (v) { return v.color === c; }); }
  function precio(x) { var v = vars(x)[0]; return v && v.precio || prods[x.cod].precio; }
  function hay(x) { return prods[x.cod].estado !== 'ok' || colores(x).length > 0; }
  function suma(l) { return l.reduce(function (s, x) { return s + precio(x); }, 0); }
  function quiere(x) { return hay(x) && !el(x).no; }
  function linea(l) {
    var t = l.map(function (x) { return prods[x.cod].tipo; }).join(' + ');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function pintarTiras() {
    grupos.forEach(function (g) {
      var quedan = 0;
      g.looks.forEach(function (l, i) {
        var b = g.tira.children[i], con = l.prendas.filter(hay), total = suma(con);
        // sin una prenda principal no hay look
        b.hidden = l.prendas.some(function (x) { return !prods[x.cod].extra && !hay(x); });
        if (!b.hidden) quedan++;
        b.querySelector('.lka-que').textContent = linea(con);
        b.querySelector('.lka-cuo').textContent = CUOTAS + ' cuotas de ' + plata(total / CUOTAS);
        b.querySelector('.lka-sin').textContent = 'Sin interés. Total ' + plata(total);
      });
      g.raiz.style.display = quedan ? '' : 'none';
      g.mover();
    });
  }

  function talle(x, t) {   // calzado: 40 AR arriba y US 8 abajo, como en la página del producto
    var g = prods[x.cod].guia, e = g && g[1][t];
    if (g) return e ? e + ' ' + g[0] + '<small>US ' + esc(t) + '</small>' : 'US ' + esc(t);
    return esc(t.split(' - ')[0]);
  }
  function talles(x) {
    var p = prods[x.cod], vs = vars(x);
    if (p.estado === 'cargando') return 'Cargando talles…';
    if (p.estado === 'error') return 'No pudimos cargar los talles. Miralos en la página del producto.';
    if (!hay(x)) return 'Sin stock';
    if (vs.length === 1 && !esTalle(vs[0].talle)) return 'Talle único';
    return vs.map(function (v) {
      var on = v.talle === el(x).talle;
      return '<button type="button" data-clave="' + esc(x.clave) + '" data-talle="' + esc(v.talle) + '"' + (on ? ' class="on"' : '') + ' aria-pressed="' + on + '"' + (v.ok ? '' : ' disabled') + '>' + talle(x, v.talle) + '</button>';
    }).join('');
  }
  function pintarPanel() {
    if (!abierto) return;
    var ps = abierto.prendas, qs = ps.filter(quiere), total = suma(qs), foco = document.activeElement, huella = null;
    // se redibuja todo: se recuerda qué botón tenía el foco para devolvérselo
    if (foco && panel.contains(foco)) ['talle', 'color', 'quitar'].forEach(function (k) { if (foco.dataset[k]) huella = [k, foco.dataset[k], foco.dataset.clave]; });
    panel.querySelector('h3').textContent = 'Look ' + abierto.nombre;
    panel.querySelector('.lka-cuerpo').innerHTML = ps.map(function (x) {
      var p = prods[x.cod], v = vars(x)[0], q = quiere(x), cs = colores(x), c = color(x);
      return '<div class="lka-pr' + (q ? '' : ' off') + (el(x).falta ? ' falta' : '') + '">' + (v && v.img ? '<img src="' + esc(v.img) + '" alt="">' : '<i></i>') +
        '<div><div class="lka-n"><a href="' + p.url + '">' + p.nombre + '</a><span>' + plata(precio(x)) + '</span></div>' +
        '<div class="lka-c">' + (cs.length > 1 ? '' : '<span>' + nomColor(c) + '</span>') + (hay(x) ? '<button type="button" data-quitar="' + esc(x.clave) + '">' + (q ? 'Quitar' : 'Volver a sumar') + '</button>' : '') + '</div>' +
        (cs.length > 1 ? '<div class="lka-t lka-col" role="group" aria-label="Color">' + cs.map(function (k) {
          return '<button type="button" data-clave="' + esc(x.clave) + '" data-color="' + esc(k) + '"' + (k === c ? ' class="on"' : '') + ' aria-pressed="' + (k === c) + '">' + nomColor(k) + '</button>';
        }).join('') + '</div>' : '') +
        '<div class="lka-t lka-tal" role="group" aria-label="Talle">' + talles(x) + '</div></div></div>';
    }).join('');
    if (huella) [].some.call(panel.querySelectorAll('[data-' + huella[0] + ']'), function (b) {
      if (b.dataset[huella[0]] === huella[1] && b.dataset.clave === huella[2]) { b.focus({ preventScroll: true }); return true; }
    });
    panel.querySelector('.lka-tot b').textContent = plata(total);
    panel.querySelector('.lka-nota').innerHTML = !total ? '' : CUOTAS + ' cuotas sin interés de ' + plata(total / CUOTAS) + ' con débito<br>' +
      (total >= ENVIO_GRATIS ? '<b>Este look tiene envío gratis</b>' : 'Sumando ' + plata(ENVIO_GRATIS - total) + ' tenés envío gratis');
    var b = panel.querySelector('.lka-btn');
    b.disabled = ocupado || !qs.length;
    b.textContent = ocupado ? 'Agregando…' : qs.length === ps.length ? 'AGREGAR EL LOOK AL CARRITO' :
      qs.length ? 'AGREGAR ' + qs.length + (qs.length === 1 ? ' PRENDA' : ' PRENDAS') + ' AL CARRITO' : 'Elegí al menos una prenda';
  }
  function mensaje(t) { panel.querySelector('.lka-msg').textContent = t; }

  // El talle elegido se copia a la otra prenda si todavía no tiene y hay stock.
  // No se copia desde ni hacia calzado: un 10 de zapatilla no es un 10 de remera.
  function elegirTalle(clave, t) {
    var copia = abierto.prendas.some(function (x) { return x.clave === clave && !prods[x.cod].guia; });
    abierto.prendas.forEach(function (x) {
      var e = el(x);
      if (x.clave === clave) { e.talle = t; e.no = false; e.falta = false; }
      else if (copia && !e.talle && !prods[x.cod].guia && vars(x).some(function (v) { return v.ok && v.talle === t; })) { e.talle = t; e.falta = false; }
    });
  }
  function esTalle(t) { return /\d/.test(t) || /^X*[SML]\b/.test(t); }   // "UNICO" no es un talle a elegir
  function talleUnico(x) {
    var vs = vars(x);
    if (vs.length === 1 && vs[0].ok && !esTalle(vs[0].talle)) { el(x).talle = vs[0].talle; el(x).falta = false; }
  }
  function elegirColor(clave, c) {
    var x = abierto.prendas.filter(function (y) { return y.clave === clave; })[0], e = el(x);
    e.color = c; e.no = false;
    if (!vars(x).some(function (v) { return v.ok && v.talle === e.talle; })) e.talle = null;   // ese talle no está en el color nuevo
    talleUnico(x);
  }

  function leer(cod) {
    var p = prods[cod];
    return fetch(p.url, { credentials: 'same-origin' }).then(function (r) {
      if (r.status === 404) { p.vars = []; p.estado = 'ok'; return ''; }
      if (!r.ok) throw 0;
      return r.text();
    }).then(function (html) {
      if (!html) return;
      var d = new DOMParser().parseFromString(html, 'text/html');
      var form = d.querySelector('.js-product-form'), id = form.querySelector('[name="add_to_cart"]').value, iColor = 0, iTalle = 1;
      [].forEach.call(form.querySelectorAll('select[name^="variation"]'), function (s, k) {
        var lab = form.querySelector('label[for="' + s.id + '"]'), t = lab ? lab.textContent.toUpperCase() : '';
        if (/COLOR/.test(t)) iColor = k;
        if (/TALLE/.test(t)) iTalle = k;
      });
      var cont = [].filter.call(d.querySelectorAll('[data-variants]'), function (c) {
        return c.getAttribute('data-variants').indexOf('"product_id":' + id) >= 0;
      })[0];
      p.vars = JSON.parse(cont.getAttribute('data-variants')).map(function (v) {
        return { color: v['option' + iColor], talle: String(v['option' + iTalle]), ok: v.available && v.stock !== 0, precio: v.price_number,
          img: v.image_url ? v.image_url.replace(/^(https?:)?\/\//, 'https://').replace(/-\d+-\d+\.webp/, '-320-0.webp') : '' };
      });
      p.id = id; p.iColor = iColor; p.iTalle = iTalle; p.estado = 'ok';
      grupos.forEach(function (g) { g.looks.forEach(function (l) { l.prendas.forEach(function (x) { if (x.cod === cod) talleUnico(x); }); }); });
    }).catch(function () { p.estado = 'error'; }).then(function () { pintarTiras(); pintarPanel(); });
  }
  // Los productos de cada sección se piden recién cuando está cerca, de a 3.
  function arrancar(g) {
    if (g.arrancado) return;
    g.arrancado = true;
    var cola = [];
    g.looks.forEach(function (l) { l.prendas.forEach(function (x) {
      if (!prods[x.cod].pedido) { prods[x.cod].pedido = true; cola.push(x.cod); }
    }); });
    function otro() { var c = cola.shift(); if (c) leer(c).then(otro); }
    otro(); otro(); otro();
  }

  function agregar() {
    var qs = abierto.prendas.filter(quiere), faltan = qs.filter(function (x) { return !el(x).talle; });
    if (ocupado || !qs.length) return;
    if (faltan.length) {
      faltan.forEach(function (x) { el(x).falta = true; });
      pintarPanel();
      mensaje('Elegí el talle de: ' + faltan.map(function (x) { return prods[x.cod].nombre; }).join(', '));
      return;
    }
    ocupado = true; mensaje(''); pintarPanel();
    var puestas = 0;
    qs.reduce(function (cadena, x) {
      return cadena.then(function () {
        var p = prods[x.cod], f = new FormData();
        f.append('add_to_cart', p.id);
        f.append('variation[' + p.iColor + ']', color(x));
        f.append('variation[' + p.iTalle + ']', el(x).talle);
        f.append('quantity', '1');
        f.append('add_to_cart_enhanced', '1');   // así la tienda responde en JSON
        return fetch('/comprar/', { method: 'POST', body: f, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
          .then(function (r) { return r.ok ? r.json() : {}; })
          .then(function (r) {
            if (!r.success) throw x;
            puestas++; el(x).no = true;      // si falla la siguiente, al reintentar no se repite
          });
      });
    }, Promise.resolve()).then(function () { location.href = '/comprar/'; }, function (x) {
      ocupado = false; pintarPanel();
      mensaje('No pudimos agregar ' + (x && x.cod ? prods[x.cod].nombre : 'una prenda') + '. Probá con otro talle.' + (puestas ? ' Lo anterior ya está en tu carrito.' : ''));
    });
  }

  function abrir(g, l) {
    abierto = l; arrancar(g); mensaje(''); pintarPanel();
    panel.showModal(); panel.querySelector('.lka-cuerpo').scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }

  // La landing es un iframe: se le pide un hueco del alto de esta sección y la sección se pone encima.
  function enLanding(raiz, ancla, f) {
    var caja = document.createElement('div'), y = null, origen = new URL(f.src).origin, vueltas = 0;
    caja.style.cssText = 'position:relative;z-index:1;height:0';
    raiz.style.cssText = 'position:absolute;visibility:hidden';
    caja.appendChild(raiz);
    ancla.parentNode.insertBefore(caja, ancla);
    function pedir() { f.contentWindow.postMessage({ cfaHueco: raiz.offsetHeight }, origen); }
    function ubicar() {
      if (y === null) return;
      var c = caja.getBoundingClientRect(), r = f.getBoundingClientRect();
      raiz.style.left = r.left - c.left + 'px'; raiz.style.width = r.width + 'px'; raiz.style.top = r.top - c.top + y + 'px';
      raiz.style.visibility = '';
    }
    function ajustar() { ubicar(); pedir(); }
    window.addEventListener('message', function (e) {
      if (e.source !== f.contentWindow || e.origin !== origen || !e.data) return;
      if (typeof e.data.cfaHuecoY === 'number') { y = e.data.cfaHuecoY; caja.style.height = '0'; raiz.style.position = 'absolute'; ubicar(); }
      else if (e.data.cfaHeight && y === null) pedir();
    });
    window.addEventListener('resize', ajustar);
    window.addEventListener('load', ajustar);
    f.addEventListener('load', pedir);   // la landing puede redirigir sola a otra versión
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(ajustar); ro.observe(raiz); ro.observe(f); }
    // Hasta que la landing responda se insiste; a los 8 segundos se muestra arriba.
    var iv = setInterval(function () {
      if (y !== null) { clearInterval(iv); return; }
      if (++vueltas < 16) { pedir(); return; }
      clearInterval(iv);
      caja.style.height = ''; raiz.style.cssText = '';
    }, 500);
  }

  function seccion(clase, html) {
    var s = document.createElement('section');
    s.className = clase; s.innerHTML = '<div class="lk-in">' + html + '</div>';
    return s;
  }
  function boton(i, arriba) {
    return '<button type="button" class="lka-look" data-look="' + i + '">' + arriba + '<span class="lka-que"></span><span class="lka-cuo"></span><span class="lka-sin"></span><span class="lka-ver">COMPRAR LOOK</span></button>';
  }
  // Flechas y puntos de una tira. Devuelve la función que los actualiza.
  function carrusel(tira) {
    var car = document.createElement('div'), pun = document.createElement('div'), fl = {};
    car.className = 'lka-car'; tira.parentNode.insertBefore(car, tira); car.appendChild(tira);
    [['ant', 'Look anterior', 'M15 5l-7 7 7 7', -1], ['sig', 'Look siguiente', 'M9 5l7 7-7 7', 1]].forEach(function (x) {
      var b = fl[x[0]] = document.createElement('button');
      b.type = 'button'; b.className = 'lka-fl ' + x[0]; b.hidden = true; b.setAttribute('aria-label', x[1]);
      b.innerHTML = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + x[2] + '"/></svg>';
      b.addEventListener('click', function () {
        var v = visibles(), k = v[Math.max(0, Math.min(v.length - 1, actual(v) + x[3]))];
        if (k) tira.scrollTo({ left: k.offsetLeft - v[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      });
      car.appendChild(b);
    });
    pun.className = 'lka-pun'; pun.setAttribute('aria-hidden', 'true'); car.appendChild(pun);
    function visibles() { return [].filter.call(tira.children, function (c) { return !c.hidden; }); }
    function actual(v) {
      var n = 0;
      v.forEach(function (c, i) { if (Math.abs(c.offsetLeft - v[0].offsetLeft - tira.scrollLeft) < Math.abs(v[n].offsetLeft - v[0].offsetLeft - tira.scrollLeft)) n = i; });
      return n;
    }
    function mover() {
      var v = visibles(), sobra = tira.scrollWidth - tira.clientWidth, n = actual(v), foto = v[0] && v[0].firstElementChild;
      fl.ant.hidden = sobra < 8 || tira.scrollLeft < 8;
      fl.sig.hidden = sobra < 8 || tira.scrollLeft > sobra - 8;
      if (foto) fl.ant.style.top = fl.sig.style.top = foto.offsetHeight / 2 + 'px';
      pun.hidden = sobra < 8 || !v[1] || v[0].offsetWidth < tira.clientWidth * .8;   // solo de a un look
      if (pun.children.length !== v.length) pun.innerHTML = v.map(function () { return '<i></i>'; }).join('');
      [].forEach.call(pun.children, function (p, i) { p.className = i === n ? 'on' : ''; });
    }
    tira.addEventListener('scroll', mover, { passive: true });
    window.addEventListener('resize', mover);
    if ('ResizeObserver' in window) new ResizeObserver(mover).observe(tira);
    return mover;
  }
  function grupo(raiz, looks) {
    var g = { raiz: raiz, looks: looks, tira: raiz.querySelector('.lka-tira') };
    g.mover = carrusel(g.tira);
    grupos.push(g);
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest('[data-look]');
      if (b) abrir(g, looks[+b.dataset.look]);
    });
    return g;
  }

  function iniciar() {
    var video = null, antes = null, ancla = null, f = null;
    if (enInicio) {
      video = document.querySelector('[data-store="home-video"]');
      antes = video || document.querySelector('[data-store="home-products-new"]');
    } else { f = document.querySelector('iframe[src*="captainfin-active"]'); ancla = f && f.closest('section'); }
    if (!antes && !ancla) return;

    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    if (enInicio) {
      var arma = seccion('lkh', '<div class="lkh-cab"><h2>Armá tu look</h2><a href="/hombre1/" aria-label="Ver todo: Armá tu look">Ver todo</a></div><div class="lka-tira">' +
        ARMA.map(function (l, i) {
          return boton(i, '<span class="lkh-fotos">' + l[1].map(function (n) { return '<span><img loading="lazy" src="' + IMG + n + '.jpg" alt=""></span>'; }).join('') + '</span>' +
            '<span class="lkh-logos">' + l[0].map(function (k) { var g = LOGOS[k]; return '<img src="' + IMG + g[0] + '" alt="' + g[1] + '" style="height:' + g[2] + 'px">'; }).join('<i aria-hidden="true"></i>') + '</span>');
        }).join('') + '</div>');
      antes.parentNode.insertBefore(arma, antes);
      grupo(arma, ARMA.map(function (l) { return { nombre: l[0].map(function (k) { return LOGOS[k][1]; }).join(' + '), prendas: prendas(l[2]) }; }));
    }

    var tira = '<div class="lka-tira">' + ACTIVE.map(function (l, i) {
      return boton(i, '<span class="lka-foto"><img loading="lazy" src="' + FOTOS + l[0] + '.jpg" alt=""></span><span class="lka-nom">' + l[1] + '</span>');
    }).join('') + '</div>';
    var active;
    if (enInicio) {
      var cab = seccion('lka lka-arriba', '<div class="lka-cab"><h2><img src="' + FOTOS + 'logo.png" alt="Captain Fin Active"></h2><a class="lka-todo" href="/activewear/" aria-label="Ver todo Captain Fin Active">Ver todo</a></div>');
      antes.parentNode.insertBefore(cab, antes);
      active = seccion('lka lka-looks', tira);
      antes.parentNode.insertBefore(active, video ? video.nextSibling : antes);
      if (video) video.classList.add('lka-video');
    } else {
      active = seccion('lka lka-sola', '<div class="lka-pre"><img src="' + FOTOS + 'logo.png" alt="Captain Fin"><h2>Comprá el look</h2><p>Looks completos para entrenar. Elegí tus talles y llevate todo junto, en ' + CUOTAS + ' cuotas sin interés con tarjeta de débito.</p></div>' + tira);
      enLanding(active, ancla, f);
    }
    grupo(active, ACTIVE.map(function (l) { return { nombre: l[1], prendas: prendas(l[2]) }; }));

    panel = document.createElement('dialog');
    panel.className = 'lka-panel'; panel.setAttribute('aria-label', 'Elegí color y talle del look');
    panel.innerHTML = '<div class="lka-top"><h3></h3><button type="button" class="lka-x" aria-label="Cerrar">&times;</button></div><div class="lka-cuerpo"></div>' +
      '<div class="lka-pie"><div class="lka-tot"><span>Total</span><b></b></div><p class="lka-nota"></p><button type="button" class="lka-btn"></button><p class="lka-msg" role="status"></p></div>';
    document.body.appendChild(panel);
    panel.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    panel.addEventListener('click', function (e) {
      if (e.target === panel || e.target.closest('.lka-x')) { panel.close(); return; }
      var b = e.target.closest('button');
      if (!b || ocupado) return;
      if (b.className === 'lka-btn') { agregar(); return; }
      mensaje('');
      if (b.dataset.talle) elegirTalle(b.dataset.clave, b.dataset.talle);
      else if (b.dataset.color) elegirColor(b.dataset.clave, b.dataset.color);
      else if (b.dataset.quitar) { var x = el({ clave: b.dataset.quitar }); x.no = !x.no; x.falta = false; }
      pintarPanel();
    });

    pintarTiras();
    grupos.forEach(function (g) {
      if (!('IntersectionObserver' in window)) { arrancar(g); return; }
      var ob = new IntersectionObserver(function (es) {
        if (es.some(function (x) { return x.isIntersecting; })) { ob.disconnect(); arrancar(g); }
      }, { rootMargin: '600px' });
      ob.observe(g.raiz);
    });
    window.dispatchEvent(new Event('looks:listos'));   // home-nueva.js acomoda el orden
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
