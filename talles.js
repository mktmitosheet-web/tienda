/* Talle argentino en botones, globito y carrito, según la guía de talles de cada calzado.
   OJO: este archivo va PEGADO en Tiendanube (Códigos externos, dentro de una etiqueta script) para que
   corra antes de que se vea la página y no haya salto de "3.5" a "36". Si se cambia acá, hay que
   volver a pegarlo allá. No está en ACTIVOS de cargador.js. Si se carga dos veces, la segunda no hace nada. */
(function () {
  if (document.documentElement.hasAttribute("data-ar-talles")) return;
  document.documentElement.setAttribute("data-ar-talles", "1");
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
      filas: "3 35 22|3.5 36 22.5|4 36.5 23|4.5 37 23.5|5 37.5 24|5.5 38 24.5|6 39 24.5|6.5 39.5 25|7 40 25.5|7.5 41 26|8 41.5 26.5|8.5 42 27|9 42.5 27.5|9.5 43 28|10 44 28.5|10.5 44.5 29|11 45 29.5|11.5 46 30|12 46.5 30.5|13 48 31.5" },
    "image-1753979812347-730719800.jpg": { n: "386 ZAPAS CONVERSE MUJER", cols: ["USA", "AR", "CM"],
      filas: "3 34 21|4 35 22|4.5 36 22.5|5 36.5 23|5.5 37 23.5|6 37.5 24|6.5 38 24.5|7 39 25|7.5 39.5 25.5|8 40 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 42.5 28|10.5 43 28.5|11 44 29|11.5 44.5 29.5|12 45 30" },
    "image-1754948145496-681129391.jpg": { n: "464 CONVERSE ZAPAS 4 (35) 11.5 (45)", cols: ["USA", "AR", "CM"],
      filas: "3 34 21|4 35 22|4.5 36 22.5|5.5 37 23.5|6.5 38 24.5|7 39 25|7.5 39.5 25.5|8 40 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 43 28|10.5 43.5 28.5|11 44 29.5|11.5 45 30" },
    "image-1755023526390-421379238.jpg": { n: "467 CONVERSE ZAPAS LIF HI", cols: ["USA", "AR", "CM"],
      filas: "5 35 22|5.5 36 22.5|6 36.5 23|6.5 37 23.5|7 37.5 24|7.5 38 24.5|8 39 24.5|8.5 39.5 25|9 40 25.5|9.5 41 26|10 41.5 26.5|10.5 42 27" },
    "image-1793401944719-252399467.jpg": { n: "7540 zapa converse", cols: ["USA", "AR", "CM"],
      filas: "4 35 22|4.5 36 22.5|5.5 37 23.5|6.5 38 24.5|7 39 25|7.5 39.5 25.5|8 40 26|8.5 41 26.5|9 41.5 27|9.5 42 27.5|10 43 28|10.5 43.5 28.5|11 44 29|11.5 45 30" },
    "image-1794605572353-494045239.png": { n: "7655 converse 5.5 (38)", cols: ["US", "AR", "CM"],
      filas: "3 35 22|3.5 36 22.5|4 36.5 23|4.5 37 23.5|5 37.5 24|5.5 38 24.5|6 39 24.5|6.5 39.5 25|7 40 25.5|7.5 41 26|8 41.5 26.5|8.5 42 27|9 42.5 27.5|9.5 43 28|10 44 28.5|10.5 44.5 29|11 45 29.5|11.5 46 30|12 46.5 30.5|13 48 31.5" },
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
      filas: "6 39 24.5|7 40 25.4|8 41 26.2|9 42 27.1|10 43 27.9|11 44 28.8" },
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
      filas: "35 22|36 22|37 23|38 24|39 25|40 26|41 27|42 28|43 29|44 30" },
    "image-1755274377464-619722056.jpg": { n: "488 ZAPATILLAS RUSTY NIÑO", cols: ["AR", "CM"],
      filas: "27 17.5|28 18|29 19|30 20|31 20.5|32 21.5|33 22|34 22.5" },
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
      filas: "34 23|35 23|36 24|37 24|38 25|39 25|40 26.5|41 26.5|42 28|43 28|44 29|45 29" },

    /* --- Guías por nombre del producto (no son de Pocket; ver POR_MARCA) --- */
    // Havaianas: los botones vienen en talle de Brasil. AR = BR + 1, según la tabla oficial que está en las descripciones.
    // CM "-" = la tabla de niños no trae centímetros (no se muestra).
    "havaianas": { n: "HAVAIANAS", cols: ["BR", "AR", "CM"],
      filas: "23/24 24/25 -|25/26 26/27 -|27/28 28/29 -|29/30 30/31 -|31/32 32/33 -|33/34 34/35 21.1-22.3|35/36 36/37 22.2-23.6|37/38 38/39 23.7-25|39/40 40/41 25.1-26.3|41/42 42/43 26.4-27.6|43/44 44/45 27.7-29|45/46 46/47 29.1-30.3" },
    // Crocs: el nombre del talle ya trae todo ("M8W10 > 39/40 > 255 mm"); las filas se arman solas en guiaCrocs().
    "crocs": { n: "CROCS", cols: ["US", "AR", "CM"], filas: "" }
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
    // Botones de talle todos iguales: 6 por fila en el celular, 50 px de ancho en PC. El elegido, en negro.
    ".js-product-variants-group[data-ar-listo]{display:flex;flex-wrap:wrap;gap:8px}" +
    ".js-product-variants-group[data-ar-listo]>:not(.js-insta-variant){flex:0 0 100%}" +
    ".js-product-variants-group[data-ar-listo]>.js-insta-variant{box-sizing:border-box;flex:0 0 calc((100% - 40px)/6);" +
      "min-width:0!important;height:40px!important;margin:0!important;padding:0!important;display:flex!important;" +
      "align-items:center;justify-content:center;border-radius:6px;font-size:14px;font-weight:600;white-space:nowrap}" +
    ".js-product-variants-group[data-ar-listo]>.js-insta-variant.selected{background:#111!important;border-color:#111!important}" +
    ".js-product-variants-group[data-ar-listo]>.js-insta-variant.selected *{color:#fff!important}" +
    ".js-product-variants-group[data-ar-listo] .ar-otro{font-size:11px}" +
    ".ar-aviso{font-size:12px;line-height:1.4;color:#666}.ar-aviso b{font-weight:700;color:#111}" +
    "@media(min-width:768px){.js-product-variants-group[data-ar-listo]{gap:8px}" +
      ".js-product-variants-group[data-ar-listo]>.js-insta-variant{flex-basis:50px}}" +
    ".ar-globo{position:absolute;z-index:9999;display:flex;align-items:center;gap:8px;background:#111;color:#fff;" +
      "border-radius:6px;padding:6px 9px;box-shadow:0 2px 8px rgba(0,0,0,.25);font-family:inherit;white-space:nowrap;" +
      "pointer-events:none;opacity:0;transform:translateY(3px);transition:opacity .15s,transform .15s}" +
    ".ar-globo.ar-visible{opacity:1;transform:translateY(0)}" +
    ".ar-globo:after{content:'';position:absolute;left:var(--ar-flecha,50%);bottom:-4px;margin-left:-4px;" +
      "border:4px solid transparent;border-bottom:0;border-top-color:#111}" +
    ".ar-globo.ar-sin-flecha:after{display:none}" +
    ".ar-globo.ar-debajo:after{bottom:auto;top:-4px;border:4px solid transparent;border-top:0;border-bottom-color:#111}" +
    ".ar-globo-main{text-align:center;padding-right:8px;border-right:1px solid rgba(255,255,255,.35)}" +
    ".ar-globo-num{display:block;font-size:18px;font-weight:800;line-height:1}" +
    ".ar-globo-lbl{display:block;font-size:9px;font-weight:700;letter-spacing:.3px;margin-top:4px;padding-top:4px;border-top:1px solid rgba(255,255,255,.35)}" +
    ".ar-globo-otros{font-size:12px;line-height:1.4;font-weight:600}";

  // Copia de qué guía tiene cada producto en Pocket (29/12/2026), para no esperar a Pocket en la primera visita.
  // Lo que se cambie en Pocket después se toma igual: esta copia solo se usa hasta que Pocket responde.
  var MAPA = {
    "image-1753979812347-730719800.jpg": "266598256 271605713 273169450 272936382 282767897 282933129 256296655 256296624 206257950 308756458 308756420 340273305 340273296",
    "image-1785421030382-353688180.jpg": "230851736 283476978 283477082 265348553 234202377 285083569 285083268 285083327 285083521 180139325 283474655 226969191 249029112 277230729 237581010 268926643 217155502 236202022 174449134 262120307 174455126 219843702 238774809 260985853 272936293 274787270 283476837 240054756 265575592 164916917 272936367 235072638 219095973 219095837 273169408 273169423 273169467 272936347 225530297 236202131 272761682 299003844 305519025 313547407 321074206 294991282",
    "image-1753979930313-810446921.jpg": "274295850 272073064 283740706 282147086 272072860 273169256 273678380 272072923 282147093 282147148 284254887 272073118 272073196 272073252 272073315 272073359 280141984 272073495 272073611 272073700 272073765 272073840 272073930 283688688 272074078 272074140 272072798 288492195 288492474 288482691 294238813 294238786 294238764 294238741 294238701 294238656 299467292 308042225 308042411 308042306 308042542 308042479 313546396 313546354 325296578 325296709 325296844 325296943 325297048 333002790 333002979 333003240 333003413 333003590 333003724 333003833 335490233 335490191",
    "image-1760472150226-248688496.jpg": "202083619 251325014 272936608 239485004 236407361 272110343 202175861 261785214 233607681 228085990 251336751 251325230 226293337 264183190 219216619 216219149 238749482 172306814 173074347 224783257 267499306 265540717 265748704 271510481 267499333 266732660 251701714 228086152 280143585 220802479 233812979 231706411 231706525 236203986 238148895 238149052 243667911 251701736 273170009 256531215 259412289 276276889 264228760 272076627 272076680 272076741 276835115 259412521 272936576 261785479 276276989 276277060 276277131 259412593 264228871 276277137 168636200 247786967 252335125 241370938 247800163 219370652 247982279 265540827 273170059 261785540 264228834 259246120 259412560 203355374 272385732 278764006 268229281 268229136 242398683 259412434 168635951 247800326 206408171 265540897 286548894 286549041 247383135 288286264 283613394 283614401 259412492 290930855 290930838 289387068 289147341 287235686 293557249 295386372 304950954 304950862 304951096 304951227 305577858 308053352 308053421 308053464 309711116 309710992 309711381 311246281 311246227 311498302 311498268 312891204 312891265 312891349 315466362 315466413 315466331 315466384 315466444 325305444 329318844 329318775 329318686 328084485 329847826 333014485 334582508 334582414 336568499 336568385 336568221 336568124 336568024 336567905 336567802 336567712 338855439 338855249 340273690 340273742 340273775 295383598 367811621 377710436 361995832",
    "image-1754062269561-17988965.jpg": "285078774 285078783 285078789 285078795 285078811 285078818 285078833 259807731 281659165 278762301 281251527 273169136 283070572 268584871 287904331 287907937 287907846 287907865 283435799 236200958 243460168 260303113 257903447 236201194 243460188 292109868 292109893 292109917 292109940 293331241 293331224 293331210 293331195 294961470 294965449 297586149 297586259 297991735 297991761 297991780 297991795 297991835 297991854 305515998 304329232 305516487 308041690 308041772 308041835 308041901 308042091 308042139 308042186 333001691 333001743 333001832 333001914 333002005 333002090 333002170 333002230 333002314 333002402 333002458 340273195 340273205 340273221 340273236 340273245 351535424 346067280 341425469 352305957 355569913 358099322 358099425 374399261 374399177 374399341 374399475 374399407 378491765 379284711 378527795 378527786 380788661",
    "image-1754081931736-443551032.jpg": "279850114 249925804 249925817 249925842 283493375 283493548 157861320 237012690 283491298 279820003 279850325 280130630 283491510 283491514 283492990 283493083 283493135 280130722 282578345 282578366 283491951 280182826 283490727 283490859 283490895 283492606 285279411 285279459 285279491 285279339 285279373 285279211 285279265 285279307 286526798 286526960 279850193 285279124 285279181 279850166 287399572 287913233 287913197 301051138 346067305",
    "image-1754948145496-681129391.jpg": "242396589 272392699 272392725 272392682 272392750 281262944 281263067 264175276 242396578 342759471 367810538 367810446 367810353 367810195 367810277 380789675",
    "image-1755023526390-421379238.jpg": "280215815 359891074 359891106",
    "image-1755029776973-213976035.jpg": "227549355 251344341 254729336 265665582 198024616 213096148 227603798 265665451 265665307 283596650 265665351 265665386 227549325 303269523",
    "image-1755195687974-291661673.jpg": "276276819 276276764 276276862 282147709 288532865",
    "image-1755196771843-783741476.jpg": "276276641 276276158 276276256 276276359 276276414 276276537 276276689 276276718",
    "image-1755199926609-526700583.jpg": "282578573 268228923 272915637 281918090 282578692 287926024 304949781 282578626 287235346 281959174 278222735 278222740 278222750 309707984",
    "image-1755274377464-619722056.jpg": "154026992 260951186 260963569 260951173 304467890 304467828",
    "image-1757350807329-769404730.jpg": "253507399 273170116 251701777 251701679 289147330 256766709 257778229 287235892",
    "image-1755276948101-584081052.jpg": "274508739 274508672",
    "image-1755631178450-356095416.jpg": "274878739 283050836 280142444 254174256 243048486 231700050 225530384 256303704 304949379 304425096 304949353 305575913 378016914",
    "image-1755637390416-497075444.jpg": "264226606 255395593 244629022 264226642 274878530 275317670 283050820 297590454 297590427 299468774 299468782 299468793 303267071 303267022 304464952 244629345 304949254 304949227 304949183 305148840 305148886 305148915 305148954 305575722 313549910 313549940 313549990 315464827 315464912 329843204 335496487 335496417 335496339 335496259 378016879",
    "image-1755637439071-323250330.jpg": "305149073 305527680 275939666 264226891 294254145 294254138 297590397 297590377 305148965 305148998 305149013 305149050 305575767 295304272 313550041 313550127 313550088 315464984 335496644 335496589 335496540 377710211",
    "image-1758559499553-299692301.jpg": "295240439 294996707 294996681 294996608",
    "image-1758563850796-512589595.jpg": "295304533 295304555 297590783 304933572 295304548 295304557",
    "image-1758566923533-58249801.jpg": "292335424 296595986",
    "image-1758648472875-604931365.jpg": "295380988 299867818",
    "image-1758654952267-632943465.jpg": "295304232 295304227 308759598 295304245",
    "image-1758746748699-894421558.jpg": "295304526 295304522 309706808",
    "image-1758810530164-428112645.jpg": "294986400",
    "image-1758810663243-918990663.jpg": "294986317",
    "image-1759419159979-945161496.jpg": "297592764",
    "image-1761052657664-341997448.jpg": "301413637 301413582 305574933",
    "image-1762007597146-805625824.jpg": "304453388 308755152",
    "image-1762530620559-829587161.jpg": "305576160 295305192 252373626 252373439 238148730 295305132 295305123 238148607 238148579",
    "image-1762536129938-110878876.jpg": "304949527 304949495 305576326 305576271 305576222 305576023 305575985 304425796 305528072 217156868 252373486 245480549 238148500 238148474 238148458 256660585 295305036 295305207 244187433 244187625 245480518 245480562 245480687 225530689 305576103 304805369 304531593 295305087 245480717 313550289 313550328 377710299",
    "image-1763813907195-402001035.jpg": "308755476 308755428 308755391 308755330 308755291 308755229 308755207 377708995",
    "image-1763828754508-782353948.jpg": "308760002 308760045 308760078 308760113 308760150 308760206 308760251 308760273",
    "image-1793401944719-252399467.jpg": "377709049 377709100 377709196 377709162",
    "image-1794605572353-494045239.png": "380788738"
  };
  // Guías asignadas en Pocket a una categoría entera: se reconocen por el nombre del producto.
  var POR_NOMBRE = [[/MARTENS/i, "image-1753979239496-539872200.jpg"], [/\bQIX\b/i, "image-1754424328565-581538274.jpg"], [/FREEDAY/i, "image-1760361634200-683865837.jpg"]];

  // Guías que mandan sobre Pocket y sobre la descripción, por nombre o código del producto.
  var POR_MARCA = [[/HAVAIANA|\(HA\d{6}\)/i, "havaianas"], [/CROCS|\(CO\d{6}\)/i, "crocs"]];
  // Guías fijas para un producto puntual (id de producto -> guía), también por encima de Pocket.
  var FIJAS = { "295305172": "image-1762536129938-110878876.jpg" };   // NB041171: la tabla de su descripción no llega al US 13

  // Guías Converse Chuck: se reconocen por su número en Pocket, así se puede cambiar la imagen sin tocar el código.
  var POR_ID = { 387: "image-1785421030382-353688180.jpg", 7655: "image-1794605572353-494045239.png", 470: "image-1755029776973-213976035.jpg", 488: "image-1755274377464-619722056.jpg" };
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
    if (!usable) {
      for (var f in MAPA) MAPA[f].split(" ").forEach(function (id) { guiaPorProducto[id] = f; });
      var pid = window.LS && LS.product && LS.product.id;
      // Producto nuevo que no está en la copia: se espera a Pocket, como mucho 1,5 s.
      if (!pid || guiaPorProducto[pid] || FIJAS[pid] || porMarca(LS.product.name) || porNombre()) usable = true;
      else setTimeout(function () { if (!usable) { usable = true; listo(); } }, 1500);
      if (usable) listo();
    } else { guiaPorProducto = c.m; listo(); }          // sin esperar a Pocket
    if (fresca) return;
    fetch(POCKET_API).then(function (r) { return r.json(); }).then(function (tablas) {
      var m = {};
      tablas.forEach(function (t) {
        var archivo = POR_ID[t.id] || String(t.image_url || "").split("/").pop();
        if (!GUIAS[archivo]) return;                    // solo guías de la lista
        (t.linked_products || []).forEach(function (p) { m[p.value] = archivo; });
      });
      guiaPorProducto = m;                              // si cambió algo en Pocket, rige desde la próxima página
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), m: m })); } catch (e) {}
      if (!usable) { usable = true; listo(); }
    }).catch(function () { if (!usable) { usable = true; listo(); } });     // si Pocket falla, se usa la imagen de la página
  }

  function recordar(productId, g) {
    try { sessionStorage.setItem("ar_guia_" + productId, JSON.stringify({ cols: g.cols, boton: g.boton, pref: g.pref, destaca: g.destaca, filas: g.filas })); } catch (e) {}
  }

  /* Orden de búsqueda de la guía de un producto:
       1) guía Pocket asignada al producto
       2) imagen Pocket que la app insertó en la ficha (guías asignadas por categoría, ej. Dr. Martens)
       3) tabla de talles dentro de la DESCRIPCIÓN del producto
       4) guía leída antes en esta visita (para el carrito)                    */
  function porNombre() {
    var n = (window.LS && LS.product && LS.product.name) || "";
    for (var i = 0; i < POR_NOMBRE.length; i++) if (POR_NOMBRE[i][0].test(n)) return POR_NOMBRE[i][1];
    return null;
  }

  function porMarca(nombre) {
    for (var i = 0; i < POR_MARCA.length; i++) if (POR_MARCA[i][0].test(nombre || "")) return POR_MARCA[i][1];
    return null;
  }

  // Crocs: "C4C5 >  19/21 >  115 - 123 mm" -> ["C4/C5", "19/21", "11.5-12.3"]
  function leerCrocs(v) {
    var m = String(v).match(/^\s*([A-Z0-9\/ ]+?)\s*>\s*(\d+\/\d+)\s*>\s*(\d+)(?:\s*-\s*(\d+))?\s*mm\s*$/i);
    return m && [m[1].replace(/([A-Z]\d+)(?=[A-Z])/gi, "$1/"), m[2], m[3] / 10 + (m[4] ? "-" + m[4] / 10 : "")];
  }
  function guiaCrocs(valores) {
    var filas = valores.map(leerCrocs).filter(Boolean);
    return filas.length ? { cols: GUIAS.crocs.cols, boton: 0, pref: 0, destaca: 1, filas: filas } : null;
  }

  function guiaDe(productId, enFicha) {
    var a = FIJAS[productId] || guiaPorProducto[productId] || (enFicha && porNombre());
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
    var crocs = leerCrocs(valor);
    if (crocs) valor = crocs[0];
    for (var f = 0; f < guia.filas.length; f++) if (guia.filas[f][guia.boton] === valor) return guia.filas[f];
    return null;
  }

  /* --- 2. Botones de talle en la ficha --- */
  function aplicarFicha() {
    var pid = window.LS && LS.product && LS.product.id;
    if (!pid) return;
    var marca = porMarca(LS.product.name), crocs = marca === "crocs";
    // Ropa / accesorios: no se toca. Crocs se reconoce por el formato del talle (una se llama "BLUE JEAN").
    if (!crocs && NO_CALZADO.test(LS.product.name || "")) return;
    var base = crocs ? null : marca ? prepararPocket(marca) : guiaDe(pid, true);
    if (!base && !crocs) return;
    var grupos = document.querySelectorAll(".js-product-variants-group:not([data-ar-listo])");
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
      // Havaianas (35/36) y Crocs tienen su propio formato: ahí alcanza con que estén en su guía.
      if (!marca && valores.some(function (v) {
        var n = parseFloat(v);
        return !/^\d+(\.5)?$/.test(v) || n < 1 || n > 50;
      })) continue;
      var guia = crocs ? guiaCrocs(valores) : elegirColumnaBoton(base, valores);
      if (!guia) continue;
      // Al menos la mitad de los talles tiene que estar en la guía (si no, la guía no corresponde).
      var encontrados = valores.filter(function (v) { return filaDe(guia, v); }).length;
      if (encontrados < Math.ceil(valores.length / 2)) continue;

      grupo.setAttribute("data-ar-listo", "1");
      grupo.__arGuia = guia;
      recordar(pid, guia);                                           // para el carrito
      var soloAR = guia.boton === guia.destaca;                      // el producto ya viene en AR
      label.textContent = label.textContent.trim() + " ";
      var sis = document.createElement("span");                      // "TALLE (Ar)": el diseño pone todo en mayúsculas, acá no
      sis.style.textTransform = "none";
      sis.textContent = "(" + ver(guia.cols[guia.destaca]) + ")";
      label.appendChild(sis);
      for (var j = 0; j < botones.length; j++) {
        var sp = botones[j], v = todos[j];
        // "UNICO" en zapatillas (viene de Dragon, siempre sin stock): se oculta, salvo que esté seleccionado.
        if (valores.indexOf(v) < 0) {
          if (!sp.parentNode.classList.contains("selected")) sp.parentNode.style.setProperty("display", "none", "important");
          continue;
        }
        // Ya en AR: el número queda igual, solo se le suma el globito.
        if (soloAR) { sp.parentNode.classList.add("ar-solo"); continue; }
        var fila = filaDe(guia, v);
        if (!fila && marca) continue;                                // talle mal cargado: queda como está
        // Talle que no figura en la guía: se aclara el sistema pero no se inventa el AR.
        // El talle original (US, UK…) se ve en el globito.
        sp.innerHTML = fila ? fila[guia.destaca] : '<span class="ar-otro">' + ver(guia.cols[guia.boton]) + " " + v + "</span>";
        sp.parentNode.classList.add("ar-ok");
      }
      // Guía en talle europeo: un renglón discreto debajo de los talles, para que no se confunda con el argentino.
      if (/^EU/.test(guia.cols[guia.destaca])) {
        var aviso = document.createElement("div");
        aviso.className = "ar-aviso";
        grupo.appendChild(aviso);
        avisar(grupo, null);
      }
    }
  }

  // Cómo se escribe cada sistema en pantalla: Ar, Cm, Eur (USA, UK y BR quedan como sigla).
  function ver(col) { return /^(AR|CM|EUR?)$/.test(col) ? col.charAt(0) + col.slice(1).toLowerCase() : col; }

  // Texto del aviso de talle europeo: general, o con los cm del talle elegido.
  function avisar(grupo, fila) {
    var aviso = grupo.querySelector(".ar-aviso"), g = grupo.__arGuia;
    if (!aviso) return;
    var cm = fila && fila[g.cols.indexOf("CM")];
    aviso.innerHTML = cm ? "Talle europeo " + fila[g.destaca] + " = pie de <b>" + cm.replace(".", ",") + " cm</b>. Puede variar del argentino."
                         : "Talle europeo, puede variar del argentino. Guiate por los cm.";
  }

  /* --- 3. Carrito lateral: "(NEGRO, 5.5)" -> "(NEGRO, 37 EUR · USA 5.5)" --- */
  function aplicarCarrito() {
    var items = document.querySelectorAll('[data-store^="cart-item-"]');
    for (var i = 0; i < items.length; i++) {
      var pid = items[i].getAttribute("data-store").replace("cart-item-", "");
      var guia = null;
      try { guia = JSON.parse(sessionStorage.getItem("ar_guia_" + pid) || "null"); } catch (e) {}
      var marca = porMarca(items[i].textContent);
      if (marca === "havaianas") { guia = prepararPocket(marca); guia = { cols: guia.cols, boton: 0, destaca: guia.destaca, filas: guia.filas }; }
      else if (!guia && marca !== "crocs") {
        var b = guiaDe(pid, false);
        if (b && b.boton < 0 && b.pref >= 0) guia = { cols: b.cols, boton: b.pref, destaca: b.destaca, filas: b.filas };
        else guia = b;
      }
      if (marca === "crocs") guia = GUIAS.crocs;                     // la fila sale del mismo texto del talle
      // Sin guía, o producto que ya viene en AR: el carrito queda igual.
      else if (!guia || guia.boton < 0 || guia.boton === guia.destaca) continue;
      var hojas = items[i].querySelectorAll("small, span, p, div");
      for (var h = 0; h < hojas.length; h++) {
        var el = hojas[h];
        if (el.children.length || el.getAttribute("data-ar-listo")) continue;
        var m = el.textContent.trim().match(/^\((.*)\)$/);
        if (!m) continue;
        var partes = m[1].split(",").map(function (s) { return s.trim(); });
        var talle = partes[partes.length - 1];                // el talle es el último valor
        var fila = marca === "crocs" ? leerCrocs(talle) : filaDe(guia, talle);
        if (!fila) continue;
        if (marca === "crocs") { partes[partes.length - 1] = fila[1] + " Ar · US " + fila[0]; el.textContent = "(" + partes.join(", ") + ")"; el.setAttribute("data-ar-listo", "1"); continue; }
        partes[partes.length - 1] = fila[guia.destaca] + " " + ver(guia.cols[guia.destaca]) +
                                    " · " + ver(guia.cols[guia.boton]) + " " + fila[guia.boton];
        el.textContent = "(" + partes.join(", ") + ")";
        el.setAttribute("data-ar-listo", "1");
      }
    }
  }

  function aplicar() { pendiente = false; aplicarFicha(); aplicarCarrito(); }
  // Agrupa los cambios de la página: corre como máximo una vez cada 150 ms.
  function programar() { if (!pendiente) { pendiente = true; setTimeout(aplicar, 150); } }

  /* --- 4. Globito: en compu al pasar el cursor por un talle; en celular al tocarlo --- */
  function mostrarGlobo(boton, guia) {
    var fila = filaDe(guia, boton.querySelector(".btn-variant-content").getAttribute("data-name"));
    if (!fila) return ocultarGlobo();
    if (!globo) { globo = document.createElement("div"); globo.className = "ar-globo"; document.body.appendChild(globo); }
    var otros = "";
    for (var c = 0; c < guia.cols.length; c++) {
      if (c === guia.destaca || fila[c] === "-") continue;
      otros += ver(guia.cols[c]) + ": " + fila[c] + "<br>";
    }
    globo.innerHTML =
      '<div class="ar-globo-main"><span class="ar-globo-num">' + fila[guia.destaca] + "</span>" +
      '<span class="ar-globo-lbl">Talle ' + ver(guia.cols[guia.destaca]) + "</span></div>" +
      '<div class="ar-globo-otros">' + otros + "</div>";
    globo.classList.remove("ar-visible");
    botonActivo = boton;
    requestAnimationFrame(function () { posicionar(); });
  }

  // Va pegado al talle, con la flechita: arriba si está en la primera fila, abajo si está en la última
  // (así nunca tapa otro talle). En filas del medio, arriba de todo el grupo. Nunca sobre el botón de comprar.
  // Último recurso (muchos talles y poca pantalla): pegado al talle. Se recalcula al desplazarse.
  function posicionar() {
    if (!globo || !botonActivo) return;
    if (!document.body.contains(botonActivo)) return ocultarGlobo();
    function visible(e) { return e.offsetWidth > 0 && e.offsetHeight > 0; }
    function caja(e) { return e.getBoundingClientRect(); }
    var r = caja(botonActivo), gw = globo.offsetWidth, gh = globo.offsetHeight, aire = 7;
    var cab = document.querySelector(".js-head-main"), arriba = cab ? Math.max(0, caja(cab).bottom) : 0, abajo = window.innerHeight;
    var talles = [].filter.call(botonActivo.parentNode.querySelectorAll(".js-insta-variant"), visible).map(caja);
    var primera = Math.min.apply(null, talles.map(function (c) { return c.top; }));
    var ultima = Math.max.apply(null, talles.map(function (c) { return c.bottom; }));
    var comprar = [].filter.call(document.querySelectorAll(".js-addtocart, .ia-b"), visible).map(caja);
    var centro = r.left + r.width / 2;
    var left = Math.max(8, Math.min(centro - gw / 2, document.documentElement.clientWidth - gw - 8));
    function entra(y) {
      return y >= arriba + 2 && y + gh <= abajo - 2 && !comprar.some(function (c) {
        return left < c.right && left + gw > c.left && y < c.bottom && y + gh > c.top;
      });
    }
    var lugares = [primera - gh - aire, ultima + aire, r.top - gh - aire, r.bottom + aire];
    if (r.top - primera > 2 && ultima - r.bottom < 2) lugares.unshift(ultima + aire);
    var y = lugares[0];
    for (var i = 0; i < lugares.length; i++) if (entra(lugares[i])) { y = lugares[i]; break; }
    globo.style.left = (left + window.scrollX) + "px";
    globo.style.top = (y + window.scrollY) + "px";
    globo.style.setProperty("--ar-flecha", (centro - left) + "px");
    globo.classList.toggle("ar-debajo", y > r.top);
    globo.classList.toggle("ar-sin-flecha", Math.abs(y + gh + aire - r.top) > 2 && Math.abs(y - aire - r.bottom) > 2);
    globo.classList.toggle("ar-visible", r.bottom > arriba && r.top < abajo);   // si el talle sale de la pantalla, se esconde
  }

  function ocultarGlobo() { botonActivo = null; if (globo) globo.classList.remove("ar-visible"); }

  /* --- Arranque --- */
  function iniciar() {
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    // Tiendanube oculta el texto de los botones de variante hasta que aparece la clase "ar-listos"
    // (así no se ve el salto de "5.5" a "38 AR"). Se pone siempre, aunque algo falle.
    try { aplicar(); } finally { document.body.classList.add("ar-listos"); }
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true });
    function talleEn(el) {
      var b = el && el.closest && el.closest(".js-insta-variant.ar-ok, .js-insta-variant.ar-solo");
      return b && (b.closest("[data-ar-listo]") || {}).__arGuia ? b : null;
    }
    // Compu: aparece al pasar el cursor y se va al sacarlo. Recién cuando el mouse se mueve: nunca solo al entrar.
    var movido = false, tactil = false;
    function conCursor(e) {
      var b = talleEn(e.target);
      if (!b) { if (botonActivo) ocultarGlobo(); }
      else if (b !== botonActivo) mostrarGlobo(b, b.closest("[data-ar-listo]").__arGuia);
    }
    document.addEventListener("pointerover", function (e) { if (movido && e.pointerType === "mouse") conCursor(e); }, true);
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && !movido) { movido = true; conCursor(e); }
    }, true);
    document.documentElement.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") ocultarGlobo(); });
    // Celular: aparece al tocar el talle (abajo, en click) y se cierra al tocar afuera. Desplazar la página no lo cierra.
    document.addEventListener("pointerdown", function (e) { tactil = e.pointerType !== "mouse"; }, true);
    document.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse" && !talleEn(e.target)) ocultarGlobo(); }, true);
    document.addEventListener("click", function (e) {
      var boton = talleEn(e.target);
      var grupo = boton && boton.closest("[data-ar-listo]");
      if (grupo) avisar(grupo, filaDe(grupo.__arGuia, boton.querySelector(".btn-variant-content").getAttribute("data-name")));
      if (grupo && tactil) setTimeout(function () { mostrarGlobo(boton, grupo.__arGuia); }, 30);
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
