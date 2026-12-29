/* VERSIÓN DE PRUEBA de talles.js (opción A: botones iguales, elegido en negro, globito con US/UK/EUR/CM).
   Se carga solo con ?prueba=1 y se monta encima del talles.js que está pegado en Tiendanube.
   Al aprobarla: pegar el talles.js nuevo en Tiendanube, sacar esta línea de PRUEBA y borrar este archivo. */
(function () {
  if (document.documentElement.hasAttribute("data-ar2-talles")) return;
  document.documentElement.setAttribute("data-ar2-talles", "1");
  /* ---------- GUÍAS POCKET (editar acá) ----------
     Cada guía de la app "Tabla de talles Pocket" es una imagen; acá están sus datos TAL CUAL figuran.
     Clave: nombre del archivo de la imagen de la guía en Pocket.
       cols:  encabezados de la guía, en el mismo orden que en la imagen
              (la 1ª columna es la de los botones del producto; "ARG" se muestra como "AR")
       filas: "valor valor valor | valor valor valor | …" en el orden de cols
     Se destaca AR. Si la guía no tiene AR, se destaca EUR/EU. Si no tiene ninguno, no se toca.
     Si el producto ya viene en AR, el botón no cambia: solo se suma el globito con AR y CM. */
  var GUIAS = {
    "image-1785421030382-353688180.jpg": { n: "387 ZAPAS CONVERSE ESTANDAR", cols: ["US", "AR", "CM"],
      filas: "3 35 23|3.5 36 23.5|4 36.5 24|4.5 37 24.5|5 37.5 25|5.5 38.5 25.1|6 39 26|6.5 39.5 26.1|7 40.5 26.5|7.5 41 27|8 41.5 27.5|8.5 42 27.5|9 43 28|9.5 43.5 28.4|10 44 28.5|10.5 44.5 29|11 45.5 30|11.5 46 30.1|12 46.5 30.5" },
    "image-1753979812347-730719800.jpg": { n: "386 ZAPAS CONVERSE MUJER", cols: ["USA", "AR", "CM"],
      filas: "4 35 22|4.5 36 22.5|5 36.5 23|5.5 37 23.5|6 37.5 24|6.5 38 24.5|7 39 25|7.5 39.5 25.5|8 40 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 42.5 28|10.5 43 28.5|11 44 29|11.5 44.5 29.5|12 45 30" },
    "image-1754948145496-681129391.jpg": { n: "464 CONVERSE ZAPAS 4 (35) 11.5 (45)", cols: ["USA", "AR", "CM"],
      filas: "4 35 22|4.5 36 22.5|5.5 37 23.5|6.5 38 24.5|7 39 25|7.5 39.5 25.5|8 40 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 43 28|10.5 43.5 28.5|11 44 29.5|11.5 45 30" },
    "image-1755023526390-421379238.jpg": { n: "467 CONVERSE ZAPAS LIF HI", cols: ["USA", "AR", "CM"],
      filas: "5 35 22|5.5 36 22.5|6 36.5 23|6.5 37 23.5|7 37.5 24|7.5 38 24.5|8 39 24.5|8.5 39.5 25|9 40 25.5|9.5 41 26|10 41.5 26.5|10.5 42 27" },
    "image-1793401944719-252399467.jpg": { n: "7540 zapa converse", cols: ["USA", "AR", "CM"],
      filas: "4 35 22|4.5 36 22.5|5.5 37 23.5|6.5 38 24.5|7 39 25|7.5 39.5 25.5|8 40 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 43 28|10.5 43.5 28.5|11 44 29|11.5 45 30" },
    "image-1794605572353-494045239.png": { n: "7655 converse 5.5 (38)", cols: ["US", "AR", "CM"],
      filas: "3 35 23|3.5 36 23.5|4 36.5 24|4.5 37 24.5|5 37.5 25|5.5 38 25.1|6 39 26|6.5 39.5 26.1|7 40.5 26.5|7.5 41 27|8 41.5 27.5|8.5 42 27.5|9 43 28|9.5 43.5 28.4|10 44 28.5|10.5 44.5 29|11 45.5 30|11.5 46 30.1|12 46.5 30.5" },
    "image-1755276948101-584081052.jpg": { n: "490 ZAPA NIÑO CONVERSE", cols: ["USA", "AR", "CM"],
      filas: "10.5 27 17|11 28 17.25|12 29 18|12.5 30 18.5|13 31 19|13.5 31.5 19.25|1.5 33 20|2.5 34 21|3 35 21.5" },
    "image-1753979930313-810446921.jpg": { n: "388 ZAPAS ADIDAS", cols: ["UK", "AR", "CM"],
      filas: "3.5 34.5 22.1|4 35.5 22.5|4.5 36 22.9|5 36.5 23.3|5.5 37.5 23.8|6 38 24.2|6.5 38.5 24.6|7 39 25|7.5 39.5 25.5|8 40 25.9|8.5 41 26.3|9 41.5 26.7|9.5 42 27.1|10 43 27.6|10.5 43.5 28|11 44 28.4|11.5 45 28.8|12 45.5 29.3|12.5 46 29.7|13 47 30.1" },
    "image-1760472150226-248688496.jpg": { n: "396 ZAPAS VANS", cols: ["USA", "EUR", "CM"],
      filas: "4 35 22|4.5 36 22.5|5 36.5 23|5.5 37 23.5|6 38 24|6.5 38.5 24.5|7 39 25|7.5 40 25.5|8 40.5 26|8.5 41 26.5|9 42 27|9.5 42.5 27.5|10 43 28|10.5 44 28.5|11 44.5 29|12 46 30|13 47 31" },
    "image-1757350807329-769404730.jpg": { n: "489 ZAPA NIÑO VANS", cols: ["USA", "EUR", "CM"],
      filas: "10.5 27 16.5|11.5 28 17|12 29 17.5|12.5 30 18|13.5 31 18.5|1 31.5 19|1.5 32 19.5|2 32.5 20|2.5 33 20.5|3 34 21" },
    "image-1758566923533-58249801.jpg": { n: "747 H14 (CHANCLAS VS ADULTO)", cols: ["USA", "AR", "CM"],
      filas: "3.5 34.5 21.5|5.5 37 23.5|7.5 39.5 25.5|8 40 26|9 41.5 27|10 42.5 28|11 44 29" },
    "image-1762536129938-110878876.jpg": { n: "1665 ZAPATILLA NEW BALANCE MEN", cols: ["US M", "AR", "CM"],
      filas: "4 35 22|4.5 36 22.5|5 36.5 23|5.5 37 23.5|6 37.5 24|6.5 38.5 24.5|7 39 25|7.5 39.5 25.5|8 40.5 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 43 28|10.5 43.5 28.5|11 44 29|11.5 44.5 29.5|12 45.5 30|12.5 46 30.5|13 46.5 31|14 48 32" },
    "image-1762530620559-829587161.jpg": { n: "1661 ZAPA NEW BALANCE WOMAN", cols: ["US W", "AR", "CM"],
      filas: "5 34 22|5.5 35 22.5|6 35.5 23|6.5 36 23.5|7 36.5 24|7.5 37 24.5|8 38 25|8.5 39 25.5|9 39.5 26|9.5 40 26.5|10 40.5 27|10.5 41.5 27.5|11 42 28" },
    "image-1755199926609-526700583.jpg": { n: "487 ZAPAS REEF", cols: ["USA", "AR", "CM"],
      filas: "3 35 22.6|4 36 23.3|5 37 24|6 38 24.6|7 39 25.3|8 40 26|9 41 26.6|10 42 27.3|11 43 28|12 44 28.5|13 45 29.3" },
    "image-1763828754508-782353948.jpg": { n: "1940 CHANCLA REEF HOMBRE", cols: ["US M", "AR", "CM"],
      filas: "7 39 25.6|8 40 26.4|9 41 27.2|10 42 28|11 43 28.8|12 44 29.6|13 45 30.4" },
    "image-1755637390416-497075444.jpg": { n: "536 ZAPATILLAS LACOSTE HOMBRE", cols: ["UK", "AR", "CM"],
      filas: "6 39 24.5|6.5 39.5 25|7 40 25.4|7.5 40.5 25.8|8 41 26.2|8.5 41.5 26.6|9 42 27.1|9.5 42.5 27.5|10 43 27.9|10.5 43.5 28.3|11 44 28.8|11.5 44.5 29.1|12 45 29.5" },
    "image-1755637439071-323250330.jpg": { n: "537 ZAPA LACOSTE MUJER", cols: ["UK", "AR", "CM"],
      filas: "3 35 22|3.5 35.5 22.5|4 36 23|4.5 36.5 23.5|5 37 24|5.5 37.5 24.5|6 38 25|6.5 38.5 25.5|7 39 26|7.5 39.5 26.5|8 40 27" },
    "image-1758654952267-632943465.jpg": { n: "757 H14 (CHANCLAS COCO LA)", cols: ["UK", "AR", "CM"],
      filas: "6 39 24.5|7 40 25.4|8 41 26.2|9 42 27.1|10 43 27.9" },
    "image-1753979239496-539872200.jpg": { n: "385 DR.MARTENS (por categoría)", cols: ["UK", "EUR", "CM"],
      filas: "3 36 22|4 37 23|5 38 24|6 39 25|6.5 40 25.5|7 41 26|8 42 27|9 43 28|9.5 44 28.5|10 45 29|11 46 30|12 47 31|13 48 32" },
    "image-1758746748699-894421558.jpg": { n: "778 B14 (SANDALIA MA NIÑA)", cols: ["EUR", "AR", "CM"],
      filas: "19.5 18.5 11.5|21 20 12.5|22.5 21.5 13.5|24 23 14.5|25.5 24.5 15.5|27 26 16.5|28.5 27.5 17.5|30 29 18.5" },
    "image-1758563850796-512589595.jpg": { n: "746 M16 (SANDALIAS MA MUJER)", cols: ["EUR", "AR", "CM"],
      filas: "35.5 34.5 22|37 36 23|37.5 36.5 23.5|38 37 24|39 38 24.5|40 39 25.5|41.5 40.5 26.5|43 42 27|43.5 42.5 27.5|44 43 28|45.5 44.5 29|47.5 46.5 30" },
    "image-1755631178450-356095416.jpg": { n: "524 ZAPA LE COQ", cols: ["EUR", "AR", "CM"],
      filas: "36 35 23.3|37 36 24|38 37 24.7|39 38 25.3|40 39 26|41 40 26.7|42 41 27.3|43 42 28|44 43 29.3|45 44 30|46 45 30.7" },
    "image-1755196771843-783741476.jpg": { n: "485 ZAPAS STARTER", cols: ["USA", "AR", "CM"],
      filas: "8 39 26|8.5 39.5 26.5|9 40 27|9.5 41 27.5|10 41.5 28.5|10.5 42 29|11 42.5 29.5|12 44 30" },
    "image-1761052657664-341997448.jpg": { n: "1129 ZAPATILLAS CARIUMA", cols: ["US", "EU", "CM"],
      filas: "8 40.5 26.5|9 41.5 27|9.5 42 27.5|10 43 28|10.5 43.5 28.5|11 44 29|12 45.5 29.5" },
    "image-1762007597146-805625824.jpg": { n: "1570 ZAPATILLAS AIRWALK", cols: ["AR", "CM", "US"],
      filas: "35 22.9 3.5|36 23.8 4|37 24.5 5|38 25.3 6|39 25.8 7|40 26.5 8.5|41 27 9|42 27.9 10|43 28.8 11|44 29.6 12" },

    /* --- Guías solo en talle argentino (AR + CM): el botón no cambia, se suma el globito --- */
    "image-1754062269561-17988965.jpg": { n: "402 ZAPAS 47 STREET", cols: ["AR", "CM"],
      filas: "34 22.7|35 23.4|36 24.1|37 24.7|38 25.4|39 26|40 26.7|41 27.3|42 27.9|43 28.6|44 29.3|45 29.9" },
    "image-1754081931736-443551032.jpg": { n: "403 ZAPAS CAPTAIN", cols: ["AR", "CM"],
      filas: "35 23.5|36 24|37 24.4|38 25|39 26|40 26.6|41 27|42 28|43 28.5|44 29" },
    "image-1754424328565-581538274.jpg": { n: "436 ZAPAS QIX (por categoría)", cols: ["AR", "CM"],
      filas: "35 23|36 23.7|37 24.3|38 25|39 25.7|40 26.3|41 27|42 27.7|43 28.3|44 29|45 29.7" },
    "image-1760361634200-683865837.jpg": { n: "440 ZAPAS FREEDAY (por categoría)", cols: ["AR", "CM"],
      filas: "35 23|36 23.5|37 24.5|38 25|39 25.5|40 26.5|41 27|42 28|43 28.5|44 29" },
    "image-1755029776973-213976035.jpg": { n: "470 ZAPAS RUSTY ADULTO", cols: ["AR", "CM"],
      filas: "35 22|36 22.5|37 23|38 24|39 25|40 26|41 27|42 28|43 29|44 30" },
    "image-1755274377464-619722056.jpg": { n: "488 ZAPATILLAS RUSTY NIÑO", cols: ["AR", "CM"],
      filas: "27 17.5|28 18|29 19|30 20|31 20.5|32 21.5|33 22|34 27.5" },
    "image-1755195687974-291661673.jpg": { n: "484 ZAPAS VISIÓN", cols: ["AR", "CM"],
      filas: "35 22.9|36 23.8|37 24.5|38 25.2|39 25.8|40 26.3|41 27|42 27.9|43 28.8|44 29.6" },
    "image-1763813907195-402001035.jpg": { n: "1936 ZAPATILLAS AMERIKA SB", cols: ["AR", "CM"],
      filas: "35 23.5|36 24|37 24.8|38 25|39 25.8|40 26.8|41 27.5|42 28|43 28.8|44 29.5" },
    "image-1758810663243-918990663.jpg": { n: "782 H13 (OJOTAS HOMBRE BG ARG)", cols: ["AR", "CM"],
      filas: "40 26|41 27|42 28|43 29|44 30" },
    "image-1758810530164-428112645.jpg": { n: "780 M13 (OJOTA BG MUJER)", cols: ["AR", "CM"],
      filas: "37 25|38 26|39 27|40 28" },
    "image-1759419159979-945161496.jpg": { n: "863 H13 - CHANCLA VISION VN241402", cols: ["AR", "CM"],
      filas: "35 25|37 26|39 27.5|41 29|43 30" },
    // En la imagen los talles van de a pares ("27 - 28 → 16 cm"); acá cada número con su CM.
    "image-1758559499553-299692301.jpg": { n: "743 N13 (OJOTAS CB - HA NIÑO)", cols: ["AR", "CM"],
      filas: "25 14|26 14|27 16|28 16|29 18|30 18|31 20|32 20|33 22|34 22|35 24|36 24" },
    "image-1758648472875-604931365.jpg": { n: "754 H14 (CHANCLAS TH ADULTO)", cols: ["AR", "CM"],
      filas: "34 23|35 23|36 24|37 24|38 25|39 25|40 26.5|41 26.5|42 28|43 28|44 29|45 29" }
  };
  /* ---------- FIN GUÍAS ---------- */

  /* ---------- SOLO CALZADO ----------
     El script solo actúa si se cumplen las tres condiciones:
       1) el nombre del producto NO es de ropa/accesorio (lista de abajo)
       2) la guía es de calzado: una guía Pocket de la lista de arriba,
          o una tabla en la descripción con fila AR o EU + fila US/UK, o AR + CM
       3) los talles de los botones son números (ropa con S/M/L queda afuera)  */
  var NO_CALZADO = /\b(REMERA|MUSCULOSA|CAMISA|CHOMBA|POLO|BUZO|CANGURO|CAMPERA|CHALECO|SWEATER|PANTAL[OÓ]N|JEAN|JOGGER|BERMUDA|SHORT|MALLA|BOXER|MEDIAS?|SOQUETES?|GORRA|GORRO|BEANIE|MOCHILA|RI[ÑN]ONERA|BOLSO|CINTO|BILLETERA|LENTES|ANTEOJOS|BUFANDA|GUANTES?|VESTIDO|POLLERA|CALZA|ROLLERS?|PATINETA|SKATE ?BOARD|TABLA)\b/i;

  var POCKET_API = "https://api.apptiendapocket.com.ar/api/tables?store_id=1245791";
  // Copia de lo que responde Pocket, guardada en el navegador del cliente (dura entre visitas y pestañas).
  // Hasta CACHE_MIN minutos se usa tal cual; después se usa igual (para no hacer esperar) y se actualiza por detrás.
  // Pasados CACHE_DIAS días ya no se usa y se espera la respuesta de Pocket.
  var CACHE_KEY = "ar_talles_pocket_v4", CACHE_MIN = 30, CACHE_DIAS = 7;

  var CSS =
    ".ar-globo{display:none!important}" +   // globito de la versión actual
    // Botones de talle todos iguales: 5 por fila en el celular, 60 px de ancho en PC. El elegido, en negro.
    ".js-product-variants-group[data-ar2-listo]{display:flex;flex-wrap:wrap;gap:8px}" +
    ".js-product-variants-group[data-ar2-listo]>:not(.js-insta-variant){flex:0 0 100%}" +
    ".js-product-variants-group[data-ar2-listo]>.js-insta-variant{box-sizing:border-box;flex:0 0 calc((100% - 32px)/5);" +
      "min-width:0!important;height:50px!important;margin:0!important;padding:0!important;display:flex!important;" +
      "align-items:center;justify-content:center;border-radius:7px;font-size:16px;font-weight:600;white-space:nowrap}" +
    ".js-product-variants-group[data-ar2-listo]>.js-insta-variant.selected{background:#111!important;border-color:#111!important}" +
    ".js-product-variants-group[data-ar2-listo]>.js-insta-variant.selected *{color:#fff!important}" +
    ".js-product-variants-group[data-ar2-listo] .ar2-otro{font-size:13px}" +
    "@media(min-width:768px){.js-product-variants-group[data-ar2-listo]{gap:10px}" +
      ".js-product-variants-group[data-ar2-listo]>.js-insta-variant{flex-basis:60px}}" +
    ".ar2-globo{position:absolute;z-index:9999;display:flex;align-items:center;gap:10px;background:#111;color:#fff;" +
      "border-radius:6px;padding:8px 11px;box-shadow:0 2px 8px rgba(0,0,0,.25);font-family:inherit;white-space:nowrap;" +
      "pointer-events:none;opacity:0;transform:translateY(3px);transition:opacity .15s,transform .15s}" +
    ".ar2-globo.ar2-visible{opacity:1;transform:translateY(0)}" +
    ".ar2-globo:after{content:'';position:absolute;left:var(--ar2-flecha,50%);bottom:-4px;margin-left:-4px;" +
      "border:4px solid transparent;border-bottom:0;border-top-color:#111}" +
    ".ar2-globo-main{text-align:center;padding-right:10px;border-right:1px solid rgba(255,255,255,.35)}" +
    ".ar2-globo-num{display:block;font-size:22px;font-weight:800;line-height:1}" +
    ".ar2-globo-lbl{display:block;font-size:10px;font-weight:700;letter-spacing:.3px;margin-top:2px}" +
    ".ar2-globo-otros{font-size:13px;line-height:1.4;font-weight:600}";

  var guiaPorProducto = {};   // id de producto -> archivo de imagen de su guía Pocket
  var globo = null, botonActivo = null, pendiente = false;

  // Columna a destacar: AR; si no hay, EUR/EU; si no hay ninguna, -1 (no se toca).
  function columnaDestacada(cols) {
    var i = cols.indexOf("AR");
    if (i < 0) for (var c = 0; c < cols.length; c++) if (/^EU/.test(cols[c])) { i = c; break; }
    return i;
  }

  // Convierte una guía de la lista de arriba al formato interno.
  // pref = columna en la que normalmente vienen los botones (la 1ª); si el producto
  // tiene los talles en otra columna (ej. ya en AR), se usa la que coincida.
  function prepararPocket(archivo) {
    var g = GUIAS[archivo];
    if (!g) return null;
    if (!g.listo) {
      g.filas = g.filas.split("|").map(function (f) { return f.trim().split(/\s+/); });
      g.pref = 0;
      g.boton = -1;
      g.destaca = columnaDestacada(g.cols);
      g.listo = true;
    }
    return g.destaca >= 0 ? g : null;
  }

  /* --- 1. Qué guía tiene cada producto (se pide a Pocket; la copia guardada se usa al instante) --- */
  function cargarAsignaciones(listo) {
    var c = null, ahora = Date.now();
    try { c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) {}
    var usable = !!(c && c.m && ahora - c.t < CACHE_DIAS * 86400000);
    var fresca = usable && ahora - c.t < CACHE_MIN * 60000;
    if (usable) { guiaPorProducto = c.m; listo(); }     // sin esperar a Pocket
    if (fresca) return;
    fetch(POCKET_API).then(function (r) { return r.json(); }).then(function (tablas) {
      var m = {};
      tablas.forEach(function (t) {
        var archivo = String(t.image_url || "").split("/").pop();
        if (!GUIAS[archivo]) return;                    // solo guías de la lista
        (t.linked_products || []).forEach(function (p) { m[p.value] = archivo; });
      });
      guiaPorProducto = m;                              // si cambió algo en Pocket, rige desde la próxima página
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), m: m })); } catch (e) {}
      if (!usable) listo();
    }).catch(function () { if (!usable) listo(); });     // si Pocket falla, se usa la imagen de la página
  }

  function recordar(productId, g) {
    try { sessionStorage.setItem("ar_guia_" + productId, JSON.stringify({ cols: g.cols, boton: g.boton, pref: g.pref, destaca: g.destaca, filas: g.filas })); } catch (e) {}
  }

  /* Orden de búsqueda de la guía de un producto:
       1) guía Pocket asignada al producto
       2) imagen Pocket que la app insertó en la ficha (guías asignadas por categoría, ej. Dr. Martens)
       3) tabla de talles dentro de la DESCRIPCIÓN del producto
       4) guía leída antes en esta visita (para el carrito)                    */
  function guiaDe(productId, enFicha) {
    var a = guiaPorProducto[productId];
    if (a && prepararPocket(a)) return prepararPocket(a);
    if (enFicha) {
      var imgs = document.querySelectorAll('img[src*="apptiendapocket"]');
      for (var i = 0; i < imgs.length; i++) {
        var g1 = prepararPocket(imgs[i].getAttribute("src").split("/").pop().split("?")[0]);
        if (g1) { recordar(productId, g1); return g1; }
      }
      var g = guiaDesdeDescripcion();
      if (g) { recordar(productId, g); return g; }
    }
    try { return JSON.parse(sessionStorage.getItem("ar_guia_" + productId) || "null"); } catch (e) { return null; }
  }

  // Normaliza el nombre de cada fila/columna de la tabla de la descripción.
  function sistema(txt) {
    var t = txt.toUpperCase().replace(/\(.*?\)/g, "").replace(/^TALLES?/, "").replace(/[\s.:]/g, "");
    if (/^(AR|ARG|ARGENTINA)$/.test(t)) return "AR";
    if (/^(USW|USWOMAN|USMUJER|W)$/.test(t)) return "US W";
    if (/^(US|USA|USM|USMEN|USHOMBRE)$/.test(t)) return "US";
    if (/^UK$/.test(t)) return "UK";
    if (/^(EU|EUR|EURO)$/.test(t)) return "EUR";
    if (/^(CM|CMS)$/.test(t) || /^(LARGO|PLANTILLA)/.test(t) || /\(\s*CM\s*\)/i.test(txt)) return "CM";
    return null;
  }

  // Lee la tabla de talles de la descripción (filas = sistemas, o columnas = sistemas).
  function guiaDesdeDescripcion() {
    var tabla = document.querySelector('[data-store^="product-description"] table, .product-description table, .user-content table');
    if (!tabla) return null;
    var m = [].map.call(tabla.rows, function (r) { return [].map.call(r.cells, function (c) { return c.textContent.trim(); }); });
    var series = [];
    m.forEach(function (fila) { var s = fila.length > 2 && sistema(fila[0]); if (s) series.push([s, fila.slice(1)]); });
    if (series.length < 2 && m.length > 2) {                       // orientación vertical
      series = [];
      (m[0] || []).forEach(function (cab, c) {
        var s = sistema(cab); if (s) series.push([s, m.slice(1).map(function (f) { return f[c] || ""; })]);
      });
    }
    var cols = series.map(function (s) { return s[0]; });
    var destaca = columnaDestacada(cols);
    if (destaca < 0) return null;
    // Tiene que ser una tabla de calzado: AR/EU + una fila US / UK, o AR + CM.
    var hayExtranjero = cols.some(function (c) { return /^(US|US W|UK)$/.test(c); });
    var soloAR = cols.indexOf("AR") >= 0 && cols.indexOf("CM") >= 0;
    if (!hayExtranjero && !soloAR) return null;
    var n = Math.min.apply(null, series.map(function (s) { return s[1].length; }));
    var filas = [];
    for (var i = 0; i < n; i++) filas.push(series.map(function (s) { return s[1][i].replace(",", "."); }));
    return { cols: cols, boton: -1, pref: -1, destaca: destaca, filas: filas };   // boton se elige al ver los talles
  }

  // Elige la columna en la que vienen los talles de los botones:
  //   1) la columna habitual de la guía (pref), si coincide con al menos la mitad de los talles;
  //   2) si no, la que más coincida (ej. US antes que US W; AR si el producto ya viene en AR).
  function elegirColumnaBoton(guia, valores) {
    var necesarios = Math.ceil(valores.length / 2);
    function puntaje(c) {
      var n = 0;
      for (var v = 0; v < valores.length; v++) for (var f = 0; f < guia.filas.length; f++) if (guia.filas[f][c] === valores[v]) { n++; break; }
      return n;
    }
    var col = -1;
    if (guia.pref >= 0 && puntaje(guia.pref) >= necesarios) col = guia.pref;
    else {
      var max = 0;
      for (var c = 0; c < guia.cols.length; c++) {
        if (/^CM/.test(guia.cols[c])) continue;
        var p = puntaje(c);
        // en empate se prefiere una columna distinta de AR (así se muestra la equivalencia)
        if (p > max || (p === max && p > 0 && col === guia.destaca && c !== guia.destaca)) { max = p; col = c; }
      }
      if (max < necesarios) col = -1;
    }
    if (col < 0) return null;
    return { cols: guia.cols, boton: col, pref: guia.pref, destaca: guia.destaca, filas: guia.filas };
  }

  function filaDe(guia, valor) {
    for (var f = 0; f < guia.filas.length; f++) if (guia.filas[f][guia.boton] === valor) return guia.filas[f];
    return null;
  }

  /* --- 2. Botones de talle en la ficha --- */
  function aplicarFicha() {
    var pid = window.LS && LS.product && LS.product.id;
    if (!pid) return;
    if (NO_CALZADO.test(LS.product.name || "")) return;            // ropa / accesorios: no se toca
    var base = guiaDe(pid, true);
    if (!base) return;
    var grupos = document.querySelectorAll(".js-product-variants-group:not([data-ar2-listo])");
    for (var g = 0; g < grupos.length; g++) {
      var grupo = grupos[g];
      var label = grupo.querySelector("label.d-block") || grupo.querySelector("label.form-label");
      if (!label || !/TALLE/i.test(label.textContent)) continue;
      var botones = grupo.querySelectorAll(".js-insta-variant .btn-variant-content");
      if (!botones.length) continue;
      var todos = [].map.call(botones, function (b) { return b.getAttribute("data-name"); });
      // "UNICO" (cargado así en algunas Converse) no cuenta para el control y se oculta más abajo.
      var valores = todos.filter(function (v) { return !/^(UNICO|ÚNICO|U)$/i.test(v); });
      if (!valores.length) continue;
      // Solo talles numéricos de calzado (1 a 50). Ropa con S/M/L queda afuera.
      if (valores.some(function (v) {
        var n = parseFloat(v);
        return !/^\d+(\.5)?$/.test(v) || n < 1 || n > 50;
      })) continue;
      var guia = elegirColumnaBoton(base, valores);
      if (!guia) continue;
      // Al menos la mitad de los talles tiene que estar en la guía (si no, la guía no corresponde).
      var encontrados = valores.filter(function (v) { return filaDe(guia, v); }).length;
      if (encontrados < Math.ceil(valores.length / 2)) continue;

      grupo.setAttribute("data-ar2-listo", "1");
      grupo.__arGuia = guia;
      recordar(pid, guia);                                           // para el carrito
      var soloAR = guia.boton === guia.destaca;                      // el producto ya viene en AR
      label.textContent = label.textContent.trim() + " (" + guia.cols[guia.destaca] + ")";   // "TALLE (AR)"
      for (var j = 0; j < botones.length; j++) {
        var sp = botones[j], v = todos[j];
        // "UNICO" en zapatillas (viene de Dragon, siempre sin stock): se oculta, salvo que esté seleccionado.
        if (valores.indexOf(v) < 0) {
          if (!sp.parentNode.classList.contains("selected")) sp.parentNode.style.setProperty("display", "none", "important");
          continue;
        }
        // Ya en AR: el número queda igual, solo se le suma el globito.
        if (soloAR) { sp.parentNode.classList.add("ar2-solo"); continue; }
        var fila = filaDe(guia, v);
        // Talle que no figura en la guía: se aclara el sistema pero no se inventa el AR.
        // El talle original (US, UK…) se ve en el globito.
        sp.innerHTML = fila ? fila[guia.destaca] : '<span class="ar2-otro">' + guia.cols[guia.boton] + " " + v + "</span>";
        sp.parentNode.classList.add("ar2-ok");
      }
    }
  }

  /* --- 3. Carrito lateral: "(NEGRO, 5.5)" -> "(NEGRO, 37 EUR · USA 5.5)" --- */
  function aplicarCarrito() {
    var items = document.querySelectorAll('[data-store^="cart-item-"]');
    for (var i = 0; i < items.length; i++) {
      var pid = items[i].getAttribute("data-store").replace("cart-item-", "");
      var guia = null;
      try { guia = JSON.parse(sessionStorage.getItem("ar_guia_" + pid) || "null"); } catch (e) {}
      if (!guia) {
        var b = guiaDe(pid, false);
        if (b && b.boton < 0 && b.pref >= 0) guia = { cols: b.cols, boton: b.pref, destaca: b.destaca, filas: b.filas };
        else guia = b;
      }
      // Sin guía, o producto que ya viene en AR: el carrito queda igual.
      if (!guia || guia.boton < 0 || guia.boton === guia.destaca) continue;
      var hojas = items[i].querySelectorAll("small, span, p, div");
      for (var h = 0; h < hojas.length; h++) {
        var el = hojas[h];
        if (el.children.length || el.getAttribute("data-ar2-listo")) continue;
        var m = el.textContent.trim().match(/^\((.*)\)$/);
        if (!m) continue;
        var partes = m[1].split(",").map(function (s) { return s.trim(); });
        var fila = filaDe(guia, partes[partes.length - 1]);   // el talle es el último valor
        if (!fila) continue;
        partes[partes.length - 1] = fila[guia.destaca] + " " + guia.cols[guia.destaca] +
                                    " · " + guia.cols[guia.boton] + " " + fila[guia.boton];
        el.textContent = "(" + partes.join(", ") + ")";
        el.setAttribute("data-ar2-listo", "1");
      }
    }
  }

  function aplicar() { pendiente = false; aplicarFicha(); aplicarCarrito(); }
  // Agrupa los cambios de la página: corre como máximo una vez cada 150 ms.
  function programar() { if (!pendiente) { pendiente = true; setTimeout(aplicar, 150); } }

  /* --- 4. Globito al elegir un talle --- */
  function mostrarGlobo(boton, guia) {
    var fila = filaDe(guia, boton.querySelector(".btn-variant-content").getAttribute("data-name"));
    if (!fila) return;
    if (!globo) { globo = document.createElement("div"); globo.className = "ar2-globo"; document.body.appendChild(globo); }
    var otros = "";
    for (var c = 0; c < guia.cols.length; c++) {
      if (c === guia.destaca) continue;
      otros += guia.cols[c] + ": " + fila[c] + "<br>";
    }
    globo.innerHTML =
      '<div class="ar2-globo-main"><span class="ar2-globo-num">' + fila[guia.destaca] + "</span>" +
      '<span class="ar2-globo-lbl">TALLE ' + guia.cols[guia.destaca] + "</span></div>" +
      '<div class="ar2-globo-otros">' + otros + "</div>";
    globo.classList.remove("ar2-visible");
    botonActivo = boton;
    posicionar();
    requestAnimationFrame(function () { posicionar(); globo.classList.add("ar2-visible"); });
  }

  // Arriba del botón, centrado, sin salirse de la pantalla; se recalcula al desplazarse.
  function posicionar() {
    if (!globo || !botonActivo) return;
    if (!document.body.contains(botonActivo)) return ocultarGlobo();
    var r = botonActivo.getBoundingClientRect(), gw = globo.offsetWidth, gh = globo.offsetHeight;
    var centro = r.left + r.width / 2;
    var left = Math.max(8, Math.min(centro - gw / 2, document.documentElement.clientWidth - gw - 8));
    globo.style.left = (left + window.scrollX) + "px";
    globo.style.top = (r.top + window.scrollY - gh - 7) + "px";
    globo.style.setProperty("--ar2-flecha", (centro - left) + "px");
  }

  function ocultarGlobo() { botonActivo = null; if (globo) globo.classList.remove("ar2-visible"); }

  /* --- Arranque --- */
  function iniciar() {
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    // Tiendanube oculta el texto de los botones de variante hasta que aparece la clase "ar-listos"
    // (así no se ve el salto de "5.5" a "38 AR"). Se pone siempre, aunque algo falle.
    try { aplicar(); } finally { document.body.classList.add("ar-listos"); }
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", function (e) {
      var boton = e.target.closest && e.target.closest(".js-insta-variant.ar2-ok, .js-insta-variant.ar2-solo");
      var grupo = boton && boton.closest("[data-ar2-listo]");
      if (grupo && grupo.__arGuia) setTimeout(function () { mostrarGlobo(boton, grupo.__arGuia); }, 30);
      else ocultarGlobo();
    }, true);
    window.addEventListener("scroll", posicionar, { passive: true });
    window.addEventListener("resize", posicionar);
  }

  // Pegado al final del <body>, los botones ya existen: arranca en el acto, sin esperar al resto.
  cargarAsignaciones(function () {
    if (document.body && document.head) iniciar();
    else document.addEventListener("DOMContentLoaded", iniciar);
  });
})();
