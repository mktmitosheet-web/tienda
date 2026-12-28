/* Oculta la sección de la app "Shop the Look" SOLO en el inicio.
   La página /shop-the-look/ sigue andando (la usan los botones de la landing Active).
   Para volver a mostrarla: sacar este archivo de ACTIVOS en cargador.js. */
(function () {
  if (location.pathname !== '/') return;
  var st = document.createElement('style');
  st.textContent = '#shop-the-look-container{display:none!important}';
  document.head.appendChild(st);
})();