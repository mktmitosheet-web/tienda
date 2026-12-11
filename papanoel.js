/* Campaña Navidad: Papá Noel en trineo con renos que sigue el cursor (estilo aerosol, como las piezas
   de la vidriera) y deja una estela de estrellas. SOLO en el inicio (home) de la tienda.
   En compu sigue el mouse y se desvanece a los 35 s (si después se mueve el mouse, vuelve); en celular cruza la pantalla en diagonal,
   subiendo, y vuelve a cruzar cada 20 s. No tapa clics. Para apagarlo: sacarlo de cargador.js.
   El dibujo es papanoel.png (renos con gorras); si la imagen no carga, usa el dibujo en aerosol de este archivo.
   Ajustes: editar CONFIG (ancho, velocidad, segundos hasta desaparecer). */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ---------------- CONFIG ---------------- */
  var CONFIG = {
    width: 240,          // ancho en compu (px)
    widthMobile: 150,    // ancho en celular (px)
    follow: 0.055,       // qué tan rápido persigue al cursor (0.02 lento – 0.15 rápido)
    wanderSpeed: 2.2,    // velocidad cuando vuela solo
    trail: true,         // estela de estrellas
    trailEvery: 26,      // cada cuántos px suelta una estrella
    hideAfter: 35,       // segundos hasta desvanecerse (0 = nunca)
    mobile: true,        // en celular cruza la pantalla una vez y se va (false = no se muestra)
    mobileSpeed: 150,    // celular: velocidad del cruce (px por segundo)
    mobileStartY: 0.62,  // celular: altura donde entra (0 = arriba, 1 = abajo)
    mobileRise: 0.42,    // celular: cuánto sube en diagonal (0 = horizontal)
    mobileEvery: 20,     // celular: cada cuántos segundos vuelve a cruzar (0 = una sola vez)
    image: 'papanoel.png', // dibujo (PNG transparente, en la misma carpeta que este archivo); si no carga, usa el dibujo de abajo
    zIndex: 9999
  };
  // carpeta desde donde se cargó este archivo (GitHub Pages en la tienda, la carpeta local en las pruebas)
  var BASE = ((document.currentScript && document.currentScript.src) || 'https://mktmitosheet-web.github.io/tienda/').replace(/[^\/?#]*([?#].*)?$/, '');

  var isTouch = !!(window.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches);
  if (isTouch && !CONFIG.mobile) return;

  /* ---------------- PALETA (piezas de la campaña) ---------------- */
  var RED = '#e1251b', YEL = '#f7b10c', ORA = '#ec9a0c', TEAL = '#12a88a',
      BROWN = '#a0683c', BROWN2 = '#d6a874', SKIN = '#f5c9a8', BLK = '#0b0b0b', WHT = '#ffffff';

  /* ---------------- ESTILOS + FILTROS ---------------- */
  var css =
    '#pn-santa{position:fixed;left:0;top:0;pointer-events:none;z-index:' + CONFIG.zIndex + ';will-change:transform;transition:opacity 1.2s;opacity:0}' +
    '#pn-santa svg{width:100%;height:auto;display:block;overflow:visible}' +
    '.pn-trail{position:fixed;left:0;top:0;pointer-events:none;z-index:' + (CONFIG.zIndex - 1) + '}' +
    '.pn-trail svg{display:block;width:100%;height:auto;overflow:visible}' +
    '.pn-bob{animation:pn-bob .9s ease-in-out infinite alternate}' +
    '.pn-leg-a{animation:pn-legA .42s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0 0}' +
    '.pn-leg-b{animation:pn-legB .42s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 0}' +
    '.pn-nose{animation:pn-glow 1.1s ease-in-out infinite alternate}' +
    '@keyframes pn-bob{from{transform:translateY(-3px)}to{transform:translateY(3px)}}' +
    '@keyframes pn-legA{from{transform:rotate(-30deg)}to{transform:rotate(18deg)}}' +
    '@keyframes pn-legB{from{transform:rotate(30deg)}to{transform:rotate(-18deg)}}' +
    '@keyframes pn-glow{from{opacity:.7}to{opacity:1}}' +
    /* celular: el dibujo queda quieto por dentro (se pinta una sola vez) y todo el movimiento lo hace
       la placa de video, así no se traba */
    '#pn-santa img{width:100%;height:auto;display:block;animation:pn-bob .9s ease-in-out infinite alternate;-webkit-user-drag:none;user-select:none}' +
    '#pn-santa.pn-movil svg,#pn-santa.pn-movil img{animation:pn-bob .9s ease-in-out infinite alternate;will-change:transform}' +
    '#pn-santa.pn-movil .pn-bob,#pn-santa.pn-movil .pn-leg-a,#pn-santa.pn-movil .pn-leg-b,#pn-santa.pn-movil .pn-nose{animation:none}';

  var filters =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
      '<filter id="pnRoughSoft" x="-20%" y="-20%" width="140%" height="140%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="9" result="n"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter>' +
      '<filter id="pnSpray" x="-15%" y="-15%" width="130%" height="130%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="11" result="n"/>' +
        '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 0 0 -2.05" result="m"/>' +
        '<feComposite in="m" in2="SourceAlpha" operator="in" result="patch"/>' +
        '<feComponentTransfer in="patch" result="patch2"><feFuncA type="linear" slope="0.3"/></feComponentTransfer>' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="4" result="f"/>' +
        '<feColorMatrix in="f" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  7 0 0 0 -4.6" result="w"/>' +
        '<feComposite in="w" in2="SourceAlpha" operator="in" result="wsp"/>' +
        '<feComponentTransfer in="wsp" result="wsp2"><feFuncA type="linear" slope="0.45"/></feComponentTransfer>' +
        '<feMerge result="tex"><feMergeNode in="SourceGraphic"/><feMergeNode in="patch2"/><feMergeNode in="wsp2"/></feMerge>' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="2" result="d"/>' +
        '<feDisplacementMap in="tex" in2="d" scale="4" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter>' +
    '</defs></svg>';

  /* ---------------- DIBUJO ---------------- */
  var LWK = 0.55;   // grosor de líneas (versión fina)
  var OUT = 6;      // grosor del contorno negro exterior
  var LN = ' stroke-linecap="round" stroke-linejoin="round" fill="none"';
  var seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  function ell(cx, cy, rx, ry) { return 'M' + (cx - rx) + ' ' + cy + ' a' + rx + ' ' + ry + ' 0 1 0 ' + (2 * rx) + ' 0 a' + rx + ' ' + ry + ' 0 1 0 ' + (-2 * rx) + ' 0Z'; }
  function line(d, c, w, extra) { return '<path d="' + d + '" stroke="' + c + '" stroke-width="' + (w * LWK).toFixed(2) + '"' + LN + (extra || '') + '/>'; }
  function spray(b, n) {
    var s = '', cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, rx = (b[2] - b[0]) / 2, ry = (b[3] - b[1]) / 2;
    for (var i = 0; i < n; i++) {
      var a = rnd() * Math.PI * 2, d = 0.75 + Math.pow(rnd(), 0.6) * 0.55;
      var r = rnd() < 0.05 ? 1.5 + rnd() * 1.3 : 0.4 + rnd() * 1.1;
      s += '<circle cx="' + (cx + Math.cos(a) * rx * d).toFixed(1) + '" cy="' + (cy + Math.sin(a) * ry * d).toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + BLK + '"/>';
    }
    return s;
  }
  function drip(x, y, len) {
    var w = 2.1;
    return '<path d="M' + x + ' ' + (y - 3) + ' C' + (x - 0.6) + ' ' + (y + len * 0.4) + ' ' + (x + 0.6) + ' ' + (y + len * 0.7) + ' ' + x + ' ' + (y + len) + '" stroke="' + BLK + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/>' +
           '<ellipse cx="' + x + '" cy="' + (y + len + 0.5) + '" rx="' + (w * 0.85) + '" ry="' + (w * 1.05) + '" fill="' + BLK + '"/>';
  }
  function sparkle(x, y, s) {
    return '<path d="M' + x + ' ' + (y - s) + ' Q' + x + ' ' + y + ' ' + (x + s) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + s) + ' Q' + x + ' ' + y + ' ' + (x - s) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - s) + 'Z" fill="#fff" stroke="' + BLK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function sw(sh) { return (sh.role === 'antler' || sh.role === 'runner') ? sh.w * 0.6 : sh.w; }
  var COL = { sack: TEAL, suit: RED, hat: RED, sleigh: RED, skin: SKIN, beard: WHT, white: WHT, mitten: BLK,
              runner: BLK, rbody: BROWN, rlight: BROWN2, tail: WHT, antler: BLK };

  // pieza en capas: salpicado + patas + contorno negro con chorreados + color con textura + detalles
  function part(shapes, legs, bbox, nDots, drips, extra) {
    var s = '<g>' + spray(bbox, nDots) + '</g>';
    if (legs) {
      s += '<g filter="url(#pnRoughSoft)">';
      legs.forEach(function (l) { s += '<path class="' + l[0] + '" d="' + l[1] + '" stroke="' + BLK + '" stroke-width="4.2"' + LN + ' style="animation-delay:' + l[2] + 's"/>'; });
      s += '</g>';
    }
    var back = '', fills = '';
    shapes.forEach(function (sh) {
      back += sh.w
        ? '<path d="' + sh.d + '" stroke="' + BLK + '" stroke-width="' + (sw(sh) + (sh.role === 'antler' ? 1.2 : sh.role === 'runner' ? 2 : OUT)) + '"' + LN + '/>'
        : '<path d="' + sh.d + '" fill="' + BLK + '" stroke="' + BLK + '" stroke-width="' + OUT + '" stroke-linejoin="round"/>';
      var c = COL[sh.role];
      fills += sh.w ? '<path d="' + sh.d + '" stroke="' + c + '" stroke-width="' + sw(sh) + '"' + LN + '/>' : '<path d="' + sh.d + '" fill="' + c + '"/>';
    });
    s += '<g filter="url(#pnRoughSoft)">' + back + drips.map(function (d) { return drip(d[0], d[1], d[2]); }).join('') + '</g>';
    s += '<g filter="url(#pnSpray)" transform="translate(-1.2 -.9)">' + fills + '</g>';
    return s + extra;
  }

  function reno(x, y, sc, delay, lead) {
    var shapes = [
      { role: 'rbody', d: ell(42, 44, 31, 14) },
      { role: 'rlight', d: ell(46, 51, 17, 4) },
      { role: 'rbody', d: 'M62 40 L76 12 L88 16 L76 47 Z' },
      { role: 'rbody', d: 'M76 8 Q86 2 100 10 Q107 14 102 19 Q92 22 80 18 Z' },
      { role: 'rbody', d: 'M79 8 l-9 -4 l4 8z' },
      { role: 'tail', d: 'M14 38 l-11 -6 l3 10z' },
      { role: 'antler', w: 4.5, d: 'M80 6 L73 -11 M76 -3 L66 -9 M86 6 L90 -14 M89 -4 L99 -10' }
    ];
    var legs = [['pn-leg-b', 'M22 48 L8 66 L1 62', delay], ['pn-leg-b', 'M31 50 L20 70', delay],
                ['pn-leg-a', 'M62 48 L79 61 L86 56', delay], ['pn-leg-a', 'M54 51 L67 70', delay]];
    var nose = lead
      ? '<circle class="pn-nose" cx="105" cy="15" r="6.5" fill="' + RED + '" stroke="' + BLK + '" stroke-width="2.5"/><circle cx="103" cy="13" r="1.6" fill="#fff"/>'
      : '<circle cx="103.5" cy="15" r="3.5" fill="' + BLK + '"/>';
    var extra =
      '<g filter="url(#pnRoughSoft)">' + line('M6 46 Q10 30 38 30 Q58 29 68 36', BLK, 4.5) + line('M64 30 L77 6', BLK, 4) + line('M30 31 L36 58', RED, 5) + '</g>' +
      line('M64 35 L82 43', RED, 6) + '<circle cx="74" cy="45" r="3.6" fill="' + YEL + '" stroke="' + BLK + '" stroke-width="2"/>' +
      '<ellipse cx="89" cy="10" rx="2" ry="2.6" fill="' + BLK + '"/>' + nose +
      line('M24 37 Q34 33 46 34', '#fff', 2.6, ' opacity=".85"');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><g class="pn-bob" style="animation-delay:' + delay + 's">' +
      part(shapes, legs, [-14, -16, 118, 78], 55, [[30, 58, 14], [52, 57, 7], [70, 48, 10], [84, 22, 6]], extra) +
      '</g></g>';
  }

  function trineo() {
    var shapes = [
      { role: 'runner', w: 6, d: 'M8 124 Q2 141 22 141 L150 141 Q169 141 171 125' },
      { role: 'runner', w: 5, d: 'M40 112 V141 M120 112 V141' },
      { role: 'sack', d: 'M30 92 Q20 60 40 49 L53 45 Q68 56 63 92 Z' },
      { role: 'suit', d: ell(80, 80, 24, 24) },
      { role: 'skin', d: ell(92, 49, 11, 11) },
      { role: 'beard', d: 'M81 51 Q82 72 94 73 Q106 69 104 51 Q98 57 92 57 Q86 57 81 51Z' },
      { role: 'hat', d: 'M86 30 Q72 19 59 29 Q70 34 82 37Z' },
      { role: 'hat', d: 'M80 39 Q78 23 92 23 Q103 23 105 37 Z' },
      { role: 'white', d: ell(57, 30, 6, 6) },
      { role: 'white', d: 'M80 35 L105 35 Q109 38.5 105 42 L80 42 Q76 38.5 80 35Z' },
      { role: 'suit', w: 8, d: 'M86 82 Q100 86 112 74' },
      { role: 'mitten', d: ell(115, 72, 6.5, 6.5) },
      { role: 'sleigh', d: 'M18 66 Q8 66 10 80 L18 110 Q20 114 26 114 L132 114 Q150 112 154 94 Q158 78 146 76 Q136 76 138 86 Q140 96 128 98 L40 98 L36 72 Q34 64 18 66 Z' }
    ];
    var face = '<ellipse cx="97" cy="47" rx="1.9" ry="2.5" fill="' + BLK + '"/>' + line('M93 43.5 L99 44.5', BLK, 1.8) +
               '<circle cx="102" cy="50" r="3.2" fill="#ec8f86" stroke="' + BLK + '" stroke-width="1.5"/>';
    var extra =
      '<g filter="url(#pnRoughSoft)">' +
        line('M38 50 Q46 41 55 46', YEL, 5) + line('M58 91 L104 89', BLK, 6) + line('M72 92 L100 66', BLK, 3.5) +
        line('M81 51 Q82 72 94 73 Q106 69 104 51', BLK, 3.5) + line('M78 34 L107 35 M78 43 L106 42', BLK, 3.5) +
        line('M14 68 Q6 74 12 88 L20 112 L140 113', BLK, 5) + line('M38 99 L128 97 Q146 92 141 80', BLK, 5) +
        line('M134 113 Q154 110 157 92 Q158 75 144 74', BLK, 5) + line('M24 106 L134 106', YEL, 4.5) +
      '</g>' + face +
      line('M22 76 Q26 92 31 103', '#fff', 3.2, ' opacity=".9"') + line('M64 72 Q68 64 76 61', '#fff', 2.8, ' opacity=".85"') +
      sparkle(12, 58, 8) + sparkle(160, 70, 6) + sparkle(70, 18, 5);
    return '<g class="pn-bob" style="animation-delay:-.3s">' +
      part(shapes, null, [-10, 10, 182, 160], 140,
           [[22, 141, 12], [58, 141, 20], [92, 143, 9], [128, 141, 16], [160, 136, 8], [14, 96, 10], [44, 94, 7]], extra) +
      '</g>';
  }

  function scene() {
    seed = 7;
    var reins = '';
    ['M114 72 Q165 98 219 81', 'M226 80 Q262 72 301 64'].forEach(function (d) { reins += line(d, BLK, 5) + line(d, YEL, 2.4); });
    return '<svg viewBox="-18 -30 418 196" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<g filter="url(#pnRoughSoft)">' + reins + '</g>' +
      reno(160, 48, .9, -.2, false) + reno(268, 30, .9, 0, true) + trineo() + '</svg>';
  }

  /* ---------------- ESTRELLAS DE LA ESTELA ---------------- */
  var STAR_COLORS = [YEL, YEL, ORA, RED, RED];
  function starSVG(color, lite) {
    var pts = [], n = 5, R = 10, r = 4.6, rot = Math.random() * Math.PI;
    for (var i = 0; i < n * 2; i++) {
      var a = rot + i * Math.PI / n, rr = (i % 2 ? r : R) * (0.8 + Math.random() * 0.4);
      pts.push((14 + Math.cos(a) * rr).toFixed(1) + ',' + (13 + Math.sin(a) * rr).toFixed(1));
    }
    var extra = '', nd = Math.random() < 0.75 ? 1 + Math.floor(Math.random() * 2) : 0;
    for (var k = 0; k < nd; k++) {
      var dx = (9 + Math.random() * 10).toFixed(1), end = (17 + 5 + Math.random() * 9).toFixed(1);
      extra += '<path d="M' + dx + ' 17 V' + end + '" stroke="' + color + '" stroke-width="1.8" stroke-linecap="round"/><circle cx="' + dx + '" cy="' + end + '" r="1.7" fill="' + color + '"/>';
    }
    for (var j = 0; j < 7; j++) {
      var a2 = Math.random() * Math.PI * 2, d2 = 11 + Math.random() * 4;
      extra += '<circle cx="' + (14 + Math.cos(a2) * d2).toFixed(1) + '" cy="' + (13 + Math.sin(a2) * d2).toFixed(1) + '" r="' + (0.4 + Math.random() * 0.8).toFixed(1) + '" fill="' + color + '"/>';
    }
    return '<svg viewBox="0 0 28 34" aria-hidden="true" focusable="false"><g' + (lite ? '' : ' filter="url(#pnRoughSoft)"') + '><polygon points="' + pts.join(' ') + '" fill="' + color + '" stroke="' + color + '" stroke-width="3.5" stroke-linejoin="round"/>' + extra + '</g></svg>';
  }
  function spawnStar(px, py, lite) {
    if (!document.body.animate) return;
    var s = document.createElement('div'), size = (12 + Math.random() * 14) * (W / 240);
    s.className = 'pn-trail';
    s.style.width = size.toFixed(1) + 'px';
    s.innerHTML = starSVG(STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)], lite);
    document.body.appendChild(s);
    var dx = (Math.random() - .5) * 30, dy = 40 + Math.random() * 50, rot = (Math.random() - .5) * 200;
    var a = s.animate([
      { transform: 'translate(' + px + 'px,' + py + 'px) rotate(0deg) scale(1)', opacity: 1 },
      { transform: 'translate(' + (px + dx) + 'px,' + (py + dy) + 'px) rotate(' + rot + 'deg) scale(.45)', opacity: 0 }
    ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.3,.6,.6,1)' });
    a.onfinish = function () { if (s.parentNode) s.parentNode.removeChild(s); };
  }

  /* ---------------- MOVIMIENTO ---------------- */
  var el, W, H, RATIO = 196 / 418;   // se ajusta a la proporción del PNG cuando carga
  var x, y, tx = 0, ty = 0, mouse = false, angle, dir, sx, tilt, offX, travelled, stopped, raf, hideTimer, flight, nextPass;

  function setSize(w) { W = w; H = W * RATIO; if (el) el.style.width = w + 'px'; }

  // Solo en el inicio: el tema pone la clase "template-home" en el <body> (en categorías: "template-category").
  function esHome() {
    var c = document.body.className || '';
    if (/\btemplate-/.test(c)) return /\btemplate-home\b/.test(c);
    return location.pathname === '/' || location.pathname === '';
  }

  function reset() {
    stopped = false;
    el.style.display = '';
    el.style.opacity = 1;
    clearTimeout(hideTimer);
    if (CONFIG.hideAfter > 0) hideTimer = setTimeout(hide, CONFIG.hideAfter * 1000);
    cancelAnimationFrame(raf);
    if (isTouch) { vueloCelular(); return; }
    mouse = false; dir = 1; sx = 1; tilt = 0; offX = 0; travelled = 0;
    x = innerWidth * 0.15; y = innerHeight * 0.25; angle = Math.PI / 7;
    raf = requestAnimationFrame(loop);
  }

  // Celular: cruza una vez en diagonal (de abajo a la izquierda hacia arriba a la derecha).
  // El recorrido lo anima el navegador directo en la placa de video (Web Animations), sin trabarse;
  // el loop solo va soltando las estrellas de la estela.
  function vueloCelular() {
    el.classList.add('pn-movil');
    // programa el próximo cruce (si la pestaña está en segundo plano, espera a que vuelva)
    clearTimeout(nextPass);
    if (CONFIG.mobileEvery > 0) nextPass = setTimeout(function otro() {
      if (document.hidden) { document.addEventListener('visibilitychange', function v() { if (!document.hidden) { document.removeEventListener('visibilitychange', v); reset(); } }); return; }
      reset();
    }, CONFIG.mobileEvery * 1000);
    var dxTot = innerWidth + W + 40;
    var x0 = -W / 2 - 20, y0 = innerHeight * CONFIG.mobileStartY;
    var x1 = x0 + dxTot, y1 = y0 - dxTot * CONFIG.mobileRise;
    var ang = Math.atan2(y1 - y0, x1 - x0);
    var dur = Math.min(7000, Math.max(3500, Math.sqrt(dxTot * dxTot + (y1 - y0) * (y1 - y0)) / CONFIG.mobileSpeed * 1000));
    function tf(px, py) { return 'translate3d(' + (px - W / 2).toFixed(1) + 'px,' + (py - H / 2).toFixed(1) + 'px,0) rotate(' + (ang * 180 / Math.PI).toFixed(1) + 'deg)'; }
    if (flight) flight.cancel();
    if (!el.animate) { hide(); return; }
    flight = el.animate([{ transform: tf(x0, y0) }, { transform: tf(x1, y1) }], { duration: dur, easing: 'linear', fill: 'forwards' });
    var hecho = false;
    function fin() { if (!hecho) { hecho = true; hide(); } }
    flight.onfinish = fin;
    setTimeout(fin, dur + 300);   // respaldo por si el navegador no avisa el final
    var start = performance.now(), last = 0, back = W * 0.46;
    raf = requestAnimationFrame(function estela(now) {
      if (stopped) return;
      var p = Math.min(1, Math.max(0, (now - start) / dur));
      if (CONFIG.trail && now - last > 110) {
        last = now;
        var cx = x0 + (x1 - x0) * p, cy = y0 + (y1 - y0) * p;
        spawnStar(cx - Math.cos(ang) * back + (Math.random() - .5) * 8, cy - Math.sin(ang) * back + H * 0.05 + (Math.random() - .5) * 10, true);
      }
      if (p < 1) raf = requestAnimationFrame(estela);
    });
  }

  function hide() {
    el.style.opacity = 0;
    setTimeout(function () { stopped = true; cancelAnimationFrame(raf); el.style.display = 'none'; }, 1300);
  }

  function onMove(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (e.movementX > 1.5) dir = 1; else if (e.movementX < -1.5) dir = -1;
    tx = e.clientX; ty = e.clientY; mouse = true;
    if (stopped && !isTouch && el) volver();
  }

  // Compu: si ya se fue y el cliente mueve el mouse, vuelve a aparecer (entra volando desde un costado
  // del cursor) y se queda otra vez CONFIG.hideAfter segundos.
  function volver() {
    stopped = false;
    x = tx - dir * W * 0.9; y = ty; offX = -dir * W * 0.42; sx = dir; tilt = 0; travelled = 0;
    el.style.display = '';
    el.style.opacity = 0;
    el.getBoundingClientRect();                      // para que el fundido de entrada se vea
    el.style.opacity = 1;
    clearTimeout(hideTimer);
    if (CONFIG.hideAfter > 0) hideTimer = setTimeout(hide, CONFIG.hideAfter * 1000);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(now) {
    if (stopped) return;
    var px = x, py = y;
    if (mouse) {
      offX += (-dir * W * 0.42 - offX) * 0.06;           // los renos van adelante del cursor, el trineo atrás
      x += (tx + offX - x) * CONFIG.follow;
      y += (ty + H * 0.12 - y) * CONFIG.follow;
    } else {
      x += Math.cos(angle) * CONFIG.wanderSpeed;
      y += Math.sin(angle) * CONFIG.wanderSpeed;
      if (x < W / 2 || x > innerWidth - W / 2) { angle = Math.PI - angle; x = Math.min(Math.max(x, W / 2), innerWidth - W / 2); }
      if (y < H / 2 || y > innerHeight - H / 2) { angle = -angle; y = Math.min(Math.max(y, H / 2), innerHeight - H / 2); }
      dir = Math.cos(angle) >= 0 ? 1 : -1;
    }
    var vx = x - px, vy = y - py;
    sx += (dir - sx) * 0.15;                               // giro suave al cambiar de lado
    var target = Math.max(-16, Math.min(16, vy * 2.2)) * dir;
    tilt += (target - tilt) * 0.1;                         // se inclina al subir/bajar
    el.style.transform = 'translate3d(' + (x - W / 2).toFixed(1) + 'px,' + (y - H / 2).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg) scaleX(' + sx.toFixed(3) + ')';

    travelled += Math.sqrt(vx * vx + vy * vy);
    if (CONFIG.trail && travelled > CONFIG.trailEvery) {
      travelled = 0;
      spawnStar(x - dir * W * 0.46 + (Math.random() - .5) * 10, y + H * 0.05 + (Math.random() - .5) * 14);
    }
    raf = requestAnimationFrame(loop);
  }

  function init() {
    if (document.getElementById('pn-santa')) return;   // por si se cargó dos veces
    if (!esHome()) return;                              // solo en el inicio
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var holder = document.createElement('div');
    holder.innerHTML = filters;
    document.body.appendChild(holder.firstChild);
    el = document.createElement('div');
    el.id = 'pn-santa';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    setSize(isTouch ? CONFIG.widthMobile : CONFIG.width);
    addEventListener('pointermove', onMove, { passive: true });
    // espera a que cargue la imagen para arrancar; si falla, usa el dibujo en aerosol del código
    var arrancado = false;
    function arrancar(html, ratio) {
      if (arrancado) return; arrancado = true;
      if (ratio) RATIO = ratio;
      if (typeof html === 'string') el.innerHTML = html; else el.appendChild(html);
      setSize(W);
      reset();
    }
    if (!CONFIG.image) { arrancar(scene()); return; }
    var img = new Image();
    img.alt = ''; img.decoding = 'async'; img.draggable = false;
    img.onload = function () { arrancar(img, img.naturalHeight / img.naturalWidth); };
    img.onerror = function () { arrancar(scene()); };
    setTimeout(function () { if (!img.complete) { img.onload = null; arrancar(scene()); } }, 8000);
    img.src = /^https?:|^\//.test(CONFIG.image) ? CONFIG.image : BASE + CONFIG.image;
  }

  // Solo para la página de prueba local (sin variables globales): se controla con un evento.
  // document.dispatchEvent(new CustomEvent('papanoel:config', { detail: { width: 320, trail: false, hideAfter: 0, reset: true } }))
  document.addEventListener('papanoel:config', function (e) {
    var d = e.detail || {};
    if (!el) return;
    if (d.width) setSize(d.width);
    if ('trail' in d) CONFIG.trail = !!d.trail;
    if ('mobileEvery' in d) CONFIG.mobileEvery = d.mobileEvery;
    if ('hideAfter' in d) {
      CONFIG.hideAfter = d.hideAfter;
      clearTimeout(hideTimer);
      if (d.hideAfter > 0) hideTimer = setTimeout(hide, d.hideAfter * 1000);
    }
    if (d.reset) reset();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
