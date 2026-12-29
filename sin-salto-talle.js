/* Al elegir un talle, la página no se mueve (computadora).
   El tema de Tiendanube, cada vez que cambia la variante, desplaza la pantalla hasta la foto
   (document.documentElement.scroll con animación). Acá se ignora ese movimiento solo cuando
   lo que se tocó es un TALLE. Al tocar un COLOR sigue yendo a la foto de ese color. */
(function () {
  if (window.__sinSaltoTalle || !/\/productos\//.test(location.pathname)) return;
  window.__sinSaltoTalle = true;
  var raiz = document.documentElement, original = raiz.scroll, hasta = 0;
  if (!original) return;

  document.addEventListener("click", function (e) {
    var boton = e.target.closest && e.target.closest(".js-insta-variant");
    if (!boton) return;
    var grupo = boton.closest(".js-product-variants-group");
    var titulo = grupo && grupo.querySelector("label");
    hasta = titulo && /TALLE/i.test(titulo.textContent) ? Date.now() + 5000 : 0;   // la tienda tarda casi 1 s en mover
  }, true);

  raiz.scroll = function (op) {
    if (Date.now() < hasta && op && op.behavior === "smooth") return;
    return original.apply(raiz, arguments);
  };
})();