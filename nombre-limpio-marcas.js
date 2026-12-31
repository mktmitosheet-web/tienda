/* Indonesiashop - muestra el nombre corto de la marca.
   Solo cambia el texto del titulo de la categoria y del camino (Inicio > ...).
   Marca nueva: agregar una linea con el link y el nombre limpio. */
(function () {
  var N = {
    'vans': 'VANS',
    'lacoste': 'LACOSTE',
    'riffle': 'RIFFLE',
    'converse': 'CONVERSE',
    'havaianas': 'HAVAIANAS',
    'oneill': "O'NEILL",
    'alpine-star': 'ALPINESTARS',
    '47-street4': 'CALZADO 47 STREET',
    'reef-new-arrecife': 'REEF',
    'mormaii-rcech-rimon-cassis-e-hijos': 'MORMAII',
    'drifter-sa-dickies': 'DICKIES',
    'nba-zatel': 'NBA',
    'bled-guiluto-sa-1eatp': 'BLED',
    'amerika-sb-us-brand-s-a': 'AMERIKA SB',
    'vision-us-brand-s-a': 'VISION',
    'caffaro-hnos-sociedad-de-responsabilidad-limitada': 'TECH DECK',
    'town-connection-sa-3lh4i': 'TABLAS TOY MACHINE',
    'sports-boards-srl-78rp8': 'SKATE STARK',
    'cano-pablo-javier-fit-bike': 'SKATE Y PROTECCIONES',
    'mito-srl-generico-1gmso': 'ROLLERS, MONOPATINES Y PROTECCIONES'
  };
  function nombre(path) {
    var k = path.replace(/\/page\/\d+\/?$/, '/').replace(/^\/+|\/+$/g, '');
    return Object.prototype.hasOwnProperty.call(N, k) ? N[k] : null;
  }
  function poner(e, n) {
    if (n && !e.children.length && e.textContent.trim() !== n) e.textContent = n;
  }
  function limpiar() {
    try {
      var n = nombre(location.pathname);
      if (n) {
        document.querySelectorAll('.breadcrumbs .crumb.active, .page-header h1, .page-header .h1')
          .forEach(function (e) { poner(e, n); });
      }
      document.querySelectorAll('.breadcrumbs a.crumb[href]')
        .forEach(function (a) { poner(a, nombre(a.pathname)); });
    } catch (e) {}
  }
  limpiar();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', limpiar);
})();
