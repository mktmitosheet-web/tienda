/* Aviso de la promo "Llevá 4 y pagá 3" en el carrito (panel lateral y página /comprar/).
   Si hay remeras de la promo en el carrito, arriba de los productos muestra:
   - 1 o 2 remeras: "Remeras 4x3: sumá 2 más y la 4ª te sale gratis"
   - 3 remeras:     "¡Sumá 1 remera más y te la llevás gratis!"
   - 4, 8...:       "¡Promo 4x3 aplicada! Te llevás 1 remera gratis + 4 tote bags de regalo"
   Qué remeras entran lo dice Tiendanube: se lee el cartel "¡Llevá 4 y pagá 3!" de la página
   de cada remera (se guarda 12 horas en el navegador para no volver a consultarlo).
   La promo en sí la aplica Tiendanube; esto solo la avisa. */
(function () {
  if (window.__remeras4x3) return;   // por si se carga dos veces
  window.__remeras4x3 = true;

  var CATEGORIA = '/hombre1/remeras-ynyro/4x3-uyriu/';   // link "Ver remeras"
  var PALABRA = /remera/i;                               // solo se consultan productos con esta palabra en el nombre
  var CLAVE = 'promo4x3';
  var DURACION = 12 * 60 * 60 * 1000;                    // 12 horas
  var TOTES_POR_PROMO = 4;                               // tote bags de regalo por cada 4 remeras (Navidad 2026; 0 = no mostrar)

  var css = document.createElement('style');
  css.textContent =
    '.remeras-4x3{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px;padding:9px 12px;background:#f6f6f6;border-radius:6px;font-size:13px;line-height:1.35;color:#111;text-align:left}' +
    '.remeras-4x3 b{font-weight:700}' +
    '.remeras-4x3 a{flex-shrink:0;font-size:12px;color:#111;text-decoration:underline;white-space:nowrap}' +
    '.remeras-4x3--ok{background:#eaf6ee;color:#1a7f37}';
  (document.head || document.documentElement).appendChild(css);

  var memoria = {};
  try { memoria = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch (e) {}
  var consultando = {};

  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch (e) {} }

  // Devuelve true/false si ya se sabe; null si hay que consultar (y lo consulta).
  function entra(pid, url) {
    var m = memoria[pid];
    if (m && Date.now() - m.t < DURACION) return m.si;
    if (!consultando[pid] && url) {
      consultando[pid] = true;
      fetch(url, { credentials: 'same-origin' })
        .then(function (r) { return r.text(); })
        .then(function (html) {
          memoria[pid] = { si: /Llev[aá]\s*4\s*y\s*pag[aá]\s*3/i.test(html), t: Date.now() };
          guardar();
          revisar();
        })
        .catch(function () {})
        .then(function () { consultando[pid] = false; });
    }
    return null;
  }

  function contar(lista) {
    var total = 0;
    var items = lista.querySelectorAll('.js-cart-item');
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!PALABRA.test(it.textContent)) continue;
      var pid = (it.getAttribute('data-store') || '').replace('cart-item-', '');
      var link = it.querySelector('a[href*="/productos/"]');
      if (entra(pid, link && link.href) !== true) continue;
      var input = it.querySelector('.js-cart-quantity-input');
      total += parseInt(input && input.value, 10) || 1;
    }
    return total;
  }

  function mensaje(n) {
    var resto = n % 4;
    if (resto === 0) {
      var gratis = n / 4;
      // Promo Navidad: cada 4 remeras van 4 tote bags de regalo (TOTES_POR_PROMO; poner 0 para sacarlo).
      var totes = gratis * TOTES_POR_PROMO;
      return { ok: true, html: '🎁 <b>¡Promo 4x3 aplicada!</b> Te llevás ' + gratis + (gratis === 1 ? ' remera gratis' : ' remeras gratis') +
        (totes ? ' <b>+ ' + totes + ' tote bags Captain Fin de regalo</b>' : '') };
    }
    var faltan = 4 - resto;
    if (faltan === 1) return { ok: false, html: '🎁 <b>¡Sumá 1 remera más y te la llevás gratis!</b>' };
    return { ok: false, html: '🎁 Remeras 4x3: <b>sumá ' + faltan + ' más</b> y la 4ª te sale gratis' };
  }

  function revisar() {
    var listas = document.querySelectorAll('.js-ajax-cart-list');
    for (var i = 0; i < listas.length; i++) {
      var lista = listas[i];
      var n = contar(lista);
      var aviso = lista.previousElementSibling && lista.previousElementSibling.classList.contains('remeras-4x3') ? lista.previousElementSibling : null;
      if (!n) { if (aviso) aviso.style.display = 'none'; continue; }
      if (!aviso) {
        aviso = document.createElement('div');
        aviso.className = 'remeras-4x3';
        lista.insertAdjacentElement('beforebegin', aviso);
      }
      aviso.style.display = '';
      var m = mensaje(n);
      var html = '<span>' + m.html + '</span>' + (m.ok ? '' : '<a href="' + CATEGORIA + '">Ver remeras</a>');
      if (aviso.__html !== html) {
        aviso.__html = html;
        aviso.innerHTML = html;
        aviso.classList.toggle('remeras-4x3--ok', m.ok);
      }
    }
  }

  var pendiente = null;
  function programar(mutaciones) {
    // Ignora los cambios que hace el propio aviso.
    var ajenas = mutaciones.some(function (m) {
      var el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      return !(el && el.closest && el.closest('.remeras-4x3'));
    });
    if (!ajenas || pendiente) return;
    pendiente = setTimeout(function () { pendiente = null; revisar(); }, 250);
  }

  function iniciar() {
    revisar();
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true, characterData: true });
    document.addEventListener('change', function (e) {
      if (e.target.classList && e.target.classList.contains('js-cart-quantity-input')) setTimeout(revisar, 1200);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
