/* =====================================================================
   CARGADOR de scripts de la tienda (Indonesiashop)
   Va en Tiendanube > Configuración > Códigos externos > "Códigos de
   tracking para la tienda", en una sola línea:
     <script src="https://mktmitosheet-web.github.io/tienda/cargador.js"></script>

   ACTIVOS: lo que ven todos los clientes.
   PRUEBA:  lo que se ve SOLO en el navegador que activó el modo prueba.
            Activar:    entrar a la tienda con  ?prueba=1  al final de la dirección
            Desactivar: entrar con  ?prueba=0
   Para agregar algo nuevo: subir el archivo, ponerlo en PRUEBA, probarlo,
   y cuando funciona bien, pasarlo a ACTIVOS.
   Para apagar algo: borrarlo de la lista (el archivo puede quedar).
   ===================================================================== */
(function () {
  var ACTIVOS = [
    "gocuotas.js",
    "stock-locales-v2.js", // botón "Ver stock en locales" con recuadro e ícono rojo (activo desde 21/12/2026; reemplaza a stock-locales.js)
    // talles.js y galeria-miniaturas.js NO van acá: están pegados en Tiendanube para que aparezcan antes (ver README)
    "envio-gratis.js",
    "comprar-ahora.js",
    "barra-fija.js",     // botón COMPRAR AHORA en rojo desde 21/12/2026
    "reyes-magos.js",    // Reyes Magos en la home (activo desde 26/12/2026, reemplaza a papanoel.js). SACAR DESPUÉS DEL 6 DE ENERO DE 2027
    "lo-mas-vendido.js", // Botón "LO MÁS VENDIDO" con 5 productos (activo desde 12/12/2026)
    "bolsas-regalo.js",  // "¿Es para regalo?" con bolsas de frizelina y cartón en el carrito (activo desde 17/12/2026)
    "envio-barra.js",    // Barra "Te faltan $X para el envío gratis" en el carrito (activo desde 17/12/2026)
    "retiro-compacto.js",// Envío y retiro más cortos en el carrito (activo desde 17/12/2026)
    "remeras-4x3.js",    // Aviso "Sumá 1 remera más y te la llevás gratis" en el carrito (activo desde 17/12/2026)
    "cuotas-carrito.js", // "o 8 cuotas sin interés de $X" debajo del total del carrito (activo desde 17/12/2026)
    "ocultar-shop-the-look.js", // Oculta la app Shop the Look en el inicio (28/12/2026). Para volver a mostrarla: borrar esta línea
    "looks-active.js",  // Looks de Captain Fin Active en el inicio y en /activewear/ (activo desde 28/12/2026). Para apagarlo: borrar esta línea
    "looks.js"           // Looks de Navidad dentro de la tienda: solo con ?look=paths / arken / arty (activo desde 17/12/2026, email Navidad)
  ];

  var PRUEBA = [
    "barra-pie.js",        // Home nueva (opción A): barra de arriba y pie negro, en todas las páginas
    "home-nueva.js"        // Home nueva (opción A): orden y aspecto del inicio
  ];

  // Para probar una versión nueva de algo que ya está en ACTIVOS: "archivo actual": "archivo nuevo".
  // En modo prueba se carga el nuevo EN LUGAR del actual; los clientes siguen viendo el actual.
  var REEMPLAZOS = {
    "looks-active.js": "looks-active-nuevo.js" // Home nueva (opción A): suma Armá tu look y cambia los de Active
  };

  /* ---------- No hace falta tocar nada de acá para abajo ---------- */
  if (window.__cargadorTienda) return;   // por si se pegó dos veces
  window.__cargadorTienda = true;

  var BASE = "https://mktmitosheet-web.github.io/tienda/";
  var prueba = false;
  try {
    var m = location.search.match(/[?&]prueba=([01])/);
    if (m) {
      if (m[1] === "1") localStorage.setItem("tiendaPrueba", "1");
      else localStorage.removeItem("tiendaPrueba");
    }
    prueba = localStorage.getItem("tiendaPrueba") === "1";
  } catch (e) {}

  var lista = ACTIVOS.slice();
  if (prueba) {
    lista = lista.map(function (f) { return REEMPLAZOS[f] || f; });
    PRUEBA.forEach(function (f) { if (lista.indexOf(f) < 0) lista.push(f); });
    if (window.console) console.info("[tienda] MODO PRUEBA activo. Archivos:", lista.join(", "));
  }

  // En modo prueba se fuerza la última versión de cada archivo (sin caché).
  var v = prueba ? "?v=" + Date.now() : "";

  lista.forEach(function (archivo) {
    var s = document.createElement("script");
    s.src = BASE + archivo + v;
    // Cada archivo es independiente: corre apenas llega, sin esperar a los otros.
    s.async = true;
    s.onerror = function () { if (window.console) console.warn("[tienda] No se pudo cargar " + archivo); };
    (document.head || document.documentElement).appendChild(s);
  });
})();
