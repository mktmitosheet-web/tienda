/* Promo Shoter: 10% OFF en el kit llevando zapatillas.
   1) Cartel con botón en la ficha de las ZAPATILLAS: agrega el kit + las zapas y aplica el cupón solo.
   2) Control del carrito en todas las páginas: si ya no están las zapas o el kit, quita el cupón
      (solo el que puso este botón; no toca otros cupones).
   NECESITA el cupón creado en Tiendanube (Descuentos > Cupones): 10%, solo el kit SR080801,
   carrito mayor de $45.000, combinable con otras promociones. El código va en CONFIG.cupon.
   Lee precio y stock del kit de la web: si el kit o las zapas no tienen stock, el cartel no aparece.
   Para apagarlo: borrar "promo-shoter.js" en cargador.js y desactivar el cupón. */
(function () {
  if (window.__promoShoter) return;
  window.__promoShoter = true;

  var CONFIG = {
    zapas: /\/productos\/zapatillas-/,                          // qué se considera zapatilla
    kit: '/productos/kit-shoter-limpiador-y-cepillo-sr080801/', // producto que se ofrece
    cupon: 'KITZAPAS-7Q4',                                      // código del cupón de Tiendanube
    descuento: 10,                                              // % (igual que en el cupón)
    envioGratis: 159999                                         // mínimo para envío gratis
  };
  var MARCA = 'promoShoter'; // en localStorage: el cupón lo puso este botón

  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function variantes(doc) {
    var el = doc.querySelector('[data-variants]');
    try { return JSON.parse(el.getAttribute('data-variants')) || []; } catch (e) { return []; }
  }
  function marcado() { try { return localStorage.getItem(MARCA) === '1'; } catch (e) { return false; } }
  function marcar(si) { try { si ? localStorage.setItem(MARCA, '1') : localStorage.removeItem(MARCA); } catch (e) {} }

  /* ---------- Carrito ---------- */
  function enCarrito(prueba) {
    return [].some.call(document.querySelectorAll('.js-cart-item a[href*="/productos/"]'), function (a) { return prueba(a.pathname); });
  }
  function hayZapas() { return enCarrito(function (p) { return CONFIG.zapas.test(p); }); }
  function hayKit() { return enCarrito(function (p) { return p === CONFIG.kit; }); }

  function enviar(url, datos) {
    return fetch(url, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'X-Requested-With': 'XMLHttpRequest' }, body: new URLSearchParams(datos || {})
    }).then(function (r) { return r.json(); });
  }
  function actualizarTotales(r) { try { window.LS.refreshTotals(r); } catch (e) {} }

  function aplicarCupon() {
    return enviar('/cart_coupon/', { coupon_code: CONFIG.cupon, coupon_origin: 'storefront', auto_apply: 'false' })
      .then(function (r) {
        if (!r || !r.success) return false;
        marcar(true); actualizarTotales(r); return true;
      }).catch(function () { return false; });
  }
  var quitando = false;
  function controlar() {
    if (quitando || !marcado() || (hayZapas() && hayKit())) return;
    quitando = true;
    enviar('/cart_coupon_remove/').then(function (r) {
      if (r && r.success) { marcar(false); actualizarTotales(r); }
    }).catch(function () {}).then(function () { setTimeout(function () { quitando = false; }, 3000); });
  }

  function esperar(prueba, ms) {
    return new Promise(function (ok) {
      var fin = Date.now() + ms;
      (function mirar() {
        if (prueba()) return ok(true);
        if (Date.now() > fin) return ok(false);
        setTimeout(mirar, 250);
      })();
    });
  }

  function agregarKit(v) {
    if (hayKit()) return Promise.resolve(true);
    var d = { add_to_cart: v.product_id, quantity: 1, add_to_cart_enhanced: 1 };
    [0, 1, 2].forEach(function (i) { if (v['option' + i] != null) d['variation[' + i + ']'] = v['option' + i]; });
    return enviar('/comprar/', d).then(function (r) { return !!(r && r.success); }).catch(function () { return false; });
  }

  /* ---------- Cartel en la ficha ---------- */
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
      '#promo-shoter{margin:4px 0 16px;padding:10px 12px 12px;border:1px solid #111;border-radius:3px;background:#fff;color:#111;font-family:Gabarito,sans-serif;line-height:1.3}' +
      '#promo-shoter .ps-info{display:flex;align-items:center;gap:12px}' +
      '#promo-shoter img{width:76px;height:76px;object-fit:contain;flex:none}' +
      '#promo-shoter b{display:block;font-size:16px}' +
      '#promo-shoter .ps-precio{font-size:15px;margin:2px 0}' +
      '#promo-shoter .ps-precio strong{color:#d90011;font-size:17px}' +
      '#promo-shoter s{color:#666;margin-left:6px}' +
      '#promo-shoter .ps-envio{display:block;font-size:13px;color:#087a3c;font-weight:600}' +
      '#promo-shoter button{display:block;width:100%;min-height:44px;margin-top:10px;padding:10px;border:0;border-radius:3px;background:#111;color:#fff;font:600 16px Gabarito,sans-serif;cursor:pointer}' +
      '#promo-shoter button:hover{background:#333}' +
      '#promo-shoter button:focus-visible{outline:2px solid #ff0014;outline-offset:2px}' +
      '#promo-shoter button[disabled]{background:#767676;cursor:default}' +
      '#promo-shoter .ps-aviso{margin:8px 0 0;font-size:14px}' +
      '#promo-shoter .ps-aviso:empty{display:none}';
    document.head.appendChild(css);

    var caja = document.createElement('div');
    caja.id = 'promo-shoter';
    caja.innerHTML =
      '<div class="ps-info"><img alt="Kit Shoter: limpiador y cepillo">' +
      '<div><b>Kit Shoter con ' + CONFIG.descuento + '% OFF llevando estas zapas</b>' +
      '<div class="ps-precio"><strong>' + pesos(final) + '</strong><s>' + pesos(kit.price_number) + '</s></div>' +
      (llega ? '<span class="ps-envio">Zapas + kit: envío gratis</span>' : '') + '</div></div>' +
      '<button type="button">Agregar zapas + kit</button><p class="ps-aviso" role="status"></p>';
    caja.querySelector('img').src = kit.image_url;

    var accion = caja.querySelector('button'), aviso = caja.querySelector('.ps-aviso');
    accion.addEventListener('click', function () {
      if (boton.disabled) { aviso.textContent = 'Ese talle no tiene stock. Elegí otro.'; return; }
      accion.disabled = true; accion.textContent = 'Agregando…'; aviso.textContent = '';
      agregarKit(kit).then(function (ok) {
        if (!ok) return 'No pudimos agregar el kit. Probá de nuevo.';
        boton.click(); // agrega las zapas con el botón de siempre (talle elegido, carrito y otras promos)
        return esperar(function () { return hayZapas() && hayKit(); }, 12000).then(function (listo) {
          if (!listo) return 'El kit está en tu carrito. Falta agregar las zapas.';
          return aplicarCupon().then(function (si) {
            return si ? 'Listo: agregamos las zapas y el kit con ' + CONFIG.descuento + '% OFF.'
                      : 'Agregamos las zapas y el kit, pero el descuento no se aplicó.';
          });
        });
      }).then(function (texto) {
        aviso.textContent = texto; accion.disabled = false; accion.textContent = 'Agregar zapas + kit';
      });
    });

    // En compu va al costado de las fotos, debajo del precio. En celular, debajo de "Agregar al carrito".
    var form = boton.closest('.js-product-form');
    if (window.matchMedia('(min-width: 768px)').matches) form.parentNode.insertBefore(caja, form);
    else fila.parentNode.insertBefore(caja, fila.nextSibling);
  }

  function iniciar() {
    // Control: al entrar y cada vez que cambia el carrito
    var t;
    function programar() { clearTimeout(t); t = setTimeout(controlar, 800); }
    programar();
    new MutationObserver(function () { if (marcado()) programar(); }).observe(document.body, { childList: true, subtree: true });

    if (!CONFIG.zapas.test(location.pathname)) return;
    fetch(CONFIG.kit).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
      var v = variantes(new DOMParser().parseFromString(html, 'text/html'))
        .filter(function (x) { return x.available && x.stock !== 0 && x.price_number; })[0];
      if (v) mostrar(v);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
