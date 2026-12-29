/* =====================================================================
   MENÚ NUEVO (Indonesiashop) - computadora y celular, en todas las páginas
   - Usa las categorías que ya vienen de Dragon, tal como están. No crea ni cambia ninguna.
   - Reglas automáticas:
     1. Si una categoría deja de estar en el menú de Tiendanube, su link desaparece también acá.
     2. Si aparece una categoría nueva (no está en CONOCIDAS), se agrega sola en la columna "Más"
        de su sección, o en Promos si es una sección nueva (SALE, CYBER, etc.).
     3. Las categorías de PUEDEN_ESTAR_VACIAS se ocultan cuando no tienen productos.
   - Si algo falla, queda el menú de siempre. Para sacarlo: borrar "menu-nuevo.js" del cargador.
   ===================================================================== */
(function () {
  if (window.__menuNuevo) return;   // por si se carga dos veces
  window.__menuNuevo = true;

  var IMG = "https://mktmitosheet-web.github.io/tienda/img/";
  var H = "/hombre1/", M = "/mujer2/", N = "/nino/", C = "/calzado/", D = "/deporte/", A = "/accesorios/";
  var NUEVO = "?sort_by=created-descending";
  function b(marca) { return "/search/?q=" + encodeURIComponent(marca); }

  /* ---------- Contenido del menú: [texto, dirección] ---------- */
  var MENU = [
    { t: "Hombre", u: H, foto: ["looks-home/remera-escape.jpg", "Remeras 4x3", H + "remeras-ynyro/4x3-uyriu/"], cols: [
      ["Destacados", [["Lo nuevo", H + NUEVO], ["Remeras 4x3", H + "remeras-ynyro/4x3-uyriu/"], ["Active", "/activewear"], ["Ver todo hombre", H]]],
      ["Ropa", [["Remeras", H + "remeras-ynyro/"], ["Remeras oversize", H + "remeras-ynyro/oversize-mgwy4/"], ["Remeras manga larga", H + "remeras-ynyro/mangas-largas-12veo/"], ["Más manga larga", H + "remeras-manga-larga-e6uuv/"],
        ["Chombas", H + "remeras-ynyro/chombas-1bdiz/"], ["Más chombas", H + "chombas-h6r7r/"], ["Musculosas", H + "musculosas-fg3km/"], ["Más musculosas", H + "remeras-ynyro/musculosas-om1xu/"], ["Camisas", H + "camisas/"], ["Buzos", H + "buzos1/"], ["Camperas y abrigos", H + "abrigos/"]]],
      ["Pantalones y baño", [["Bermudas y shorts", H + "pants-short1/bermudas-short/"], ["Jeans", H + "pants-short1/jeans1/"], ["Pantalones", H + "pants-short1/pantalones2/"], ["Cargo", H + "pants-short1/cargo1/"], ["Joggings", H + "pants-short1/jogging-jogger1/"], ["Shorts de baño", H + "trajes-de-bano/shorts-de-bano/"], ["Híbridos", H + "trajes-de-bano/hibridas/"], ["Remeras UV", H + "trajes-de-bano/uv/"]]],
      ["Calzado y accesorios", [["Zapatillas", C + "zapatillas/"], ["Ojotas de hombre", C + "chanclas-ojotas/hombre7/"], ["Gorras", A + "gorras/"], ["Boxers", A + "boxers/"], ["Medias", A + "medias/"], ["Billeteras", A + "billeteras/hombre2/"], ["Mochilas", A + "mochilas/"], ["Riñoneras", A + "rinoneras-bandoleras/"]]]
    ] },
    { t: "Mujer", u: M, foto: ["looks-home/corpino-cedar.jpg", "Trajes de baño", M + "trajes-de-bano-1nrl4/"], cols: [
      ["Destacados", [["Lo nuevo", M + NUEVO], ["Trajes de baño", M + "trajes-de-bano-1nrl4/"], ["Vestidos", M + "vestidos/"], ["Ver todo mujer", M]]],
      ["Ropa", [["Remeras", M + "remeras/mangas-cortas1/"], ["Tops y musculosas", M + "remeras/tops-musculosas/"], ["Manga larga", M + "remeras/mangas-largas-ut2zy/"], ["Camisas", M + "camisas-98yel/"], ["Buzos", M + "buzos-9k5oj/"], ["Camperas y abrigos", M + "abrigos-1mqvf/"]]],
      ["Pantalones y polleras", [["Shorts y bermudas", M + "pants-short/bermudas-short1/"], ["Polleras", M + "pants-short/polleras/"], ["Jeans", M + "pants-short/jeans/"], ["Todos los pantalones", M + "pants-short/"]]],
      ["Calzado y accesorios", [["Zapatillas", C + "zapatillas/"], ["Ojotas de mujer", C + "chanclas-ojotas/mujer5/"], ["Borcegos", C + "borcegos/"], ["Carteras", A + "carteras/"], ["Mochilas", A + "mochilas/"], ["Gorras", A + "gorras/"], ["Medias", A + "medias/"]]]
    ] },
    { t: "Niños", u: N, foto: ["promos/remeras-kids.jpg", "Remeras 4x3 kids", N + "remeras2/4x3-1jj08/"], cols: [
      ["Destacados", [["Lo nuevo", N + NUEVO], ["Remeras 4x3", N + "remeras2/4x3-1jj08/"], ["Ver todo niños", N]]],
      ["Ropa", [["Remeras", N + "remeras2/"], ["Manga larga", N + "remeras2/mangas-largas-13mon/"], ["Musculosas", N + "musculosas-1ewc2/"], ["Más musculosas", N + "remeras2/musculosas-pvdjx/"], ["Shorts y pantalones", N + "pants-short2/"], ["Trajes de baño", N + "trajes-de-bano1/"], ["Buzos", N + "buzos-1gnv4/"], ["Abrigos", N + "abrigos-34sym/"]]],
      ["Calzado", [["Zapatillas de niño", C + "zapatillas-de-nino/"], ["Ojotas de niño", C + "chanclas-ojotas/nino5/"], ["Crocs", C + "crocs/"]]],
      ["Para jugar", [["Monopatines", D + "rodados/monopatines/"], ["Rollers", D + "rodados/roller-patines/"], ["Skates completos", D + "skate/skate-completos/"], ["Tech Deck", D + "patinetas-juguetes/fingerboards-tech-deck/"], ["Cartucheras", A + "cartucheras/"]]]
    ] },
    { t: "Calzado", u: C, foto: ["looks-home/zapatillas-old-skool.jpg", "Zapatillas Vans", C + "zapatillas/vans2/"], cols: [
      ["Destacados", [["Lo nuevo", C + NUEVO], ["Zapatillas", C + "zapatillas/"], ["Zapatillas de niño", C + "zapatillas-de-nino/"], ["Ver todo calzado", C]]],
      ["Zapatillas por marca", [["Converse", C + "zapatillas/converse1/"], ["Vans", C + "zapatillas/vans2/"], ["Adidas", C + "zapatillas/adidas1/"], ["47 Street", C + "zapatillas/47-street2/"], ["Freeday", C + "zapatillas/freeday1/"], ["Captain Fin", C + "zapatillas/captain-fin-z5zh3/"], ["New Balance", C + "zapatillas/new-balance-1oow0/"], ["Lacoste", C + "zapatillas/lacoste-1p5l7/"], ["Reef", C + "zapatillas/reef/"], ["Todas las marcas", C + "zapatillas/"]]],
      ["Ojotas y chanclas", [["Hombre", C + "chanclas-ojotas/hombre7/"], ["Mujer", C + "chanclas-ojotas/mujer5/"], ["Niños", C + "chanclas-ojotas/nino5/"]]],
      ["Más calzado", [["Crocs", C + "crocs/"], ["Borcegos", C + "borcegos/"], ["Dr. Martens", C + "borcegos/dr-martens1/"], ["Limpieza y cordones", C + "limpiador-shoter/"]]]
    ] },
    { t: "Marcas", logos: [
      ["Captain Fin", b("captain fin"), "logo-captain-fin.png"], ["Zimith", b("zimith"), "logo-zimith.png"], ["Vans", b("vans"), "logo-vans.png"], ["Rusty", b("rusty"), "logo-rusty.png"], ["Reef", b("reef"), "logo-reef.png"],
      ["Converse", b("converse"), "logo-converse.svg"], ["Adidas", b("adidas"), "logo-adidas.svg"], ["Billabong", b("billabong"), "logo-billabong.png"], ["Lacoste", b("lacoste"), "logo-lacoste.png"], ["47 Street", b("47 street"), "logo-47-street.png"], ["Freeday", b("freeday"), "logo-freeday.png"], ["Vulk", b("vulk"), "logo-vulk.svg"], ["Element", b("element"), "logo-element.png"], ["Crocs", b("crocs"), "logo-crocs.png"], ["Havaianas", b("havaianas"), "logo-havaianas.png"], ["Stark", b("stark"), "logo-stark.png"]
    ] },
    { t: "Active", u: "/activewear" },
    { t: "Accesorios", u: A, cols: [
      ["Para llevar", [["Mochilas", A + "mochilas/"], ["Riñoneras y bandoleras", A + "rinoneras-bandoleras/"], ["Carteras", A + "carteras/"], ["Bolsos y valijas", A + "bolsos-valijas/"], ["Cartucheras", A + "cartucheras/"]]],
      ["Cabeza", [["Gorras", A + "gorras/"], ["Gorros y cuellitos", A + "gorros-cuellitos/"], ["Pilusos", A + "pilusos/"]]],
      ["Básicos", [["Medias", A + "medias/"], ["Boxers", A + "boxers/"], ["Cintos y pañuelos", A + "cintos-panuelos/"]]],
      ["Billeteras y relojes", [["Billeteras de hombre", A + "billeteras/hombre2/"], ["Billeteras de mujer", A + "billeteras/mujer/"], ["Relojes", A + "reloj/"], ["Ver todo accesorios", A]]]
    ] },
    { t: "Deportes", u: D, cols: [
      ["Skate", [["Skates completos", D + "skate/skate-completos/"], ["Tablas y lijas", D + "skate/tabla-lijas/"], ["Trucks y ruedas", D + "skate/trucks-ruedas/"], ["Longboard", D + "rodados/longboard/"], ["Waveboards", D + "patinetas-juguetes/waveboards/"], ["Protecciones", D + "protecciones/"]]],
      ["Surf", [["Quillas", D + "surf/quillas/"], ["Trajes de neoprene", D + "surf/traje-de-neoprene/"], ["Paddle surf", D + "surf/paddle-surf/"]]],
      ["Rodados", [["Monopatines", D + "rodados/monopatines/"], ["Rollers y patines", D + "rodados/roller-patines/"], ["Bicicletas", D + "rodados/bicicletas/"], ["Triciclos", D + "rodados/triciclos/"]]],
      ["Nieve y tecnología", [["Snow", D + "snow/"], ["Térmicas", D + "snow/termicas-ch906/"], ["Accesorios GoPro", D + "tecnologia/accesorios-gopro/"], ["Ver todo deportes", D]]]
    ] },
    { t: "Promos", promo: true, foto: ["promos/boxers.jpg", "Boxers 5x4", A + "boxers/5x4-vtunw/"], cols: [
      ["Llevá más, pagá menos", [["Remeras 4x3 hombre", H + "remeras-ynyro/4x3-uyriu/"], ["Remeras 4x3 niños", N + "remeras2/4x3-1jj08/"], ["Boxers 5x4", A + "boxers/5x4-vtunw/"]]],
      ["Pagos y envíos", [["Formas de pago", "/formas-de-pago/"], ["Envíos", "/politicadeenvios/"]]]
    ] }
  ];
  var AYUDA = [["Sucursales", "/nuestrassucursales/"], ["Cambios", "/politica-de-devolucion/"], ["Preguntas frecuentes", "/preguntasfrecuentes/"], ["Mi cuenta", "/account/login/"]];

  // Copias repetidas de una misma categoría y promos: se ocultan solas cuando quedan sin productos
  var PUEDEN_ESTAR_VACIAS = [H + "chombas-h6r7r/", H + "remeras-manga-larga-e6uuv/", H + "remeras-ynyro/musculosas-om1xu/", H + "remeras-ynyro/chombas-1bdiz/", H + "musculosas-fg3km/", N + "remeras2/musculosas-pvdjx/", N + "musculosas-1ewc2/", A + "boxers/5x4-vtunw/"];
  // Categorías que ya existían el 29/12/2026 y no se muestran a propósito (se llega desde "Ver todo" o están vacías)
  var CONOCIDAS = [C + "zapatillas/rusty1/", C + "zapatillas/amerika-sb-dqxx5/", C + "zapatillas/le-coq-nn06a/", C + "zapatillas/qix-zu79t/", C + "zapatillas/vision-street-wear-1vet9/", C + "chanclas-ojotas/",
    H + "remeras-ynyro/estandar-14y1t/", H + "remeras-ynyro/boxy-oqk4s/", H + "pants-short1/", H + "buzos1/base1/", H + "buzos1/canguro/", H + "buzos1/con-cierre/", H + "buzos1/polar/", H + "buzos1/polar-cow5v/", H + "camisas/mangas-largas2/", H + "camisas/mangas-cortas3/",
    H + "abrigos/camperas1/", H + "abrigos/livianos/", H + "abrigos/nieve-11aso/", H + "abrigos/chalecos-1u2x7/", H + "trajes-de-bano/", H + "trajes-de-bano/hibridas/1-kt39e/",
    M + "remeras/", M + "pants-short/pantalones/", M + "pants-short/cargo/", M + "pants-short/jogging-jogger/", M + "buzos-9k5oj/base-12mdk/", M + "buzos-9k5oj/canguro-snzm6/", M + "buzos-9k5oj/con-cierre-1a7y4/", M + "abrigos-1mqvf/camperas-5gxy2/",
    M + "trajes-de-bano-1nrl4/bikinis-1uxfl/", M + "trajes-de-bano-1nrl4/corpinos-1fsar/", M + "trajes-de-bano-1nrl4/corpinos-1fsar/1-5o2ms/", M + "trajes-de-bano-1nrl4/bombachas-un0et/", M + "trajes-de-bano-1nrl4/enterizas-1m9qv/",
    N + "remeras2/mangas-cortas-xa09w/", N + "trajes-de-bano1/uv-1nxfk/", N + "buzos-1gnv4/base-qmdeq/", N + "buzos-1gnv4/canguro-oxcyo/", N + "buzos-1gnv4/con-cierre-1lldb/",
    D + "patinetas-juguetes/", D + "patinetas-juguetes/promo-auxiliar-1f3mb/", D + "skate/", D + "surf/", D + "rodados/", D + "tecnologia/", D + "snow/guantes-bufandas/", A + "billeteras/"];

  /* ---------- No hace falta tocar nada de acá para abajo ---------- */
  var CSS =
    ".mn-si .js-desktop-nav-col>.nav-desktop,.mn-si .js-desktop-nav-col>[class*=arrow],.mn-si #nav-hamburger .nav-primary>.nav-list{display:none!important}" +
    ".mn a,.mn button{font-family:var(--body-font,Gabarito,sans-serif);text-decoration:none}" +
    ".mn-barra{display:flex;flex-wrap:nowrap;justify-content:center;gap:clamp(10px,1.7vw,30px);margin:0;padding:0;list-style:none}" +
    ".mn-barra a,.mn-barra button{display:block;background:none;border:0;border-bottom:3px solid transparent;color:#fff;font-size:clamp(14px,1.15vw,16px);line-height:1;padding:14px 0 11px;white-space:nowrap;cursor:pointer}" +
    ".mn-barra [aria-expanded=true],.mn-barra a:hover{border-color:#e3061b;color:#fff}.mn-barra .mn-promo{color:#ff5a66;font-weight:700}" +
    ".mn-panel{position:absolute;left:0;right:0;top:100%;background:#fff;color:#111;box-shadow:0 18px 30px rgba(0,0,0,.18);max-height:calc(100vh - 130px);overflow:auto;display:none}.mn-panel.mn-ver{display:block}" +
    ".mn-int{max-width:1280px;margin:0 auto;padding:30px 40px 36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:32px}" +
    ".mn-col b{display:block;font:700 17px/1.2 var(--heading-font,Roboto,sans-serif);margin-bottom:10px;color:#111}.mn-col a{display:block;padding:6px 0;font-size:15px;line-height:1.3;color:#111}.mn-col a:hover,.mn-col a:focus{color:#c80416;text-decoration:underline}" +
    ".mn-foto{display:block;background:#f1f1f1;align-self:start;max-width:230px}.mn-foto img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}.mn-foto span{display:block;background:#111;color:#fff;font-weight:700;font-size:15px;padding:10px 12px}" +
    ".mn-logos{grid-template-columns:repeat(8,minmax(0,1fr));gap:12px}.mn-logos a{display:flex;align-items:center;justify-content:center;height:92px;padding:12px;border:1px solid #d5d5d5;color:#111;font-weight:700;font-size:16px;text-align:center;line-height:1.15}.mn-logos a:hover{border-color:#111}.mn-logos img{max-width:100%;max-height:52px;object-fit:contain}.mn-logos img[alt=Vulk],.mn-logos img[alt=Vans]{max-width:78%}" +
    "@media(max-width:1150px){.mn-logos{grid-template-columns:repeat(4,minmax(0,1fr))}.mn-barra{gap:12px}.mn-int{padding:24px}}" +
    ".mn-cel form{display:flex;border:1px solid #bbb;margin:0 0 10px}.mn-cel input{flex:1;min-width:0;border:0;background:#fff;color:#111;height:46px;padding:0 14px;font:400 16px var(--body-font,Gabarito,sans-serif)}.mn-cel form button{border:0;background:#111;color:#fff;padding:0 16px;font-size:15px}" +
    ".mn-cel .mn-it{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:48px;padding:10px 0;border:0;border-bottom:1px solid #e6e6e6;background:none;color:#111;font-size:17px;font-weight:600;text-align:left;line-height:1.25}.mn-cel .mn-it.mn-promo{color:#c80416}.mn-cel .mn-it i{font-style:normal;font-size:22px;line-height:1}" +
    ".mn-cel .mn-volver{font-weight:400;font-size:15px}.mn-cel .mn-int{padding:16px 0;gap:22px;grid-template-columns:repeat(2,minmax(0,1fr))}.mn-cel .mn-col a{padding:9px 0;font-size:16px}.mn-cel .mn-logos a{height:80px}.mn-cel .mn-foto{display:none}" +
    ".mn-ayuda{display:flex;flex-wrap:wrap;gap:4px 20px;padding:18px 0}.mn-ayuda a{color:#111;font-size:15px;padding:8px 0;text-decoration:underline}";

  function ruta(u) { try { return new URL(u, location.href).pathname.replace(/\/?$/, "/"); } catch (e) { return ""; } }
  function el(tag, clase, texto) { var e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; }
  function link(texto, url, clase) { var a = el("a", clase, texto); a.href = url; return a; }
  function esCategoria(p) { return /^\/(hombre1|mujer2|nino|calzado|deporte|accesorios)\//.test(p); }
  function titulo(t) { t = t.replace(/\s+/g, " ").trim().toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); }

  function iniciar() {
    var col = document.querySelector("header .js-desktop-nav-col"), viejo = col && col.querySelector(".js-nav-desktop-list");
    var cel = document.querySelector("#nav-hamburger .nav-primary"), cabeza = document.querySelector("header.js-head-main");
    if (!viejo || !cel || !cabeza) return;   // cambió la plantilla: queda el menú de siempre

    /* Reglas 1 y 2: comparar con el menú de Tiendanube */
    var actuales = {};
    viejo.querySelectorAll("a[href]").forEach(function (a) { var p = ruta(a.href); if (p && p !== "/" && a.host === location.host) actuales[p] = a.textContent; });
    var usadas = { "/activewear/": 1 };
    CONOCIDAS.forEach(function (p) { usadas[p] = 1; });
    MENU.forEach(function (s) {
      if (s.u) usadas[ruta(s.u)] = 1;
      (s.cols || []).forEach(function (c) {
        c[1] = c[1].filter(function (l) { var p = ruta(l[1]); usadas[p] = 1; return !esCategoria(p) || actuales[p]; });
      });
      if (s.cols) s.cols = s.cols.filter(function (c) { return c[1].length; });
      if (s.foto && !actuales[ruta(s.foto[2])]) s.foto = null;
    });
    Object.keys(actuales).forEach(function (p) {
      if (usadas[p]) return;
      var sec = MENU.filter(function (s) { return s.cols && s.u && p.indexOf(s.u) === 0; })[0] || MENU[MENU.length - 1];
      var mas = sec.cols.filter(function (c) { return c[0] === "Más"; })[0];
      if (!mas) sec.cols.push(mas = ["Más", []]);
      mas[1].push([titulo(actuales[p]), p]);
    });

    function contenido(s) {
      var g = el("div", "mn-int" + (s.logos ? " mn-logos" : ""));
      if (s.logos) s.logos.forEach(function (l) {
        var a = link(l[2] ? "" : l[0], l[1]);
        if (l[2]) { var i = el("img"); i.src = IMG + "looks-home/" + l[2]; i.alt = l[0]; i.onerror = function () { a.textContent = l[0]; }; a.appendChild(i); }
        g.appendChild(a);
      });
      else {
        s.cols.forEach(function (c) { var d = el("div", "mn-col"); d.appendChild(el("b", "", c[0])); c[1].forEach(function (l) { d.appendChild(link(l[0], l[1])); }); g.appendChild(d); });
        if (s.foto) { var f = link("", s.foto[2], "mn-foto"), im = el("img"); im.src = IMG + s.foto[0]; im.alt = ""; im.onerror = function () { f.remove(); }; f.appendChild(im); f.appendChild(el("span", "", s.foto[1])); g.appendChild(f); }
      }
      return g;
    }

    /* Regla 3: ocultar las que quedaron sin productos. Consulta poco a propósito (la tienda frena los pedidos
       en ráfaga): de a una, solo las de la sección abierta, y guarda la respuesta 24 horas en el navegador. */
    var DIA = 864e5, visto = {}, enCurso = false;
    try { visto = JSON.parse(localStorage.getItem("mnVacias")) || {}; } catch (e) {}
    function ocultarVacias() {
      document.querySelectorAll(".mn-col a,.mn-foto").forEach(function (a) { var v = visto[ruta(a.href)]; if (v && v[0]) { var c = a.closest(".mn-col"); a.remove(); if (c && !c.querySelector("a")) c.remove(); } });
    }
    function revisarVacias() {
      ocultarVacias();
      if (enCurso) return;
      var faltan = [];
      document.querySelectorAll(".mn-col a").forEach(function (a) { var p = ruta(a.href), v = visto[p]; if (PUEDEN_ESTAR_VACIAS.indexOf(p) >= 0 && faltan.indexOf(p) < 0 && !(v && Date.now() - v[1] < DIA)) faltan.push(p); });
      if (!faltan.length) return;
      enCurso = true;
      (function otra() {
        var p = faltan.shift();
        if (!p) { enCurso = false; try { localStorage.setItem("mnVacias", JSON.stringify(visto)); } catch (e) {} return ocultarVacias(); }
        fetch(p).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
          visto[p] = [/js-product-table|data-store="category-grid/.test(h) ? 0 : 1, Date.now()];
          setTimeout(otra, 400);
        }).catch(function () { faltan = []; otra(); });   // ante cualquier error no se insiste
      })();
    }

    var st = el("style"); st.textContent = CSS; document.head.appendChild(st);

    /* Computadora */
    var nav = el("nav", "mn"), ul = el("ul", "mn-barra"), panel = el("div", "mn mn-panel"), abierto = null, espera, zAntes = "";
    nav.setAttribute("aria-label", "Menú principal"); panel.id = "mn-panel";
    function cerrar() { clearTimeout(espera); if (!abierto) return; abierto.setAttribute("aria-expanded", "false"); abierto = null; panel.classList.remove("mn-ver"); cabeza.style.zIndex = zAntes; }
    function abrir(s, bt) {
      clearTimeout(espera); if (abierto === bt) return;
      if (abierto) abierto.setAttribute("aria-expanded", "false"); else { zAntes = cabeza.style.zIndex; cabeza.style.zIndex = "100000"; }   // por encima de los Reyes Magos
      abierto = bt; bt.setAttribute("aria-expanded", "true");
      panel.textContent = ""; panel.appendChild(contenido(s)); panel.classList.add("mn-ver"); panel.scrollTop = 0; revisarVacias();
    }
    function luego(f, ms) { clearTimeout(espera); espera = setTimeout(f, ms); }
    MENU.forEach(function (s) {
      var li = el("li"), con = !!(s.cols || s.logos), bt = s.u ? link(s.t, s.u) : el("button", "", s.t);
      if (!s.u) bt.type = "button";
      if (s.promo) bt.className = "mn-promo";
      if (con) {
        bt.setAttribute("aria-expanded", "false"); bt.setAttribute("aria-controls", "mn-panel");
        var tactil = false;
        bt.addEventListener("pointerdown", function (e) { tactil = e.pointerType !== "mouse"; });
        bt.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") luego(function () { abrir(s, bt); }, abierto ? 60 : 130); });
        bt.addEventListener("click", function (e) { if (!s.u || (tactil && abierto !== bt)) { e.preventDefault(); if (!s.u && tactil && abierto === bt) cerrar(); else abrir(s, bt); } });
        bt.addEventListener("keydown", function (e) { if (e.key === "ArrowDown") { e.preventDefault(); abrir(s, bt); var p = panel.querySelector("a"); if (p) p.focus(); } });
      } else bt.addEventListener("pointerenter", function () { luego(cerrar, 60); });
      li.appendChild(bt); ul.appendChild(li);
    });
    nav.appendChild(ul); col.appendChild(nav); cabeza.appendChild(panel);
    [nav, panel].forEach(function (z) { z.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") luego(cerrar, 220); }); });
    panel.addEventListener("pointerenter", function () { clearTimeout(espera); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && abierto) { var x = abierto; cerrar(); x.focus(); } });
    document.addEventListener("pointerdown", function (e) { if (abierto && !nav.contains(e.target) && !panel.contains(e.target)) cerrar(); });
    panel.addEventListener("focusout", function (e) { if (e.relatedTarget && !panel.contains(e.relatedTarget) && !nav.contains(e.relatedTarget)) cerrar(); });

    /* Celular */
    var caja = el("div", "mn mn-cel"); cel.appendChild(caja);
    function inicioCel() {
      caja.textContent = "";
      var f = el("form"), q = el("input"), k = el("button", "", "Buscar");
      f.action = "/search/"; f.method = "get"; q.type = "search"; q.name = "q"; q.placeholder = "¿Qué estás buscando?"; q.setAttribute("aria-label", "Buscar productos"); k.type = "submit";
      f.addEventListener("submit", function (e) { if (!q.value.trim()) e.preventDefault(); });
      f.appendChild(q); f.appendChild(k); caja.appendChild(f);
      MENU.slice(-1).concat(MENU.slice(0, -1)).forEach(function (s) {
        var con = !!(s.cols || s.logos), it = con ? el("button", "mn-it") : link("", s.u, "mn-it");
        if (con) it.type = "button";
        if (s.promo) it.className += " mn-promo";
        it.appendChild(el("span", "", s.t)); if (con) { it.appendChild(el("i", "", "›")); it.addEventListener("click", function () { seccionCel(s); }); }
        caja.appendChild(it);
      });
      var ay = el("div", "mn-ayuda"); AYUDA.forEach(function (l) { ay.appendChild(link(l[0], l[1])); }); caja.appendChild(ay);
    }
    function seccionCel(s) {
      caja.textContent = "";
      var v = el("button", "mn-it mn-volver", "‹ Volver"); v.type = "button"; v.addEventListener("click", inicioCel); caja.appendChild(v);
      if (s.u) caja.appendChild(link("Ver todo en " + s.t, s.u, "mn-it")); else caja.appendChild(el("div", "mn-it", s.t));
      caja.appendChild(contenido(s)); revisarVacias();
      var sc = caja.closest(".modal-scrollable-area,.modal"); if (sc) sc.scrollTop = 0; v.focus({ preventScroll: true });
    }
    inicioCel();
    document.documentElement.classList.add("mn-si");   // recién acá se oculta el menú anterior
  }

  function seguro() { try { iniciar(); } catch (e) { document.documentElement.classList.remove("mn-si"); document.querySelectorAll(".mn").forEach(function (x) { x.remove(); }); if (window.console) console.warn("[tienda] menu-nuevo:", e); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", seguro); else seguro();
})();
