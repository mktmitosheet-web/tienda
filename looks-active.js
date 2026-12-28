/* =====================================================================
   LOOKS ACTIVE - Captain Fin Active (shop the look)
   Fotos de cuerpo entero de cada look. Al tocar una se abre un panel para
   elegir los talles y mandar todo el look junto al carrito.
   Aparece en:
   - el inicio, arriba de la sección que dice ANTES_DE;
   - /activewear/, debajo del video de la landing. La landing (Vercel) deja un hueco y
     esta sección se ubica encima; si no responde, va arriba de la landing.
   Precio, foto de cada prenda, talles y stock se leen solos de cada producto.
   Un look desaparece solo si se agota la remera o el short.

   Para cambiar un look: editar LOOKS. Foto en img/looks-active/NOMBRE.jpg (vertical 4:5).
   ===================================================================== */
(function () {
  if (window.__looksActive) return;   // por si se carga dos veces
  window.__looksActive = true;
  var enInicio = location.pathname === '/' && !/[?&]look=/.test(location.search);
  var enActive = /^\/activewear\/?$/.test(location.pathname);
  if (!enInicio && !enActive) return;

  var CUOTAS = 6;               // igual que en gocuotas.js
  var ENVIO_GRATIS = 159999;    // igual que en envio-gratis.js
  var ANTES_DE = '[data-store="home-products-new"]';   // lugar en el inicio
  var yo = document.currentScript;
  var BASE = yo && yo.src ? yo.src.replace(/[^\/]*$/, '') : 'https://mktmitosheet-web.github.io/tienda/';
  var FOTOS = BASE + 'img/looks-active/';

  // código: [nombre, precio (se actualiza solo), link, ¿el look puede ir sin esta prenda?]
  var PRENDAS = {
    cf060038: ['Gorra Trail Peak', 59000, 'gorra-captain-fin-trail-peak-active-cf060038-1xeok', true],
    cf060033: ['Gorra Trailhead', 50000, 'gorra-captain-fin-trailhead-active-cf060033-te3xf', true],
    cf255118: ['Remera Roger', 59000, 'remera-deportiva-captain-fin-roger-active-cf255118-v1czk'],
    cf265127: ['Remera Storm', 59000, 'remera-captain-fin-storm-active-cf265127-bz5by'],
    cf255601: ['Musculosa Brady', 45000, 'musculosa-deportiva-captain-fin-brady-active-cf255601-utw3d'],
    cf235600: ['Musculosa Ation', 45000, 'musculosa-captain-fin-ation-active-cf235600'],
    cf255504: ['Musculosa Tide Tested', 35000, 'musculosa-captain-fin-tide-tested-active-cf255504-c8ugy'],
    cf263605: ['Short Blaze', 69000, 'short-captain-fin-blaze-active-cf263605-1y004'],
    cf263604: ['Short Spyke', 69000, 'short-captain-fin-spyke-active-cf263604-347oz'],
    cf253601: ['Short Bolt', 55000, 'short-deportivo-captain-fin-bolt-active-cf253601-kv6j0'],
    cf263601: ['Short Norris', 69000, 'short-captain-fin-norris-active-cf263601-1s1si']
  };
  // [foto, nombre, prendas "código COLOR"]
  var LOOKS = [
    ['running', 'Running', ['cf255118 GRIS', 'cf263605 NEGRO', 'cf060038 NEGRO']],
    ['gym', 'Gym', ['cf255601 NEGRO', 'cf253601 VERDE']],
    ['playa', 'Playa', ['cf235600 GRIS', 'cf263601 GRIS', 'cf060033 NEGRO']],
    ['training', 'Training', ['cf265127 BEIGE', 'cf263604 NEGRO']],
    ['urbano', 'Urbano',['cf255504 MELANGE GRIS', 'cf263605 GRIS', 'cf060038 GRIS']]
  ];

  var T = '"Bebas Neue",Oswald,Impact,sans-serif', C = 'Gabarito,Roboto,Arial,sans-serif';
  // Negro y crudo: los colores de la landing de Captain Fin Active
  var CSS =
    '.lka,.lka-panel{--ink:#141413;--cr:#F3F1EC;--ar:#E4DCC8;--g:#a9a598;font-family:' + C + '}.lka *,.lka-panel *{box-sizing:border-box}' +
    '.lka{background:var(--ink);color:var(--cr);padding:52px 0 56px;scroll-margin-top:80px}' +
    '.lka-cab{max-width:1320px;margin:0 auto 28px;padding:0 24px;text-align:center}' +
    '.lka-cab img{display:block;height:40px;width:auto;margin:0 auto 16px}' +
    '.lka-cab h2{font:400 56px/.95 ' + T + ';letter-spacing:.02em;text-transform:uppercase;margin:0;color:var(--cr)}.lka-cab p{font-size:16px;line-height:1.4;margin:8px auto 0;max-width:470px;text-wrap:balance;color:var(--ar)}' +
    '.lka-tira{display:flex;gap:12px;max-width:1320px;margin:0 auto;padding:0 24px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 24px;scrollbar-width:none}.lka-tira::-webkit-scrollbar{display:none}' +
    '.lka-look{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;flex:1 1 0;min-width:224px;scroll-snap-align:start;border:0;background:none;padding:0;text-align:left;cursor:pointer;color:var(--cr);font-family:inherit}' +
    '.lka-foto{display:block;flex:none;aspect-ratio:4/5;overflow:hidden;background:#262624}' +
    '.lka-foto img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.7,.2,1)}' +
    '@media(hover:hover){.lka-look:hover img{transform:scale(1.03)}.lka-look:hover .lka-ver{background:var(--cr);color:var(--ink)}}' +
    '.lka-nom{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:14px;font:400 30px/1 ' + T + ';letter-spacing:.02em}.lka-nom b{font-size:24px;font-weight:400;color:var(--ar)}' +
    '.lka-cuo{display:block;font-size:14px;line-height:20px;color:var(--ar);margin-top:4px;white-space:nowrap}.lka-cuo strong{font-weight:700;color:var(--cr)}' +
    '.lka-que{display:block;height:63px;font-size:14px;line-height:21px;color:var(--g);margin:4px 0 14px}.lka-que i{display:block;font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.lka-ver{display:block;margin-top:auto;border:1.5px solid var(--cr);padding:12px 8px 9px;text-align:center;font:400 19px/1 ' + T + ';letter-spacing:.05em;color:var(--cr);transition:background .2s,color .2s}' +
    '.lka-panel{border:0;padding:0;margin:0 0 0 auto;width:460px;max-width:100%;height:100dvh;max-height:none;background:#fff;color:var(--ink);overflow:hidden}' +
    '.lka-panel[open]{display:flex;flex-direction:column}.lka-panel::backdrop{background:rgba(0,0,0,.6)}' +
    '.lka-top{display:flex;justify-content:space-between;align-items:center;padding:12px 12px 10px 20px;background:var(--ink)}' +
    '.lka-top h3{font:400 32px/1 ' + T + ';letter-spacing:.02em;margin:4px 0 0;color:var(--cr)}' +
    '.lka-x{width:44px;height:44px;border:0;background:none;font-size:28px;line-height:1;cursor:pointer;color:var(--cr)}' +
    '.lka-cuerpo{flex:1;overflow-y:auto;padding:0 20px;overscroll-behavior:contain}' +
    '.lka-pr{display:grid;grid-template-columns:84px minmax(0,1fr);gap:14px;padding:14px 0;border-top:1px solid #e6e6e6}.lka-pr:first-child{border-top:0}' +
    '.lka-pr>img,.lka-pr>i{width:84px;height:105px;object-fit:cover;background:#f3f3f3;display:block}.lka-pr.off>img,.lka-pr.off .lka-t{opacity:.35}' +
    '.lka-n{display:flex;justify-content:space-between;gap:8px;font:400 22px/1.1 ' + T + ';letter-spacing:.02em}.lka-n a{color:inherit;text-decoration:none}' +
    '.lka-c{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:#5e5b54}.lka-c span{text-transform:capitalize}' +
    '.lka-c button{border:0;background:none;padding:6px 0;font:inherit;color:var(--ink);text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    '.lka-t{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;font-size:14px;color:#5e5b54}' +
    '.lka-t button{min-width:40px;height:40px;padding:0 8px;border:1px solid #b5b1a8;border-radius:0;background:#fff;color:var(--ink);font:500 14px ' + C + ';cursor:pointer}' +
    '.lka-t button.on{background:var(--ink);border-color:var(--ink);color:var(--cr)}.lka-t button:disabled{color:#aaa;border-color:#e6e6e6;text-decoration:line-through;cursor:default}' +
    '.lka-pr.falta .lka-t button:not(:disabled){border-color:#c8102e}' +
    '.lka-pie{padding:14px 20px 18px;border-top:1px solid var(--ink)}' +
    '.lka-tot{display:flex;justify-content:space-between;align-items:baseline;font:400 22px/1 ' + T + ';letter-spacing:.02em}.lka-tot b{font-size:34px;font-weight:400}' +
    '.lka-nota{font-size:14px;line-height:1.45;color:#5e5b54;margin:4px 0 12px}.lka-nota b{color:#1c7a3d;font-weight:600}' +
    '.lka-btn{display:block;width:100%;min-height:52px;border:0;border-radius:0;background:var(--ink);color:var(--cr);padding:3px 0 0;font:400 22px/1 ' + T + ';letter-spacing:.05em;cursor:pointer}.lka-btn:disabled{opacity:.5;cursor:default}' +
    '.lka-msg{font-size:14px;font-weight:600;color:#c8102e;margin:8px 0 0}.lka-msg:empty{display:none}' +
    '.lka button:focus-visible,.lka-x:focus-visible{outline:2px solid var(--ar);outline-offset:2px}.lka-cuerpo :focus-visible,.lka-btn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}' +
    '@media(max-width:767px){.lka{padding:36px 0 40px;scroll-margin-top:60px}.lka-cab{padding:0 16px;margin-bottom:20px}.lka-cab img{height:32px;margin-bottom:12px}.lka-cab h2{font-size:42px}.lka-tira{padding:0 16px;scroll-padding:0 16px;gap:10px;scroll-snap-type:x mandatory}.lka-look{flex:0 0 74vw}' +
    '.lka-panel{width:100%;margin:auto 0 0;height:auto;max-height:88dvh}}' +
    '@media(prefers-reduced-motion:reduce){.lka-foto img,.lka-ver{transition:none}}';

  var prods = {}, elegido = {}, abierto = null, ocupado = false, arrancado = false, raiz, panel;
  Object.keys(PRENDAS).forEach(function (c) {
    var p = PRENDAS[c];
    prods[c] = { nombre: p[0], precio: p[1], url: '/productos/' + p[2] + '/', extra: !!p[3], estado: 'cargando' };
  });
  LOOKS = LOOKS.map(function (l) {
    return { foto: l[0], nombre: l[1], prendas: l[2].map(function (k) {
      return { clave: k, cod: k.split(' ')[0], color: k.slice(k.indexOf(' ') + 1) };
    }) };
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plata(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function el(x) { return elegido[x.clave] || (elegido[x.clave] = {}); }
  function vars(x) { return (prods[x.cod].vars || []).filter(function (v) { return v.color === x.color; }); }
  function precio(x) { var v = vars(x)[0]; return v && v.precio || prods[x.cod].precio; }
  function hay(x) { return prods[x.cod].estado !== 'ok' || vars(x).some(function (v) { return v.ok; }); }
  function suma(l) { return l.reduce(function (s, x) { return s + precio(x); }, 0); }
  function quiere(x) { return hay(x) && !el(x).no; }

  function pintarTira() {
    var tira = raiz.querySelector('.lka-tira');
    LOOKS.forEach(function (l, i) {
      var b = tira.children[i], con = l.prendas.filter(hay);
      // sin remera o sin short no hay look
      b.hidden = l.prendas.some(function (x) { return !prods[x.cod].extra && !hay(x); });
      b.style.display = b.hidden ? 'none' : '';
      b.querySelector('b').textContent = plata(suma(con));
      b.querySelector('.lka-cuo').innerHTML = CUOTAS + ' cuotas de <strong>' + plata(suma(con) / CUOTAS) + '</strong> sin interés';
      b.querySelector('.lka-que').innerHTML = con.map(function (x) { return '<i>' + prods[x.cod].nombre + '</i>'; }).join('');
    });
    var quedan = LOOKS.some(function (l, i) { return !tira.children[i].hidden; });
    raiz.style.display = quedan ? '' : 'none';
  }

  function talles(x) {
    var p = prods[x.cod], vs = vars(x);
    if (p.estado === 'cargando') return 'Cargando talles…';
    if (p.estado === 'error') return 'No pudimos cargar los talles. Miralos en la página del producto.';
    if (!hay(x)) return 'Sin stock';
    if (vs.length === 1) return 'Talle único';
    return vs.map(function (v) {
      var on = v.talle === el(x).talle;
      return '<button type="button" data-clave="' + esc(x.clave) + '" data-talle="' + esc(v.talle) + '"' + (on ? ' class="on"' : '') + ' aria-pressed="' + on + '"' + (v.ok ? '' : ' disabled') + '>' + esc(v.talle.split(' - ')[0]) + '</button>';
    }).join('');
  }
  function pintarPanel() {
    if (!abierto) return;
    var ps = abierto.prendas, qs = ps.filter(quiere), total = suma(qs);
    panel.querySelector('h3').textContent = 'Look ' + abierto.nombre;
    panel.querySelector('.lka-cuerpo').innerHTML = ps.map(function (x) {
      var p = prods[x.cod], v = vars(x)[0], q = quiere(x);
      return '<div class="lka-pr' + (q ? '' : ' off') + (el(x).falta ? ' falta' : '') + '">' + (v && v.img ? '<img src="' + esc(v.img) + '" alt="">' : '<i></i>') +
        '<div><div class="lka-n"><a href="' + p.url + '">' + p.nombre + '</a><span>' + plata(precio(x)) + '</span></div>' +
        '<div class="lka-c"><span>' + esc(x.color.toLowerCase()) + '</span>' + (hay(x) ? '<button type="button" data-quitar="' + esc(x.clave) + '">' + (q ? 'Quitar' : 'Volver a sumar') + '</button>' : '') + '</div>' +
        '<div class="lka-t">' + talles(x) + '</div></div></div>';
    }).join('');
    panel.querySelector('.lka-tot b').textContent = plata(total);
    panel.querySelector('.lka-nota').innerHTML = !total ? '' : CUOTAS + ' cuotas sin interés de ' + plata(total / CUOTAS) + ' con débito<br>' +
      (total >= ENVIO_GRATIS ? '<b>Este look tiene envío gratis</b>' : 'Sumando ' + plata(ENVIO_GRATIS - total) + ' tenés envío gratis');
    var b = panel.querySelector('.lka-btn');
    b.disabled = ocupado || !qs.length;
    b.textContent = ocupado ? 'Agregando…' : qs.length === ps.length ? 'Agregar el look al carrito' :
      qs.length ? 'Agregar ' + qs.length + (qs.length === 1 ? ' prenda' : ' prendas') + ' al carrito' : 'Elegí al menos una prenda';
  }
  function mensaje(t) { panel.querySelector('.lka-msg').textContent = t; }

  // El talle elegido se copia a la otra prenda si todavía no tiene y hay stock.
  function elegirTalle(clave, talle) {
    abierto.prendas.forEach(function (x) {
      var e = el(x);
      if (x.clave === clave) { e.talle = talle; e.no = false; e.falta = false; }
      else if (!e.talle && vars(x).some(function (v) { return v.ok && v.talle === talle; })) { e.talle = talle; e.falta = false; }
    });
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
      LOOKS.forEach(function (l) { l.prendas.forEach(function (x) {
        if (x.cod === cod && vars(x).length === 1 && hay(x)) el(x).talle = vars(x)[0].talle;
      }); });
    }).catch(function () { p.estado = 'error'; }).then(function () { pintarTira(); pintarPanel(); });
  }
  // Los productos se piden recién cuando la sección está cerca, de a 3.
  function arrancar() {
    if (arrancado) return;
    arrancado = true;
    var cola = Object.keys(prods);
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
        f.append('variation[' + p.iColor + ']', x.color);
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

  function abrir(l) {
    abierto = l; arrancar(); mensaje(''); pintarPanel();
    panel.showModal(); panel.querySelector('.lka-cuerpo').scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }

  // La landing es un iframe: se le pide un hueco del alto de esta sección y la sección se pone encima.
  function enLanding(ancla, f) {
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

  function iniciar() {
    var ancla = null, antes = null, f = null;
    if (enInicio) antes = document.querySelector(ANTES_DE);
    else { f = document.querySelector('iframe[src*="captainfin-active"]'); ancla = f && f.closest('section'); }
    if (!antes && !ancla) return;

    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap'; document.head.appendChild(l);
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    raiz = document.createElement('section');
    raiz.className = 'lka';
    raiz.innerHTML = '<div class="lka-cab"><img src="' + FOTOS + 'logo.png" alt="Captain Fin"><h2>' + (enActive ? 'Comprá el look' : 'Captain Fin Active') + '</h2><p>Looks completos para entrenar. Elegí tus talles y llevate todo junto, en ' + CUOTAS + ' cuotas sin interés con tarjeta de débito.</p></div><div class="lka-tira">' +
      LOOKS.map(function (l, i) {
        return '<button type="button" class="lka-look" data-look="' + i + '"><span class="lka-foto"><img loading="lazy" src="' + FOTOS + l.foto + '.jpg" alt="Look ' + l.nombre + '"></span>' +
          '<span class="lka-nom">' + l.nombre + '<b></b></span><span class="lka-cuo"></span><span class="lka-que"></span><span class="lka-ver">Elegir talles</span></button>';
      }).join('') + '</div>';
    if (antes) antes.parentNode.insertBefore(raiz, antes);
    else enLanding(ancla, f);

    panel = document.createElement('dialog');
    panel.className = 'lka-panel';
    panel.innerHTML = '<div class="lka-top"><h3></h3><button type="button" class="lka-x" aria-label="Cerrar">&times;</button></div><div class="lka-cuerpo"></div>' +
      '<div class="lka-pie"><div class="lka-tot"><span>Total</span><b></b></div><p class="lka-nota"></p><button type="button" class="lka-btn"></button><p class="lka-msg" role="status"></p></div>';
    document.body.appendChild(panel);

    raiz.addEventListener('click', function (e) {
      var b = e.target.closest('[data-look]');
      if (b) abrir(LOOKS[+b.dataset.look]);
    });
    panel.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    panel.addEventListener('click', function (e) {
      if (e.target === panel || e.target.closest('.lka-x')) { panel.close(); return; }
      var b = e.target.closest('button');
      if (!b || ocupado) return;
      if (b.className === 'lka-btn') { agregar(); return; }
      mensaje('');
      if (b.dataset.talle) elegirTalle(b.dataset.clave, b.dataset.talle);
      else if (b.dataset.quitar) { var x = el({ clave: b.dataset.quitar }); x.no = !x.no; x.falta = false; }
      pintarPanel();
    });

    pintarTira();
    if ('IntersectionObserver' in window) {
      var ob = new IntersectionObserver(function (es) {
        if (es.some(function (x) { return x.isIntersecting; })) { ob.disconnect(); arrancar(); }
      }, { rootMargin: '600px' });
      ob.observe(raiz);
    } else arrancar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
