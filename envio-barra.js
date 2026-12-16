/* Barra de envío gratis en el carrito (panel lateral y página /comprar/).
   Arriba de los productos muestra "Te faltan $X para el envío gratis" con una barrita que se llena.
   Al llegar al mínimo cambia a verde: "¡Ya tenés envío gratis!".
   Debajo, una línea chica con el mínimo de Córdoba Capital (que es más bajo).
   Para cambiar los mínimos: editar MINIMO y MINIMO_CORDOBA (en pesos).
   MINIMO tiene que ser el mismo que en envio-gratis.js. */
(function () {
  if (window.__envioBarra) return;   // por si se carga dos veces
  window.__envioBarra = true;

  var MINIMO = 159999;          // envío gratis a todo el país
  var MINIMO_CORDOBA = 125000;  // envío gratis en Córdoba Capital (0 = no mostrar la línea)

  var css = document.createElement('style');
  css.textContent =
    '.envio-barra{margin:0 0 14px;padding:0 0 12px;border-bottom:1px solid #e5e5e5;font-size:13px;line-height:1.35;color:#111;text-align:left}' +
    '.envio-barra b{font-weight:700}' +
    '.envio-barra__pista{margin-top:8px;height:6px;border-radius:3px;background:#eee;overflow:hidden}' +
    '.envio-barra__lleno{height:100%;background:#111;border-radius:3px;transition:width .4s}' +
    '.envio-barra__cba{margin-top:6px;font-size:11px;color:#666}' +
    '.envio-barra--ok{color:#1a7f37}' +
    '.envio-barra--ok .envio-barra__lleno{background:#1a7f37}';
  (document.head || document.documentElement).appendChild(css);

  function pesos(n) {
    return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function aPesos(texto) {
    return parseInt(texto.replace(/[^\d,]/g, '').split(',')[0], 10) || 0;
  }

  // Subtotal del carrito (sin envío) menos los descuentos de promociones (ej. 4x3), en pesos.
  // null si no se encuentra.
  function subtotal() {
    var total = null;
    var el = document.querySelector('.js-cart-subtotal');
    if (el && /\d/.test(el.textContent)) {
      total = aPesos(el.textContent);
    } else {
      var raw = document.querySelector('.js-subtotal-price[data-priceraw]');
      if (raw) total = (parseInt(raw.getAttribute('data-priceraw'), 10) || 0) / 100;
    }
    if (total === null) return null;
    // Descuentos que muestra Tiendanube: "4x3 en HOMBRE > REMERAS > 4X3 : -$25.000,00"
    var promos = document.querySelector('.js-total-promotions');
    if (promos) {
      var montos = promos.textContent.match(/-\s*\$\s*[\d.]+(,\d+)?/g) || [];
      montos.forEach(function (m) { total -= aPesos(m); });
    }
    return Math.max(0, total);
  }

  function armar(total) {
    var falta = MINIMO - total;
    var pct = Math.max(4, Math.min(100, Math.round(total / MINIMO * 100)));
    var html;
    if (falta > 0) {
      html = '🚚 Te faltan <b>' + pesos(falta) + '</b> para el <b>envío gratis</b>';
    } else {
      html = '🎉 ¡Ya tenés <b>envío gratis</b>!';
    }
    html += '<div class="envio-barra__pista"><div class="envio-barra__lleno" style="width:' + pct + '%"></div></div>';
    if (falta > 0 && MINIMO_CORDOBA) {
      html += '<div class="envio-barra__cba">' + (total >= MINIMO_CORDOBA
        ? 'En Córdoba Capital ya tenés envío gratis.'
        : 'En Córdoba Capital, envío gratis desde ' + pesos(MINIMO_CORDOBA) + '.') + '</div>';
    }
    return { html: html, ok: falta <= 0 };
  }

  function revisar() {
    var total = subtotal();
    var listas = document.querySelectorAll('.js-ajax-cart-list');
    for (var i = 0; i < listas.length; i++) {
      var lista = listas[i];
      // La barra va arriba de todo: antes del aviso de remeras 4x3 (si está) y de la lista.
      var arriba = lista;
      var barra = null;
      var ant = lista.previousElementSibling;
      while (ant && (ant.classList.contains('remeras-4x3') || ant.classList.contains('envio-barra'))) {
        if (ant.classList.contains('envio-barra')) barra = ant; else arriba = ant;
        ant = ant.previousElementSibling;
      }
      if (!barra) {
        barra = document.createElement('div');
        barra.className = 'envio-barra';
        arriba.insertAdjacentElement('beforebegin', barra);
      }
      var hayProductos = !!lista.querySelector('.js-cart-item');
      barra.style.display = (hayProductos && total !== null) ? '' : 'none';
      if (!hayProductos || total === null) continue;
      var r = armar(total);
      if (barra.__html !== r.html) {
        barra.__html = r.html;
        barra.innerHTML = r.html;
        barra.classList.toggle('envio-barra--ok', r.ok);
      }
    }
  }

  var pendiente = null;
  function programar(mutaciones) {
    // Ignora los cambios que hace la propia barra.
    var ajenas = mutaciones.some(function (m) {
      var n = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      return !(n && n.closest && n.closest('.envio-barra'));
    });
    if (!ajenas || pendiente) return;
    pendiente = setTimeout(function () { pendiente = null; revisar(); }, 250);
  }

  function iniciar() {
    revisar();
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
