/* Cuotas GoCuotas junto al total del carrito (panel lateral y página /comprar/).
   Debajo del "Total" muestra: [GO] o 8 cuotas sin interés de $X con débito.
   La cantidad de cuotas es la misma que en gocuotas.js (CUOTAS); si cambia allá, cambiarla acá. */
(function () {
  if (window.__cuotasCarrito) return;   // por si se carga dos veces
  window.__cuotasCarrito = true;

  var CUOTAS = 8;
  var LOGO = 'https://mktmitosheet-web.github.io/tienda/img/gocuotas-logo.svg';

  var css = document.createElement('style');
  css.textContent =
    '.cuotas-carrito{display:block;margin-top:4px;font-size:12px;line-height:1.4;color:#111;text-align:center}' +
    // La línea "O $X con Transferencia Bancaria" también va centrada, igual que las cuotas.
    '.js-cart-total-container .payment-discount-price-cart-container{text-align:center!important}' +
    // Sin negrita en "O ... con Transferencia Bancaria": solo el monto queda en negrita, como en las cuotas.
    '.js-cart-total-container .payment-discount-price-cart-container,.js-cart-total-container .payment-discount-price-cart-container *{font-weight:400!important}' +
    '.js-cart-total-container .payment-discount-price-cart-container .js-payment-discount-price-cart{font-weight:700!important}' +
    // "Total:" y el monto juntos y centrados, alineados con las líneas de pago de abajo.
    '.js-cart-total-container>.row{justify-content:center}' +
    '.js-cart-total-container>.row>span.col{flex:0 0 auto;width:auto;max-width:none;text-align:center!important;padding-left:4px!important;padding-right:4px!important}' +
    '.cuotas-carrito img{display:inline-block;height:16px;width:auto;margin-right:5px;vertical-align:-4px}' +
    '.cuotas-carrito strong{font-weight:700}' +
    '.cuotas-carrito__sin{color:#EE2A7B;font-weight:700}';
  (document.head || document.documentElement).appendChild(css);

  function pesos(n) {
    return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Total del carrito en pesos (con envío, si ya se eligió).
  function leer(el) {
    var raw = parseFloat(el.getAttribute('data-priceraw'));
    if (raw) return raw / 100;
    var t = el.textContent.replace(/[^\d,]/g, '').replace(',', '.');
    return parseFloat(t) || 0;
  }

  function revisar() {
    var totales = document.querySelectorAll('.js-cart-total');
    for (var i = 0; i < totales.length; i++) {
      var el = totales[i];
      var fila = el.closest('.row') || el.parentElement;
      var linea = fila.nextElementSibling && fila.nextElementSibling.classList.contains('cuotas-carrito') ? fila.nextElementSibling : null;
      var total = leer(el);
      if (!total) { if (linea) linea.style.display = 'none'; continue; }
      if (!linea) {
        linea = document.createElement('div');
        linea.className = 'cuotas-carrito';
        fila.insertAdjacentElement('afterend', linea);
      }
      linea.style.display = '';
      var html = '<img src="' + LOGO + '" alt="GOcuotas"><span>o <strong>' + CUOTAS + '</strong> cuotas <span class="cuotas-carrito__sin">sin interés</span> de <strong>' +
        pesos(total / CUOTAS) + '</strong> con débito</span>';
      if (linea.__html !== html) { linea.__html = html; linea.innerHTML = html; }
    }
  }

  var pendiente = null;
  function programar(mutaciones) {
    var ajenas = mutaciones.some(function (m) {
      var n = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      return !(n && n.closest && n.closest('.cuotas-carrito'));
    });
    if (!ajenas || pendiente) return;
    pendiente = setTimeout(function () { pendiente = null; revisar(); }, 250);
  }

  function iniciar() {
    revisar();
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-priceraw'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
