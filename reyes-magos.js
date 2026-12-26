/* Reyes 2027: los Reyes Magos en camello (camellos con gorra Zimith) siguen el cursor y dejan una estela
   de estrellas. SOLO en el inicio (home) de la tienda. Reemplaza a papanoel.js.
   *** SACAR DESPUÉS DEL 6 DE ENERO DE 2027: borrar "reyes-magos.js" de ACTIVOS en cargador.js ***
   En compu sigue el mouse y se desvanece a los 35 s (si después se mueve el mouse, vuelve); en celular cruza
   la pantalla en diagonal, subiendo, y vuelve a cruzar cada 20 s. No tapa clics.
   El dibujo es reyes-magos.png; si la imagen no carga, usa el dibujo de los Reyes de este archivo.
   Ajustes: editar CONFIG (ancho, velocidad, segundos hasta desaparecer). */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ---------------- CONFIG ---------------- */
  var CONFIG = {
    width: 320,          // ancho en compu (px)
    widthMobile: 200,    // ancho en celular (px)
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
    image: 'reyes-magos.png', // dibujo (PNG transparente, en la misma carpeta que este archivo); si no carga, usa el dibujo de abajo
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
    '#pn-reyes{position:fixed;left:0;top:0;pointer-events:none;z-index:' + CONFIG.zIndex + ';will-change:transform;transition:opacity 1.2s;opacity:0}' +
    '#pn-reyes svg{width:100%;height:auto;display:block;overflow:visible}' +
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
    '#pn-reyes img{width:100%;height:auto;display:block;animation:pn-bob .9s ease-in-out infinite alternate;-webkit-user-drag:none;user-select:none}' +
    '#pn-reyes.pn-movil svg,#pn-reyes.pn-movil img{animation:pn-bob .9s ease-in-out infinite alternate;will-change:transform}' +
    '#pn-reyes.pn-movil .pn-bob,#pn-reyes.pn-movil .pn-leg-a,#pn-reyes.pn-movil .pn-leg-b,#pn-reyes.pn-movil .pn-nose{animation:none}';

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

  // símbolo de Zimith para las gorras
  var LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAATNSURBVGhD3ZpRyC1TGIYlSdJJkiSdJEmSJEmSTpILSZIkuZAkSZIkSdLJhSRJklxIkgtJkqRzIReS5EKuJBcuJEmSJEm299nn//Tt73/XzJo9czrH/9bT/8+7vlkze8+atb611j5utVo5LjHe0uwXl4lLk7cY1hRXiOOLdyS4WtwgbhK3ihOEi5uMNcV14vLi9XKi8cbgWheJ05I3C2uKA4Jv0JUNcYa4R1yZvKOCNQVN4uzi9XCzeF48JrY5fzGsOYOTxB07nL7jHQ32OfNY4izxtkDfCxdjseYxwhci63fh4izWTNwvFuupJvCxcHKxFmsmqi4WLm4KfFnoduHKXxctuXiLNRNOrwoXC2+K7wT6VTwkouwPkfWeyOfCM2JINb6JNRMt/SVc/JeiKsqqaG753IfFmHL8INZMjIlcL8e/Jqpadf0sooxBvUfdaZ41E7+JMT0pIv5ujKIoo2lm/SnwSd96daaI+gaxZsI1LSfiiD95fbSpU0Srrid2/vaqu/OyZiIGxx59Kw4e/ndD5wnqemp91CcyFzL/qmtFvUeLNRPPiqrapMYUCfGD66NxvSKIv3B9tKnbRL6/JtZM3Ceq8C84/G+XbhGcw2xhTIxhcW3ep6pHRZQPEv+cK9xU43pRFe/MqaKnc+FJEc+APKS3RL42VD0taowlHzDNqBn5+aKKDiLHjIlBlzj3zoTeF7nOIOsF4WIs1kyQJ1bVDwYfipbeEcS4poU+E7W+gIlrPo6OaBRrFqpYD3FxkQNWkaVHTBVpVq6jwqLSByLLxe3Cmg2YRLLw4soC15PxHkZ5VXQswT7xiGDu1VKOb2LNwo+Cd4CElt7QxWTqPApFWdUhwVN5UfyC0aF8rSbWLIyJZPY5cZfgg/8kqnrr6lG+tybWLCyhI1HXINYsLKGoq7e5VeVEuwtrFpZQDBFfrY/G9am4UdR76caaBXoqunIS4r/FNorx59310aaok7kZc7nFFlqt2QndP/nfy4IpCfOrlq4SnEPvV0UmX+tusegAPRWXxcfCDWNU1djCKk/xExHiybq4Daw5E7aHqljPoIwl8KpzRD6fpv+4aCXYW3+w+g1yITIBMuveHZgqmiA+6VgVAz955Bvro3Hx9Or1dlENpil1I87dTIhJJ0kumxD0YiStLouPpTaWrOeqa0W4GuRuNcnlCc5VrInAXMVsYZBq8H7UqQLMVf6WtxEt406R76nFevvKFTiW0DZ1jc0mKrxG67VOV+h4QPCezFHU1aveJ2Sx5gTcym9LcU4VPabrcFhzzNcK3KuyC2tOpIr1w2sE3TgfnHQJRTxrj/SiuQ6oYjCPMjbe8xpnPs9izYlUbfsbkbobg9zcDjFsuDr+w5oGhgC+ZfdjkyqyixrTwzeiV3UzZBfWNDB2OEUzy4qV3B64QfbU3NMa0mjHYk0DU/+p+lpw09xE3f5hDWWORpe6rWm4V8wV6Rp1cVPbiinSor0i49hcRfNxS3Qt0Xmw51bvZxRrGvh9VM86/ZDI3qmrtSIcYpbdvV3UwpqdMCtmKsM0omdr6XPBefycKesf8ZIY7emmYM2Z0NR4n8gcPhKhH0TEsAjL4M1cL5+7GNbcC1hzL2DNvYA19wLW/B/ALJmpTv5JU3BotVqt/gXaHN4t3Q2gzAAAAABJRU5ErkJggg==';
  var CAMEL = '#d99a4e', CAMEL2 = '#f0c888', PURP = '#6b3fa0';
  function sh(c, d, w) { COL[c] = c; return w ? { role: c, d: d, w: w } : { role: c, d: d }; }
  function at(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>'; }

  // camello mirando a la derecha; el rey va entre las dos jorobas (x=55)
  function camello(manta, paso, gorra, largo) {
    var L = largo || 0, a = paso ? 1 : -1;   // L = cuánto se estira el lomo
    var X = function (n) { return n + L; };
    var pata = function (x, d) { return 'M' + x + ' 90 L' + (x + 5 * d) + ' 110 L' + (x + 1 * d) + ' 129 L' + (x + 1 * d + 5) + ' 130'; };
    var shapes = [
      sh('#b97a36', pata(36, -a), 6.5), sh('#b97a36', pata(X(76), -a), 6.5),
      sh(CAMEL, pata(26, a), 7.5), sh(CAMEL, pata(X(85), a), 7.5),
      sh(CAMEL, 'M16 70 Q5 76 7 92', 4),
      sh(CAMEL, 'M' + X(80) + ' 70 Q' + X(100) + ' 86 ' + X(108) + ' 62 Q' + X(112) + ' 48 ' + X(110) + ' 34 L' + X(124) + ' 36 Q' + X(128) + ' 62 ' + X(117) + ' 82 Q' + X(104) + ' 102 ' + X(82) + ' 94 Z'),
      sh(CAMEL, 'M14 82 Q12 64 22 58 Q29 42 39 56 Q48 64 ' + X(66) + ' 60 Q' + X(77) + ' 42 ' + X(87) + ' 58 Q' + X(97) + ' 66 ' + X(96) + ' 82 Q' + X(92) + ' 97 ' + X(56) + ' 98 Q18 98 14 82 Z'),
      sh(CAMEL, 'M' + X(111) + ' 23 l-6 -8 l10 3z'),
      sh(CAMEL, 'M' + X(107) + ' 34 Q' + X(106) + ' 20 ' + X(121) + ' 19 Q' + X(133) + ' 20 ' + X(143) + ' 27 Q' + X(149) + ' 33 ' + X(144) + ' 39 Q' + X(134) + ' 45 ' + X(117) + ' 42 Z'),
      sh(CAMEL2, ell(56 + L / 2, 92, 24 + L / 2, 3.4)),
      sh(manta, 'M37 66 L' + X(74) + ' 66 L' + X(77) + ' 89 L34 89 Z')
    ];
    if (gorra) shapes.push(sh(gorra, 'M' + X(107) + ' 25 Q' + X(106) + ' 7 ' + X(121) + ' 7 Q' + X(134) + ' 8 ' + X(134) + ' 23 Z'), sh(gorra, 'M' + X(130) + ' 22 L' + X(149) + ' 20', 4.5));
    var extra = '<g filter="url(#pnRoughSoft)">' +
        line('M36 85 L' + X(75) + ' 85', YEL, 5) + line('M' + X(109) + ' 41 Q' + X(118) + ' 47 ' + X(126) + ' 42 L' + X(126) + ' 22', RED, 4.5) +
        line('M' + X(134) + ' 38 Q' + X(140) + ' 39 ' + X(144) + ' 35', BLK, 3) + '</g>' +
      '<path d="M' + X(121) + ' 28 Q' + X(125) + ' 24.5 ' + X(129) + ' 28" stroke="' + BLK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="' + X(125.4) + '" cy="28.6" r="1.9" fill="' + BLK + '"/>' +
      '<circle cx="' + X(143) + '" cy="30.5" r="1.2" fill="' + BLK + '"/>' +
      '<circle cx="' + X(116) + '" cy="51" r="3.6" fill="' + YEL + '" stroke="' + BLK + '" stroke-width="2"/>' +
      line('M23 64 Q26 55 31 53', '#fff', 2.6, ' opacity=".8"');
    for (var i = 38; i < X(75); i += 7) extra += '<circle cx="' + i + '" cy="92" r="1.9" fill="' + YEL + '" stroke="' + BLK + '" stroke-width="1"/>';
    if (gorra) extra += '<image href="' + LOGO + '" x="' + X(113) + '" y="8.5" width="14" height="14"/>';
    return part(shapes, null, [-6, -4, X(152), 140], 60 + L / 2, [[28, 96, 9], [X(62), 97, 12], [X(112), 80, 9]], extra);
  }

  var REYES = {
    melchor: { ropa: RED, capa: YEL, piel: SKIN, barba: WHT, trazo: '#fff' },
    gaspar: { ropa: TEAL, capa: PURP, piel: '#eeb98f', barba: '#b4551d' },
    baltasar: { ropa: YEL, capa: RED, piel: '#7d4c2b', barba: '#1d1512' }
  };
  function rey(k) {
    var r = REYES[k], turb = k === 'baltasar';
    var s = [
      sh(r.capa, 'M52 42 Q34 40 13 50 Q21 54 17 62 Q34 60 44 74 L58 62 Z'),
      sh(r.ropa, 'M41 76 Q41 46 56 43 Q71 45 73 76 Q57 83 41 76 Z'),
      sh(r.piel, ell(59, 29, 11.5, 11.5)),
      sh(r.barba, k === 'baltasar' ? 'M48 31 Q49 46 60 46 Q71 45 70.5 32 Q65 38 60 37 Q53 37 48 31Z' : 'M47.5 28 Q46 50 60 55 Q73 50 70.5 32 Q65 38 60 37 Q53 37 47.5 28Z'),
      sh(r.ropa, 'M57 58 Q70 64 80 55', 8)
    ];
    if (turb) s.push(sh(WHT, 'M46 23 Q44 7 60 6 Q75 7 73 22 Q60 27 46 23 Z'), sh(YEL, 'M47 24 L45.5 15 L52 19 L59 11 L66 19 L73.5 14 L72 24 Q60 28 47 24 Z'));
    else s.push(sh(k === 'gaspar' ? TEAL : RED, 'M48 20 Q50 5 60 4 Q70 5 71 20 Z'), sh(YEL, 'M47 24 L44.5 7 L53 14 L59.5 3 L66 14 L75 7 L72 24 Q60 28 47 24 Z'));
    // regalo en la mano: cofre (oro), incensario, frasco (mirra)
    if (k === 'melchor') s.push(sh('#a0683c', 'M77 44 L95 44 L95 57 L77 57 Z'), sh(YEL, 'M77 45 Q77 37 86 37 Q95 37 95 45 Z'));
    if (k === 'gaspar') s.push(sh(YEL, 'M78 46 L94 46 Q94 58 86 58 Q78 58 78 46 Z'), sh(YEL, 'M80 44 Q86 34 92 44 Z'));
    if (k === 'baltasar') s.push(sh(TEAL, 'M82 40 L90 40 L89 45 Q96 50 93 58 L79 58 Q76 50 83 45 Z'));
    s.push(sh(r.piel, ell(80, 55, 4, 4)));
    var luz = turb ? '#f3dcc8' : BLK;
    var e = '<ellipse cx="65" cy="29" rx="2.6" ry="2.9" fill="#fff"/><ellipse cx="65.8" cy="29.2" rx="1.5" ry="2.2" fill="' + BLK + '"/>' +
      '<g filter="url(#pnRoughSoft)">' + line('M43 74 Q57 80 72 74', BLK, 3) + line('M56 45 Q55 62 58 75', turb ? RED : YEL, 4.5) + line('M52 44 Q38 45 22 52', BLK, 2.6) + '</g>' +
      '<circle cx="59.5" cy="21" r="2.3" fill="' + (k === 'melchor' ? TEAL : RED) + '" stroke="' + BLK + '" stroke-width="1.2"/>' +
      '<circle cx="71.5" cy="33" r="2.6" fill="' + (turb ? '#8a5532' : '#ec8f86') + '" stroke="' + BLK + '" stroke-width="1.3"/>' +
      line('M46 62 Q46 54 50 50', '#fff', 2.8, ' opacity=".85"');
    if (k === 'melchor') e += line('M77 48 L95 48', BLK, 2.4) + '<circle cx="86" cy="50" r="1.7" fill="' + YEL + '"/>';
    if (k === 'gaspar') e += line('M86 33 Q82 28 87 24 Q91 20 87 15', '#fff', 3) ;
    return part(s, null, [10, 0, 98, 76], 14, [], e);
  }

  // estrella de Belén en aerosol, con cola
  function belen(x, y, R) {
    var p = [], i;
    for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5 + .12, r = i % 2 ? R * .44 : R; p.push((x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1)); }
    var cola = [sh(ORA, 'M' + (x - R * .4) + ' ' + (y - R * .3) + ' Q' + (x - R * 2) + ' ' + (y - R * .9) + ' ' + (x - R * 3.6) + ' ' + (y - R * .5), 4.5),
                sh(RED, 'M' + (x - R * .4) + ' ' + (y + R * .1) + ' Q' + (x - R * 1.8) + ' ' + (y - R * .2) + ' ' + (x - R * 3) + ' ' + (y + R * .3), 4)];
    return part(cola.concat([sh(YEL, 'M' + p.join(' L') + ' Z')]), null, [x - R * 1.6, y - R * 1.5, x + R * 1.6, y + R * 1.5], 22, [[x - R * .5, y + R * .7, 9], [x + R * .5, y + R * .7, 6]],
      line('M' + (x - R * .3) + ' ' + (y - R * .1) + ' L' + (x - R * .05) + ' ' + (y - R * .55), '#fff', 3, ' opacity=".9"'));
  }
  function soga(d) { return '<g filter="url(#pnRoughSoft)">' + line(d, BLK, 5.5) + line(d, YEL, 2.6) + '</g>'; }

  // Dibujo de respaldo: la misma caravana de reyes-magos.png, por si la imagen no carga
  function scene() {
    seed = 7;
    var o = soga('M124 74 Q145 84 164 76') + soga('M272 70 Q293 80 312 72');
    [['baltasar', TEAL, RED], ['gaspar', RED, TEAL], ['melchor', TEAL, '#1f9d55']].forEach(function (k, i) {
      o += at(i * 148, i * -4, '<g class="pn-bob" style="animation-delay:' + (-i * .25) + 's">' + camello(k[1], i % 2, k[2]) + rey(k[0]) + '</g>');
    });
    return '<svg viewBox="-22 -56 546 206" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + o + belen(494, -24, 16) + '</svg>';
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
    var s = document.createElement('div'), size = (12 + Math.random() * 14) * (W / CONFIG.width);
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
  var el, W, H, RATIO = 206 / 546;   // se ajusta a la proporción del PNG cuando carga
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
      offX += (-dir * W * 0.42 - offX) * 0.06;           // la estrella va adelante, los camellos atrás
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
    if (document.getElementById('pn-reyes')) return;   // por si se cargó dos veces
    if (!esHome()) return;                              // solo en el inicio
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var holder = document.createElement('div');
    holder.innerHTML = filters;
    document.body.appendChild(holder.firstChild);
    el = document.createElement('div');
    el.id = 'pn-reyes';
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
  // document.dispatchEvent(new CustomEvent('reyes:config', { detail: { width: 320, trail: false, hideAfter: 0, reset: true } }))
  document.addEventListener('reyes:config', function (e) {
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
