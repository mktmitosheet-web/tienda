/* Etiqueta "EnvÃ­o gratis" desde un mÃ­nimo. Para cambiar el mÃ­nimo: editar MINIMO (en pesos). */
(function () {
  var s = document.createElement('style');
  s.textContent = `  .js-free-shipping-minimum-label {
    background-color: #ff0014 !important;
    color: #fff !important;
    font-weight: 700 !important;
    text-transform: uppercase;
    letter-spacing: .3px;
    border-radius: 4px !important;
    padding: 5px 8px !important;
  }`;
  (document.head || document.documentElement).appendChild(s);
})();

(function () {
  var MINIMO = 159999; // pesos
  function aplicar() {
    var etiquetas = document.querySelectorAll('.js-free-shipping-minimum-label');
    for (var i = 0; i < etiquetas.length; i++) {
      var etiqueta = etiquetas[i];
      var producto = etiqueta.closest('.js-item-product, .js-product-container');
      if (!producto) continue;
      var precio = producto.querySelector('.js-price-display[data-product-price]');
      if (!precio) continue;
      var centavos = parseFloat(precio.getAttribute('data-product-price')) || 0;
      var mostrar = centavos >= MINIMO * 100;
      if (mostrar && (etiqueta.style.display !== '' || etiqueta.classList.contains('hidden-important'))) {
        etiqueta.classList.remove('hidden-important');
        etiqueta.style.display = '';
      } else if (!mostrar && etiqueta.style.display !== 'none') {
        etiqueta.style.display = 'none';
      }
    }
  }
  var pendiente = null;
  function programar() {
    if (pendiente) return;
    pendiente = setTimeout(function () { pendiente = null; aplicar(); }, 150);
  }
  function iniciar() {
    aplicar();
    new MutationObserver(programar).observe(document.body, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ['data-product-price', 'style']
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
