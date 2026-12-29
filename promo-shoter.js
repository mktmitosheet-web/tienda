/* Promo Shoter: aviso "10% OFF en el kit llevando tus zapas" en la ficha de las ZAPATILLAS.
   Solo AVISA. El descuento lo hace la promo Cross Selling de Tiendanube, en el pop up que sale
   al agregar las zapas al carrito. PRENDER ESTO SOLO CON ESA PROMO ACTIVA.
   Lee precio y stock del kit de la web: si se queda sin stock, el aviso no aparece.
   Para apagarlo: borrar "promo-shoter.js" de ACTIVOS en cargador.js. */
(function () {
  var CONFIG = {
    paginas: /^\/productos\/zapatillas-/,                       // en qué fichas aparece
    kit: '/productos/kit-shoter-limpiador-y-cepillo-sr080801/', // producto que se ofrece
    descuento: 10,                                              // % (igual que en la promo)
    envioGratis: 159999                                         // mínimo para envío gratis
  };

  if (!CONFIG.paginas.test(location.pathname) || document.getElementById('promo-shoter')) return;

  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function variantes(doc) {
    var el = doc.querySelector('[data-variants]');
    try { return JSON.parse(el.getAttribute('data-variants')) || []; } catch (e) { return []; }
  }

  function mostrar(kit) {
    var boton = document.querySelector('.js-product-form .js-addtocart');
    var fila = boton && boton.closest('.form-row');
    if (!fila || document.getElementById('promo-shoter')) return;

    var final = kit.price_number * (1 - CONFIG.descuento / 100);
    var disponible = variantes(document).filter(function (x) { return x.available; })[0];
    if (!disponible) return;                                    // zapas sin stock: no se ofrece
    var zapa = disponible.price_number || 0;
    // "Envío gratis" solo si zapas + kit (ya con el descuento) llegan al mínimo. Si no llegan, no se nombra.
    var llega = zapa > 0 && zapa + final >= CONFIG.envioGratis;

    var css = document.createElement('style');
    css.textContent =
      '#promo-shoter{display:flex;align-items:center;gap:12px;margin:4px 0 16px;padding:10px 12px;border:1px solid #111;border-radius:3px;background:#fff;color:#111;font-family:Gabarito,sans-serif;line-height:1.3}' +
      '#promo-shoter img{width:76px;height:76px;object-fit:contain;flex:none}' +
      '#promo-shoter b{display:block;font-size:16px}' +
      '#promo-shoter .ps-precio{font-size:15px;margin:2px 0}' +
      '#promo-shoter .ps-precio strong{color:#d90011;font-size:17px}' +
      '#promo-shoter s{color:#666;margin-left:6px}' +
      '#promo-shoter small{display:block;font-size:13px;color:#444}' +
      '#promo-shoter .ps-envio{color:#087a3c;font-weight:600}';
    document.head.appendChild(css);

    var caja = document.createElement('div');
    caja.id = 'promo-shoter';
    caja.innerHTML =
      '<img alt="Kit Shoter: limpiador y cepillo">' +
      '<div><b>Kit Shoter con ' + CONFIG.descuento + '% OFF llevando estas zapas</b>' +
      '<div class="ps-precio"><strong>' + pesos(final) + '</strong><s>' + pesos(kit.price_number) + '</s></div>' +
      (llega ? '<small class="ps-envio">Zapas + kit: envío gratis</small>' : '') +
      '<small>Agregá las zapas al carrito y sumalo desde el aviso.</small></div>';
    caja.querySelector('img').src = kit.image_url;
    // En compu va al costado de las fotos, debajo del precio. En celular, debajo de "Agregar al carrito".
    var form = boton.closest('.js-product-form');
    if (window.matchMedia('(min-width: 768px)').matches) form.parentNode.insertBefore(caja, form);
    else fila.parentNode.insertBefore(caja, fila.nextSibling);
  }

  function iniciar() {
    fetch(CONFIG.kit).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
      var v = variantes(new DOMParser().parseFromString(html, 'text/html'))
        .filter(function (x) { return x.available && x.stock !== 0 && x.price_number; })[0];
      if (v) mostrar(v);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
