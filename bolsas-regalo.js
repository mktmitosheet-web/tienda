/* Bolsas de regalo en el carrito (panel lateral y página /comprar/).
   Debajo de los productos muestra "¿Es para regalo?" con las bolsas de BOLSAS.
   El cliente puede sumar una, las dos y la cantidad que quiera (botones − y +).
   Las bolsas son productos comunes de Tiendanube (pueden estar ocultos en el catálogo):
   el precio, el stock y el total los maneja Tiendanube.

   Para configurar cada bolsa:
   - producto: ID del producto (en el administrador, al abrir el producto: .../admin/products/ID)
   - variante: ID de la variante (en la página del producto en la tienda, campo variant_id)
   Una bolsa con producto o variante en 0 no se muestra. Si ninguna tiene ID, no aparece nada.
   foto: dirección de la foto del producto (se muestra en el recuadro). Si cambiás la foto en Tiendanube,
   copiá la nueva dirección acá (clic derecho en la foto de la tienda > Copiar dirección de imagen).
   sinFoto: true = el producto no tiene foto; se muestra solo el dibujo de la bolsa, también en la lista
   del carrito en lugar del cuadrado gris de Tiendanube. */
(function () {
  if (window.__bolsasRegalo) return;   // por si se carga dos veces
  window.__bolsasRegalo = true;

  var BOLSAS = [
    { producto: 388570908, variante: 1661162406, nombre: 'Bolsa de frizelina', detalle: 'Reutilizable, ideal para regalo', precio: '$1.000 c/u', icono: 'frizelina',
      foto: 'https://acdn-us.mitiendanube.com/stores/001/245/791/products/cfb00a-b56d654303db2d8af217974253019116-480-0.webp' },
    { producto: 388571486, variante: 1661163263, nombre: 'Bolsa de cartón', detalle: 'Sin costo', precio: 'Gratis', icono: 'carton', sinFoto: true }
  ];
  var TITULO = '¿Es para regalo?';
  var SUBTITULO = 'Sumá las bolsas que necesites';
  var MAXIMO = 20; // unidades por bolsa

  var ICONOS = {
    frizelina: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d90012" stroke-width="1.6" aria-hidden="true"><path d="M4 8h16l-1.5 13h-13L4 8z"/><path d="M8 8c0-3 1.5-5 4-5s4 2 4 5"/></svg>',
    carton: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8a5a2b" stroke-width="1.6" aria-hidden="true"><path d="M6 7h12v14H6z"/><path d="M9 7V4h6v3"/><path d="M6 11h12"/></svg>'
  };

  var activas = BOLSAS.filter(function (b) { return b.producto && b.variante; });
  if (!activas.length) {
    if (window.console) console.info('[bolsas-regalo] Sin bolsas configuradas: cargar producto y variante en BOLSAS.');
    return;
  }

  var css = document.createElement('style');
  css.textContent =
    '.bolsas-regalo{margin:12px 0;padding:12px;background:#fff5f5;border:1px solid #f2c4c8;border-radius:8px;color:#111;text-align:left}' +
    '.bolsas-regalo__cab{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}' +
    '.bolsas-regalo__tit{font-size:14px;font-weight:700}' +
    '.bolsas-regalo__sub{font-size:11px;color:#444}' +
    '.bolsas-regalo__fila{display:flex;align-items:center;gap:10px;margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #efd3d6;border-radius:6px}' +
    '.bolsas-regalo__ico{width:44px;height:44px;flex-shrink:0;border-radius:6px;display:flex;align-items:center;justify-content:center;overflow:hidden}' +
    '.bolsas-regalo__ico img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.bolsas-regalo__ico svg{width:28px;height:28px}' +
    '.bolsas-regalo__txt{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}' +
    '.bolsas-regalo__nom{font-size:13px;font-weight:700}' +
    '.bolsas-regalo__det{font-size:11px;color:#444}' +
    '.bolsas-regalo__pre{font-size:13px;font-weight:700;white-space:nowrap}' +
    '.bolsas-regalo__pre--gratis{color:#1a7f37}' +
    '.bolsas-regalo__btn{width:96px;height:38px;flex-shrink:0;border:2px solid #d90012;background:#fff;color:#d90012;font:inherit;font-size:13px;font-weight:700;border-radius:4px;cursor:pointer;padding:0}' +
    '.bolsas-regalo__cant{width:96px;height:38px;flex-shrink:0;box-sizing:border-box;border:2px solid #111;border-radius:4px;display:flex;align-items:center;justify-content:space-between}' +
    '.bolsas-regalo__cant button{width:32px;height:34px;border:0;background:transparent;font:inherit;font-size:18px;line-height:1;color:#111;cursor:pointer;padding:0}' +
    '.bolsas-regalo__cant span{font-size:14px;font-weight:700}' +
    '.bolsas-regalo__aviso{margin-top:8px;font-size:12px;color:#b8000f}' +
    '.bolsas-regalo[aria-busy="true"] button{opacity:.5;pointer-events:none}' +
    '.bolsas-regalo__mini{display:flex;align-items:center;justify-content:center;width:100%;max-width:80px;aspect-ratio:1/1}' +
    '.bolsas-regalo__mini svg{width:55%;height:55%}' +
    '@media (max-width:480px){.bolsas-regalo__ico{width:36px;height:36px}.bolsas-regalo__ico svg{width:24px;height:24px}.bolsas-regalo__fila{padding:8px;gap:8px}}';
  (document.head || document.documentElement).appendChild(css);

  function itemEnCarrito(lista, b) {
    var el = lista.querySelector('.js-cart-item[data-store="cart-item-' + b.producto + '"]');
    if (!el) return null;
    var input = el.querySelector('.js-cart-quantity-input');
    return { id: el.getAttribute('data-item-id'), cantidad: parseInt(input && input.value, 10) || 0 };
  }

  function pintar(caja) {
    var lista = caja.__lista;
    var hayProductos = !!lista.querySelector('.js-cart-item');
    caja.style.display = hayProductos ? '' : 'none';
    var html = '<div class="bolsas-regalo__cab"><span class="bolsas-regalo__tit">' + TITULO +
      '</span><span class="bolsas-regalo__sub">' + SUBTITULO + '</span></div>';
    activas.forEach(function (b, i) {
      var it = itemEnCarrito(lista, b);
      var gratis = /gratis/i.test(b.precio);
      html += '<div class="bolsas-regalo__fila">' +
        '<div class="bolsas-regalo__ico">' + (b.foto ? '<img src="' + b.foto + '" alt="" loading="lazy">' : (ICONOS[b.icono] || ICONOS.frizelina)) + '</div>' +
        '<div class="bolsas-regalo__txt"><span class="bolsas-regalo__nom">' + b.nombre + '</span>' +
        '<span class="bolsas-regalo__pre' + (gratis ? ' bolsas-regalo__pre--gratis' : '') + '">' + b.precio + '</span>' +
        '<span class="bolsas-regalo__det">' + b.detalle + '</span></div>';
      if (it && it.cantidad > 0) {
        html += '<div class="bolsas-regalo__cant">' +
          '<button type="button" data-accion="menos" data-i="' + i + '" aria-label="Quitar una ' + b.nombre + '">−</button>' +
          '<span>' + it.cantidad + '</span>' +
          '<button type="button" data-accion="mas" data-i="' + i + '" aria-label="Sumar una ' + b.nombre + '">+</button></div>';
      } else {
        html += '<button type="button" class="bolsas-regalo__btn" data-accion="agregar" data-i="' + i + '">Agregar</button>';
      }
      html += '</div>';
    });
    if (caja.__aviso) html += '<div class="bolsas-regalo__aviso">' + caja.__aviso + '</div>';
    if (caja.__html !== html) { caja.__html = html; caja.innerHTML = html; }
  }

  function ocupado(caja, si) {
    if (si) caja.setAttribute('aria-busy', 'true'); else caja.removeAttribute('aria-busy');
  }

  function terminar(caja, aviso) {
    caja.__aviso = aviso || '';
    ocupado(caja, false);
    pintar(caja);
  }

  function agregar(caja, b) {
    var fd = new FormData();
    fd.append('add_to_cart', b.producto);
    fd.append('variant_id', b.variante);
    fd.append('quantity', '1');
    fd.append('add_to_cart_enhanced', '1');
    fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.success) { terminar(caja, 'No hay stock de ' + b.nombre.toLowerCase() + ' por ahora.'); return; }
        // En la página /comprar/ la lista tiene otro diseño que el panel lateral: se recarga para mostrarla bien.
        if (!caja.__lista.closest('.modal')) { location.reload(); return; }
        try {
          // Actualiza la lista y los totales como lo hace el tema, sin abrir el aviso de "Agregado al carrito".
          LS.updateCartEnhanced(j.cart, null, function () {}, j.html_cart_items, j.html_notification_related_products, j.html_notification_cross_selling);
          LS.refreshTotals(j);
          // Confirmar la misma cantidad hace que el tema recalcule el Total y el precio sin impuestos.
          var it = itemEnCarrito(caja.__lista, b);
          if (it) LS.changeQuantity(it.id, it.cantidad, true);
        } catch (e) { location.reload(); return; }
        setTimeout(function () { terminar(caja); }, 1500);
      })
      .catch(function () { terminar(caja, 'No se pudo agregar. Probá de nuevo.'); });
  }

  function alClic(e) {
    var btn = e.target.closest('[data-accion]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var caja = e.currentTarget;
    if (caja.getAttribute('aria-busy')) return;
    var b = activas[+btn.getAttribute('data-i')];
    var it = itemEnCarrito(caja.__lista, b);
    var accion = btn.getAttribute('data-accion');
    caja.__aviso = '';
    ocupado(caja, true);
    if (accion === 'agregar' || (accion === 'mas' && !it)) { agregar(caja, b); return; }
    try {
      if (accion === 'mas') {
        if (it.cantidad < MAXIMO) LS.plusQuantity(it.id, true);
      } else if (it) {
        if (it.cantidad <= 1) LS.removeItem(it.id, true); else LS.minusQuantity(it.id, true);
      }
    } catch (err) { location.reload(); return; }
    // El tema actualiza la cantidad por su cuenta; se vuelve a leer en un momento.
    setTimeout(function () { terminar(caja); }, 1500);
  }

  // Bolsas sin foto: reemplaza el cuadrado gris de la lista del carrito por el dibujo de la bolsa.
  function sinFotos(lista) {
    activas.forEach(function (b) {
      if (!b.sinFoto) return;
      var el = lista.querySelector('.js-cart-item[data-store="cart-item-' + b.producto + '"]');
      if (!el || el.querySelector('.bolsas-regalo__mini')) return;
      var img = el.querySelector('img');
      if (!img) return;
      img.style.display = 'none';
      var mini = document.createElement('span');
      mini.className = 'bolsas-regalo__mini';
      mini.innerHTML = ICONOS[b.icono] || ICONOS.frizelina;
      img.insertAdjacentElement('afterend', mini);
    });
  }

  function revisar() {
    var listas = document.querySelectorAll('.js-ajax-cart-list');
    for (var i = 0; i < listas.length; i++) {
      var lista = listas[i];
      sinFotos(lista);
      var caja = lista.nextElementSibling && lista.nextElementSibling.classList.contains('bolsas-regalo') ? lista.nextElementSibling : null;
      if (!caja) {
        caja = document.createElement('div');
        caja.className = 'bolsas-regalo';
        caja.addEventListener('click', alClic);
        lista.insertAdjacentElement('afterend', caja);
      }
      caja.__lista = lista;
      if (!caja.getAttribute('aria-busy')) pintar(caja);
    }
  }

  var pendiente = null;
  function programar(mutaciones) {
    // Ignora los cambios que hace el propio recuadro.
    var ajenas = mutaciones.some(function (m) {
      var n = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      return !(n && n.closest && n.closest('.bolsas-regalo'));
    });
    if (!ajenas || pendiente) return;
    pendiente = setTimeout(function () { pendiente = null; revisar(); }, 200);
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
