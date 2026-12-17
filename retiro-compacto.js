/* Envío y retiro más cortos en el carrito (panel lateral y página /comprar/).
   Cuando el cliente pone su código postal, Tiendanube lista cada local con su nombre largo,
   la dirección repetida, la fecha y los horarios. Esto lo achica:
   - Un solo título: "Retiro gratis en un local de Indonesia" + la fecha de retiro una sola vez.
   - Cada local en una línea con su nombre corto (lo que va entre el primer y el segundo " - ").
   - La dirección y los horarios se ven solo en el local elegido.
   - Saca el cartel "¡Elegí GoCuota!" que aparece entre los medios de envío.
   No cambia los precios ni las opciones: solo cómo se ven. */
(function () {
  if (window.__retiroCompacto) return;   // por si se carga dos veces
  window.__retiroCompacto = true;

  var TITULO_RETIRO = 'Retiro gratis en un local de Indonesia';

  var css = document.createElement('style');
  css.textContent =
    // En el carrito lateral la fila "Envío: Calculalo para verlo" se salía 20px de cada lado: la alineamos con Subtotal y Total.
    // Solo en compu (en el celular ya estaba bien).
    '@media (min-width:768px){#modal-cart .js-shipping-cost-table,#modal-cart .js-shipping-discount-row{margin-left:0;margin-right:0}}' +
    '.retiro-compacto__tit{margin:12px 0 6px}' +
    '.retiro-compacto__tit b{display:block;font-size:13px;color:#111}' +
    '.retiro-compacto__tit span{display:block;font-size:12px;color:#666;margin-top:2px}' +
    '.retiro-compacto__item{margin-bottom:2px!important}' +
    '.retiro-compacto__item .js-shipping-radio{padding-top:6px!important;padding-bottom:6px!important}' +
    '.retiro-compacto__item .shipping-option-name{margin-bottom:0!important}' +
    '.retiro-compacto__item [data-component="option.date"],' +
    '.retiro-compacto__item [data-component="option.price"],' +
    '.retiro-compacto__item ul{display:none!important}' +
    '.retiro-compacto__item input:checked ~ .radio-button-content ul{display:block!important;margin-top:2px!important;font-size:11px;color:#666}' +
    '.retiro-compacto__dir{display:none;margin-top:4px;font-size:12px;color:#444}' +
    '.retiro-compacto__item input:checked ~ .radio-button-content .retiro-compacto__dir{display:block}' +
    '.retiro-compacto__oculto{display:none!important}';
  (document.head || document.documentElement).appendChild(css);

  // "Local Indonesia - Paseo del Jockey - Elías Yofre 1050, ..." -> "Paseo del Jockey"
  function nombreCorto(texto) {
    var partes = texto.split(' - ');
    var corto = (partes.length > 1 ? partes[1] : partes[0]).replace(/\s*\(.*?\)\s*/g, ' ').trim();
    // Mayúscula en las palabras de 4 letras o más ("Paseo libertad lugones" -> "Paseo Libertad Lugones"),
    // sin tocar "de", "del", "la"...
    return mayusculas(corto);
  }

  function mayusculas(t) {
    return t.replace(/(^|\s)([a-záéíóúñ])(?=[a-záéíóúñ]{3})/g, function (m, esp, letra) { return esp + letra.toUpperCase(); });
  }

  // "... - 9 de julio 130, Centro, Cordoba capital, Córdoba" -> "9 de Julio 130, Centro"
  function direccion(texto) {
    var partes = texto.split(' - ');
    if (partes.length < 3) return '';
    var trozos = partes[2].split(',').map(function (s) { return s.trim(); });
    var dir = [];
    for (var i = 0; i < trozos.length; i++) {
      if (/c[oó]rdoba/i.test(trozos[i])) break;   // corta en la ciudad / provincia
      if (trozos[i]) dir.push(trozos[i]);
    }
    return mayusculas(dir.join(', '));
  }

  function achicar(item) {
    if (item.classList.contains('retiro-compacto__item')) return;
    var nombre = item.querySelector('.shipping-option-name');
    if (!nombre) return;
    var texto = nombre.firstChild;
    if (texto && texto.nodeType === 3 && texto.textContent.trim()) {
      var completo = texto.textContent.trim();
      nombre.setAttribute('title', completo);
      texto.textContent = nombreCorto(completo) + ' ';
      var dir = direccion(completo);
      if (dir) {
        var d = document.createElement('div');
        d.className = 'retiro-compacto__dir';
        d.textContent = '📍 ' + dir;
        nombre.insertAdjacentElement('afterend', d);
      }
    }
    item.classList.add('retiro-compacto__item');
  }

  function revisar() {
    // Cartel de GoCuota entre los envíos
    var alertas = document.querySelectorAll('.alert');
    for (var a = 0; a < alertas.length; a++) {
      if (!alertas[a].classList.contains('retiro-compacto__oculto') && /GoCuota/i.test(alertas[a].textContent) && alertas[a].parentElement.querySelector('.js-shipping-method, .js-shipping-calculator-form, [name="zipcode"]')) {
        alertas[a].classList.add('retiro-compacto__oculto');
      }
    }
    var opciones = document.querySelectorAll('.js-pickup-option');
    var listas = [];
    for (var i = 0; i < opciones.length; i++) {
      var item = opciones[i].closest('.js-shipping-list-item');
      if (!item) continue;
      achicar(item);
      if (listas.indexOf(item.parentElement) < 0) listas.push(item.parentElement);
    }
    listas.forEach(function (ul) {
      var tit = ul.previousElementSibling;
      if (!tit || tit.classList.contains('retiro-compacto__tit')) return;
      if (!/Retirar/i.test(tit.textContent)) return;
      var fecha = ul.querySelector('[data-component="option.date"]');
      var cuando = fecha ? fecha.textContent.trim().replace(/^Retir[aá]s/i, 'Listo para retirar') : '';
      tit.className = 'retiro-compacto__tit';
      tit.innerHTML = '<b>' + TITULO_RETIRO + '</b>' + (cuando ? '<span>' + cuando + '</span>' : '');
    });
  }

  var pendiente = null;
  function programar() {
    if (pendiente) return;
    pendiente = setTimeout(function () { pendiente = null; revisar(); }, 150);
  }

  function iniciar() {
    revisar();
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
