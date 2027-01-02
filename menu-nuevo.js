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

  var ABAJO = true;   // la columna va debajo de la anterior, con su propio título
  /* ---------- Contenido del menú: [texto, dirección] ---------- */
  var MENU = [
    // Orden de temporada: verano al lado de Destacados; lo de abrigo, al final de cada columna
    { t: "Calzado", u: C, foto: ["", "Ojotas de hombre", C + "chanclas-ojotas/hombre7/"], cols: [
      ["Destacados", [["Lo nuevo", C + NUEVO], ["Ver todo calzado", C]]],
      ["Zapatillas por marca", [["Vans", C + "zapatillas/vans2/"], ["Converse", C + "zapatillas/converse1/"], ["Adidas", C + "zapatillas/adidas1/"], ["47 Street", C + "zapatillas/47-street2/"], ["Freeday", C + "zapatillas/freeday1/"], ["Captain Fin", C + "zapatillas/captain-fin-z5zh3/"], ["New Balance", C + "zapatillas/new-balance-1oow0/"], ["Lacoste", C + "zapatillas/lacoste-1p5l7/"], ["Reef", C + "zapatillas/reef/"]]],
      ["Ojotas y chanclas", [["Hombre", C + "chanclas-ojotas/hombre7/"], ["Mujer", C + "chanclas-ojotas/mujer5/"], ["Niños", C + "chanclas-ojotas/nino5/"], ["Crocs", C + "crocs/"]]],
      ["Zapatillas", [["Todas las zapatillas", C + "zapatillas/"], ["Zapatillas de niño", C + "zapatillas-de-nino/"]]],
      ["Borcegos", [["Dr. Martens", C + "borcegos/dr-martens1/"], ["Todos los borcegos", C + "borcegos/"]], ABAJO],
      ["Cuidado", [["Limpieza y cordones", C + "limpiador-shoter/"]], ABAJO]
    ] },
    { t: "Hombre", u: H, foto: ["", "Boardshorts", H + "trajes-de-bano/shorts-de-bano/"], cols: [
      ["Destacados", [["Lo nuevo", H + NUEVO], ["Remeras 4x3", H + "remeras-ynyro/4x3-uyriu/"], ["Active", "/activewear"], ["Ver todo hombre", H]]],
      ["Verano", [["Boardshorts", H + "trajes-de-bano/shorts-de-bano/"], ["Híbridos", H + "trajes-de-bano/hibridas/"], ["Bermudas y shorts", H + "pants-short1/bermudas-short/"], ["Musculosas", H + "musculosas-fg3km/"], ["Remeras UV", H + "trajes-de-bano/uv/"], ["Ojotas", C + "chanclas-ojotas/hombre7/"]]],
      ["Remeras", [["Estándar", H + "remeras-ynyro/estandar-14y1t/"], ["Oversize", H + "remeras-ynyro/oversize-mgwy4/"], ["Boxy", H + "remeras-ynyro/boxy-oqk4s/"], ["Chombas", H + "remeras-ynyro/chombas-1bdiz/"], ["Manga larga", H + "remeras-ynyro/mangas-largas-12veo/"], ["Todas las remeras", H + "remeras-ynyro/"]]],
      ["Indumentaria", [["Camisas", H + "camisas/"], ["Jeans", H + "pants-short1/jeans1/"], ["Pantalones", H + "pants-short1/pantalones2/"], ["Cargo", H + "pants-short1/cargo1/"], ["Joggings", H + "pants-short1/jogging-jogger1/"], ["Buzos", H + "buzos1/"], ["Camperas y abrigos", H + "abrigos/"]]],
      ["Calzado", [["Zapatillas", C + "zapatillas/"], ["Borcegos", C + "borcegos/"]]],
      ["Accesorios", [["Gorras", A + "gorras/"], ["Riñoneras", A + "rinoneras-bandoleras/"], ["Mochilas", A + "mochilas/"], ["Billeteras", A + "billeteras/hombre2/"], ["Boxers", A + "boxers/"], ["Medias", A + "medias/"]], ABAJO]
    ] },
    { t: "Mujer", u: M, foto: ["looks-home/corpino-cedar.jpg", "Trajes de baño", M + "trajes-de-bano-1nrl4/"], cols: [
      ["Destacados", [["Lo nuevo", M + NUEVO], ["Ver todo mujer", M]]],
      ["Verano", [["Trajes de baño", M + "trajes-de-bano-1nrl4/"], ["Vestidos", M + "vestidos/"], ["Tops y musculosas", M + "remeras/tops-musculosas/"], ["Shorts y bermudas", M + "pants-short/bermudas-short1/"], ["Polleras", M + "pants-short/polleras/"], ["Ojotas", C + "chanclas-ojotas/mujer5/"]]],
      ["Indumentaria", [["Remeras", M + "remeras/mangas-cortas1/"], ["Camisas", M + "camisas-98yel/"], ["Jeans", M + "pants-short/jeans/"], ["Todos los pantalones", M + "pants-short/"], ["Manga larga", M + "remeras/mangas-largas-ut2zy/"], ["Buzos", M + "buzos-9k5oj/"], ["Camperas y abrigos", M + "abrigos-1mqvf/"]]],
      ["Calzado", [["Zapatillas", C + "zapatillas/"], ["Borcegos", C + "borcegos/"]]],
      ["Accesorios", [["Carteras", A + "carteras/"], ["Gorras", A + "gorras/"], ["Mochilas", A + "mochilas/"], ["Medias", A + "medias/"]]]
    ] },
    { t: "Niños", u: N, foto: ["", "Trajes de baño", N + "trajes-de-bano1/"], cols: [
      ["Destacados", [["Lo nuevo", N + NUEVO], ["Remeras 4x3", N + "remeras2/4x3-1jj08/"], ["Ver todo niños", N]]],
      ["Verano", [["Trajes de baño", N + "trajes-de-bano1/"], ["Remeras UV", N + "trajes-de-bano1/uv-1nxfk/"], ["Musculosas", N + "musculosas-1ewc2/"], ["Ojotas", C + "chanclas-ojotas/nino5/"], ["Crocs", C + "crocs/"]]],
      ["Indumentaria", [["Remeras", N + "remeras2/"], ["Shorts y pantalones", N + "pants-short2/"], ["Manga larga", N + "remeras2/mangas-largas-13mon/"], ["Buzos", N + "buzos-1gnv4/"], ["Abrigos", N + "abrigos-34sym/"]]],
      ["Calzado", [["Zapatillas de niño", C + "zapatillas-de-nino/"]]],
      ["Para jugar", [["Monopatines", D + "rodados/monopatines/"], ["Rollers", D + "rodados/roller-patines/"], ["Skates completos", D + "skate/skate-completos/"], ["Tech Deck", D + "patinetas-juguetes/fingerboards-tech-deck/"], ["Cartucheras", A + "cartucheras/"]]]
    ] },
    // Active destacado: botón blanco en la barra, panel negro con los looks y portada en el celular
    { t: "Active", u: "/activewear", active: true, looks: [["Running", "running.jpg"], ["Pádel", "padel.jpg"], ["Playa", "playa.jpg"], ["Training", "training.jpg"], ["Urbano", "urbano.jpg"]] },
    { t: "Marcas", logos: [
      ["Captain Fin", "/captain-fin1", "logo-captain-fin.png"], ["Zimith", "/zimith", "logo-zimith.png"], ["Vans", b("vans"), "logo-vans.png"], ["Rusty", b("rusty"), "logo-rusty.png"], ["Reef", b("reef"), "logo-reef.png"],
      ["Converse", b("converse"), "logo-converse.svg"], ["Adidas", b("adidas"), "logo-adidas.svg"], ["Billabong", b("billabong"), "logo-billabong.png"], ["Lacoste", b("lacoste"), "logo-lacoste.png"], ["47 Street", b("47 street"), "logo-47-street.png"], ["Freeday", b("freeday"), "logo-freeday.png"], ["Vulk", b("vulk"), "logo-vulk.svg"], ["Element", b("element"), "logo-element.png"], ["Crocs", b("crocs"), "logo-crocs.png"], ["Havaianas", b("havaianas"), "logo-havaianas.png"], ["Stark", b("stark"), "logo-stark.png"]
    ] },
    { t: "Accesorios", u: A, foto: ["", "Mochilas", A + "mochilas/"], cols: [
      ["Gorras y gorros", [["Gorras", A + "gorras/"], ["Pilusos", A + "pilusos/"], ["Gorros y cuellitos", A + "gorros-cuellitos/"]]],
      ["Mochilas y bolsos", [["Mochilas", A + "mochilas/"], ["Riñoneras y bandoleras", A + "rinoneras-bandoleras/"], ["Carteras", A + "carteras/"], ["Bolsos y valijas", A + "bolsos-valijas/"], ["Cartucheras", A + "cartucheras/"]]],
      ["Básicos", [["Medias", A + "medias/"], ["Boxers", A + "boxers/"], ["Cintos y pañuelos", A + "cintos-panuelos/"]]],
      ["Complementos", [["Relojes", A + "reloj/"], ["Billeteras de hombre", A + "billeteras/hombre2/"], ["Billeteras de mujer", A + "billeteras/mujer/"], ["Ver todo accesorios", A]]]
    ] },
    { t: "Deportes", u: D, foto: ["", "Skates completos", D + "skate/skate-completos/"], cols: [
      ["Surf", [["Quillas", D + "surf/quillas/"], ["Trajes de neoprene", D + "surf/traje-de-neoprene/"], ["Paddle surf", D + "surf/paddle-surf/"]]],
      ["Skate", [["Skates completos", D + "skate/skate-completos/"], ["Tablas y lijas", D + "skate/tabla-lijas/"], ["Trucks y ruedas", D + "skate/trucks-ruedas/"], ["Longboard", D + "rodados/longboard/"], ["Waveboards", D + "patinetas-juguetes/waveboards/"], ["Protecciones", D + "protecciones/"]]],
      ["Rodados", [["Monopatines", D + "rodados/monopatines/"], ["Rollers y patines", D + "rodados/roller-patines/"], ["Bicicletas", D + "rodados/bicicletas/"], ["Triciclos", D + "rodados/triciclos/"]]],
      ["Nieve y tecnología", [["Snow", D + "snow/"], ["Térmicas", D + "snow/termicas-ch906/"], ["Accesorios GoPro", D + "tecnologia/accesorios-gopro/"], ["Ver todo deportes", D]]]
    ] },
    { t: "Promos", promo: true, foto: ["", "Ver todo SALE", "/sale/"], cols: [
      ["SALE", [["Ver todo SALE", "/sale/"], ["Calzado", "/sale/?ver=calzado"], ["Ropa", "/sale/?ver=ropa"], ["Accesorios y deportes", "/sale/?ver=accesorios"]]],
      ["Llevá más, pagá menos", [["Remeras 4x3 hombre", H + "remeras-ynyro/4x3-uyriu/"], ["Remeras 4x3 niños", N + "remeras2/4x3-1jj08/"], ["Boxers 5x4", A + "boxers/5x4-vtunw/"]]]
    ] }
  ];
  var AYUDA = [["Sucursales", "/nuestrassucursales/"], ["Cambios", "/politica-de-devolucion/"], ["Preguntas frecuentes", "/preguntasfrecuentes/"], ["Mi cuenta", "/account/login/"]];

  // Categorías repetidas en Dragon: en el menú va un solo link y la página muestra juntos los productos de las dos
  var JUNTAS = [
    [H + "remeras-ynyro/chombas-1bdiz/", H + "chombas-h6r7r/"],
    [H + "remeras-ynyro/mangas-largas-12veo/", H + "remeras-manga-larga-e6uuv/"],
    [H + "musculosas-fg3km/", H + "remeras-ynyro/musculosas-om1xu/"],
    [N + "musculosas-1ewc2/", N + "remeras2/musculosas-pvdjx/"]
  ];
  // Foto que se muestra al pasar por cada categoría (de un producto de la tienda). Si una categoría no está acá, o la foto ya no existe, se usa la de su primer producto
  var CDN = "https://acdn-us.mitiendanube.com/stores/001/245/791/products/";
  var FOTOS = {
    "/sale/": "251fe71b-263d-4725-b980-7cd99f17d326-9c32bd029653e6a5f717791125586439",
    "/hombre1/remeras-ynyro/estandar-14y1t/": "a3f184bc-2b47-4c58-bd33-1e0e014e577d-590dd957a108547dc717404136096532",
    "/hombre1/remeras-ynyro/boxy-oqk4s/": "a09dd742-fbad-40fa-bde2-81728690b4ee-b4d22c4e82ff20f34817975077137741",
    "/nino/trajes-de-bano1/uv-1nxfk/": "ce776007-9c11-4529-803c-fc20f28d8c8e-4d76a90ce23505974917973772223984",
    "/activewear/": "6c7ef28b-39cb-4e10-aa23-070a1d757f26-37757931fcc819b19a17640805226318",
    "/hombre1/": "c78b9b2a-1f59-401b-90b8-71bff4353fe0-276f6a8de3c4a5c83b17908030456082",
    "/hombre1/remeras-ynyro/4x3-uyriu/": "aa6e2e7c-bee5-4fc8-af6f-9a9aa6472b54-9ab0f33d74f396010a17907797601679",
    "/hombre1/remeras-ynyro/": "c78b9b2a-1f59-401b-90b8-71bff4353fe0-276f6a8de3c4a5c83b17908030456082",
    "/hombre1/remeras-ynyro/oversize-mgwy4/": "37c4a1c2-2c9f-4cb2-a198-ba9e6b1fded2-db347e248c7aa8038f17949449992081",
    "/hombre1/remeras-ynyro/mangas-largas-12veo/": "be18f3f3-0048-4683-b8eb-3e65ea080b2b-02ba98d5248bcfc3fc17813742538749",
    "/hombre1/remeras-ynyro/chombas-1bdiz/": "d15b484a-939a-46f5-97e7-020be6fa6e16-c7c0260c0dc9cfd3af17963888473203",
    "/hombre1/musculosas-fg3km/": "9cdae5b4-9f15-47ee-a66c-670c69fda839-5525b4e7b5100f1ab417946641751990",
    "/hombre1/camisas/": "35c3ebff-d234-4191-a2a8-e804a15f3fcf-ebe47d7cfd80cd7d1717895885637664",
    "/hombre1/buzos1/": "3e4e49a6-0ff7-4802-9b03-0d6bc8ae4f45-589447eacb744d3a7617851885278370",
    "/hombre1/abrigos/": "f955a08b-51fc-4a49-8554-5a760617dba5-f5c680af79437bf14817771376157465",
    "/hombre1/pants-short1/bermudas-short/": "d463349f-ad8c-4429-b082-6499b7fb47f2-96ab9fdb4797c5476717932930668372",
    "/hombre1/pants-short1/jeans1/": "2992926b-ec52-4272-9177-ba84b0f82537-a58aa1dbec7e8aa19117926024218153",
    "/hombre1/pants-short1/pantalones2/": "96145580-d510-4b06-8218-1efde8dae7e3-419766276e318961f717931927385108",
    "/hombre1/pants-short1/cargo1/": "f3b52ecb-d7db-4364-9078-9cc0ee70fbed-76aab7c00a977beeab17931927226241",
    "/hombre1/pants-short1/jogging-jogger1/": "623f9037-99be-466b-a2d5-702c1bf1205a-bee1c3edaaf316b79117617492919674",
    "/hombre1/trajes-de-bano/shorts-de-bano/": "1f3164ec-d964-42cc-940d-1a2fa044829a-d30e764623ca4c7e4317860680520822",
    "/hombre1/trajes-de-bano/hibridas/": "f6b5e04e-fa09-4837-aff0-5284f2339bbc-a11db85598fe03884a17925045943822",
    "/hombre1/trajes-de-bano/uv/": "cc1c9bee-fbe9-43bf-bd3b-cf7e1d2c6cab-63c32b49085e16227017895727707485",
    "/calzado/zapatillas/": "69597a81-6c57-4c59-bb22-9f7ab7c2c6a5-56f6c983390c18ec5017635904259235",
    "/calzado/chanclas-ojotas/hombre7/": "7f4fe9ee-7478-4fc0-83b6-1eeafd3c7857-95e8a18ccb6abe01ea17985533019494",
    "/accesorios/gorras/": "6f0dd89d-bd9d-47cb-942d-7685f970682a-68336fa8be6a31ac8617823308998052",
    "/accesorios/boxers/": "5e90f186-7c48-4d94-924e-d17e7719b5a4-532d9fbecaca36efe817585553681435",
    "/accesorios/medias/": "5cf3c8db-a7a5-4fcb-a3af-7052c15264d7-67a049346475e94b9317771372534119",
    "/accesorios/billeteras/hombre2/": "78550b4d-b123-4ad3-9869-1bbacaca62e3-564c159ce3fbee2b3117813741393022",
    "/accesorios/mochilas/": "89846759-3f69-4d54-b14c-e30637551db2-2bf35c3bd11509a19f17533209128833",
    "/accesorios/rinoneras-bandoleras/": "d17e056d-da4c-41a5-8eef-14e13bf3d82b-578401895e6ff894df17583333341886",
    "/mujer2/": "75c97fc1-94cd-49d7-ab50-ac8add2c6ba9-904d41811c042cd7a817975365709162",
    "/mujer2/trajes-de-bano-1nrl4/": "17d56cc9-b317-4dcf-816f-fb1369a99078-2f9c2d37925f7d83a417975365460626",
    "/mujer2/vestidos/": "75c97fc1-94cd-49d7-ab50-ac8add2c6ba9-904d41811c042cd7a817975365709162",
    "/mujer2/remeras/mangas-cortas1/": "fbaa02dc-54ac-41a9-8ebe-a5682d24d253-1f1811b69a010e123117964213479929",
    "/mujer2/remeras/tops-musculosas/": "9dd9931b-d267-4008-8249-829dca709e0c-a28a0f2a3529bde08c17920784962991",
    "/mujer2/remeras/mangas-largas-ut2zy/": "6de9e417-89c2-4c61-b536-2ae8081b7548-e76ac0107203744a3f17777337044173",
    "/mujer2/camisas-98yel/": "e8c7ad93-91bc-4b60-a5d7-795b105295f6-07905b60ce73bc41b117583726698172",
    "/mujer2/buzos-9k5oj/": "22ccba54-388f-40a3-821e-91a62f52e764-ca876584381c0d91d217467358355386",
    "/mujer2/abrigos-1mqvf/": "f10ea191-745b-452c-b34f-e65a872b4dd3-e74052ff9eaaab220917873500225510",
    "/mujer2/pants-short/bermudas-short1/": "b2110c00-ffa7-4d58-8a59-4cc8316332b5-bcd09f7742b89f80eb17922570232639",
    "/mujer2/pants-short/polleras/": "580f11d5-ea72-41c8-876d-310a25fc4642-7284c92c28467b413f17547047390930",
    "/mujer2/pants-short/jeans/": "a2c59c61-b873-4843-a86b-5dea21cf14fd-fd00bca3bb65ff3eff17922462501532",
    "/mujer2/pants-short/": "fcdcb520-a279-4ea9-9764-6b2e6462bf6f-7b57f8874ff88f373b17791114866664",
    "/calzado/chanclas-ojotas/mujer5/": "3f8f47ae-bc7c-4e72-99fa-f7d23322619e-61895fe69339ac3a8917985532161726",
    "/calzado/borcegos/": "71afe30a-4c3a-4279-9548-ac60322e09a6-88c4ed620e85ae76a517584117024646",
    "/accesorios/carteras/": "590698a2-f74f-4b99-ba4c-5b0bc7a65323-ca6bac27ead8e1759417495967873963",
    "/nino/": "ce776007-9c11-4529-803c-fc20f28d8c8e-4d76a90ce23505974917973772223984",
    "/nino/remeras2/4x3-1jj08/": "2aa3a34f-d251-4f1d-98b4-4447d168e168-bf3a3da44e5c241fe617964265444124",
    "/nino/remeras2/": "8fe59a1e-f5af-4470-9228-7e290456dd32-8f688a8a631e1cd32417858538384176",
    "/nino/remeras2/mangas-largas-13mon/": "e15bc18a-c2bd-4d52-8768-16293a2b321c-4c1eb0a6158542922a17584177565262",
    "/nino/musculosas-1ewc2/": "3699ca01-7457-4580-8ad4-9b28cf435e0d-9c8e78e6a799699eb717859545968964",
    "/nino/pants-short2/": "dcfabebf-0ec6-4673-8941-a0739ba63475-152e54abbd30f6442c17738682364578",
    "/nino/trajes-de-bano1/": "25006bb0-54ec-4cda-bf28-074db3b591fe-53b9cd258e34dbffe117973778198225",
    "/nino/buzos-1gnv4/": "773c40bb-936a-462d-9d31-25cd78941262-14cee31789a19fc57917377305060468",
    "/nino/abrigos-34sym/": "c6c2f9fc-4981-41fc-babd-690e77d7a018-423ca74cd11c1c403417873503604186",
    "/calzado/zapatillas-de-nino/": "46aa92a8-2e0a-43e2-96fa-72cc4dfd5f36-24270c68eaa55b0ec317984931900390",
    "/calzado/chanclas-ojotas/nino5/": "c9d1900d-e2e3-48fa-8fed-21171b315ead-4a2672073a05bc274d17694700624828",
    "/calzado/crocs/": "43d1b3b7-1cef-4438-b114-cf46366f7a8e-5a27f9042c21aee95217582716537195",
    "/deporte/rodados/monopatines/": "6ddb9548-2571-4587-84b3-e3c660aec3fd-405887f5592d2d44d217969443715858",
    "/deporte/rodados/roller-patines/": "074720a1-efff-4833-988a-7e8295ab56f3-68548d193a1c4ae54c17969443468038",
    "/deporte/skate/skate-completos/": "d3994ce0-a086-461f-91fa-3bc61736d30e-f0a8e31d5bda09b25817974610823810",
    "/deporte/patinetas-juguetes/fingerboards-tech-deck/": "99fe6121-4e1b-4623-a2d8-a37da01ebee3-c8ba1f630684274d8217861373250674",
    "/accesorios/cartucheras/": "e981a51b-0a4a-40cc-927f-7c655ecb3bde-c2d88898d375c5572717861419060675",
    "/calzado/": "5409d8e7-1069-4d25-bd31-b13eeb6dcfec-e36f8c944d03a27f5917541702882044",
    "/calzado/zapatillas/converse1/": "2092543b-7843-4535-bd67-b72cf71eeda3-143be71b372f2f74d917347938994769",
    "/calzado/zapatillas/vans2/": "c54d629c-ce15-4705-abd1-6661883fad64-060b38c76762352b0e17873503783696",
    "/calzado/zapatillas/adidas1/": "69597a81-6c57-4c59-bb22-9f7ab7c2c6a5-56f6c983390c18ec5017635904259235",
    "/calzado/zapatillas/47-street2/": "8314b0de-7f6c-4c1e-ab5d-35e81fcd20fd-7dc53840cd9b9de3be17946075830107",
    "/calzado/zapatillas/freeday1/": "5409d8e7-1069-4d25-bd31-b13eeb6dcfec-e36f8c944d03a27f5917541702882044",
    "/calzado/zapatillas/captain-fin-z5zh3/": "4d731c74-f0e0-4e3e-aa72-50e610d903a7-09847168ca789d455417934006054731",
    "/calzado/zapatillas/new-balance-1oow0/": "2beaec51-5f88-4ba9-afcc-8f5e2d5aeb70-9e1a8e171181bd585117334988965377",
    "/calzado/zapatillas/lacoste-1p5l7/": "49d3b804-4b1f-4931-a222-a8cf1abdca56-8fd939ae72cd03603917934052386103",
    "/calzado/zapatillas/reef/": "2e870683-5413-4d40-8eab-b138c4b8412b-a6467b41562d93538f17532191371947",
    "/calzado/borcegos/dr-martens1/": "9464c9ed-9266-43ee-86e0-e2bbb25798c4-14a6354d638573e84217459336375600",
    "/calzado/limpiador-shoter/": "905e4d8b-0f28-4acc-ac78-f99eff659e5a-b52b34f390e176d65a17441613100074",
    "/accesorios/": "6f0dd89d-bd9d-47cb-942d-7685f970682a-68336fa8be6a31ac8617823308998052",
    "/accesorios/bolsos-valijas/": "c6e4b479-5a37-4aad-afbc-80c035394f91-99912a127dfdeec85617974525453428",
    "/accesorios/gorros-cuellitos/": "6cfd3324-13d8-4d49-98aa-e85dc31701cb-8682bcdc5fce3b109017584059154279",
    "/accesorios/pilusos/": "d33ff65e-2635-44b7-a9ab-9e4de0031bd2-d04587b5eb7fe37c7e17584056493401",
    "/accesorios/cintos-panuelos/": "73304cda-cb2c-4b81-9c71-3bac81195211-bafd135c21d94a46dd17368112759399",
    "/accesorios/billeteras/mujer/": "e280419a-42f3-48a1-a8a7-1b3760b47890-7de632f8cd8fbe0fae17368110804061",
    "/accesorios/reloj/": "6bd5db71-a4a1-4fec-96a5-d422526a9064-2c996dceb7b55dfae017502632520435",
    "/deporte/": "4ed0b3b0-d1d8-4294-9a01-56b2b99c7186-5c13d640fb0cbbf28917969443194375",
    "/deporte/skate/tabla-lijas/": "caa64582-6856-45ea-aadc-3fad275b3a97-a20c9c7818921ec30e17276265053323",
    "/deporte/skate/trucks-ruedas/": "b86db3ad-3be8-4e96-be95-ae2150d15ecc-961194e37d89683e4317276264993594",
    "/deporte/rodados/longboard/": "9fd06590-4104-46f4-bf7e-d5068fbd5e00-def8de965e7ade8b6b17858539907893",
    "/deporte/patinetas-juguetes/waveboards/": "ff24bec7-f5fb-4e31-83ff-cf380a425c11-362ac4ff6799dd682c17862100318876",
    "/deporte/protecciones/": "4ed0b3b0-d1d8-4294-9a01-56b2b99c7186-5c13d640fb0cbbf28917969443194375",
    "/deporte/surf/quillas/": "aa7ac9f3-f209-423d-8910-35403b0f0194-c8a63a194116f5e9ec17455261602010",
    "/deporte/surf/traje-de-neoprene/": "01ba21f0-6994-4dcd-bf41-d9c2523127a9-7e6ba93010dc8d9b3017791110597103",
    "/deporte/surf/paddle-surf/": "d4caf692-5ce8-4a62-9911-fe1ad098c55b-f69af347769792834417932228978159",
    "/deporte/rodados/bicicletas/": "0e36d167-1c61-41ec-99c4-daa67eeb6104-374f53b2a571d96b1717811320251059",
    "/deporte/rodados/triciclos/": "29b233e3-d1dd-40e9-8a7b-1f5c1218bf06-0c2522faf897bcbed917864569891830",
    "/deporte/snow/": "45e0e31d-c139-4236-b428-24096dfa66b9-ca26ae1ddb2d5c44cb17946039255996",
    "/deporte/snow/termicas-ch906/": "44ac0350-d70f-4b8b-ad62-858a0bf1b2ee-f72f2cc03eb563983317945775329310",
    "/deporte/tecnologia/accesorios-gopro/": "fad6e7e8-86a9-4882-997b-6ea8dbfc5e52-c33f287e5afe09c0d017791116817809",
    "/accesorios/boxers/5x4-vtunw/": "1441df80-31f1-48b6-b587-23b360a875d8-759241fc03d5f3ba5217585718030591"
  };
  // Remeras por corte: las 4x3 tienen un solo código en Dragon (4X3) y no figuran en su corte. La página de cada corte las suma
  // mirando el 4º número del código del producto: 1 = estándar, 7 = oversize, 9 = boxy. Ej.: ZH255905 -> 9 -> boxy
  var CORTES = { desde: H + "remeras-ynyro/4x3-uyriu/" };
  CORTES[H + "remeras-ynyro/estandar-14y1t/"] = "1"; CORTES[H + "remeras-ynyro/oversize-mgwy4/"] = "7"; CORTES[H + "remeras-ynyro/boxy-oqk4s/"] = "9";
  // Repetidas y promos: si se quedan sin productos, el link se oculta (o pasa a la otra de la pareja)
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
    ".mn-barra .mn-act{background:#fff;color:#111;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border:0;border-radius:99px;font-size:13px;padding:6px 11px;margin-top:9px}.mn-barra .mn-act:hover,.mn-barra .mn-act[aria-expanded=true]{background:#e3061b;color:#fff}" +
    ".mn-negro{background:#0b0b0b!important}.mn-looks{max-width:1280px;margin:0 auto;padding:28px 40px 32px;display:grid;grid-template-columns:minmax(200px,1.25fr) repeat(5,minmax(0,1fr));gap:14px;color:#fff}.mn-looks img{display:block;width:100%}" +
    ".mn-pres{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:14px;padding-right:18px}.mn-pres img{width:120px}.mn-pres b{font:700 28px/1.1 var(--heading-font,Roboto,sans-serif)}.mn-pres p{margin:0;font-size:15px;line-height:1.4;color:#d6d6d6}.mn-pres a{background:#e3061b;color:#fff;font-weight:700;font-size:15px;padding:12px 18px}.mn-pres a:hover{background:#c80416}" +
    ".mn-look{position:relative;display:block;overflow:hidden;background:#222}.mn-look img{aspect-ratio:4/5;height:100%;object-fit:cover;transition:transform .35s}.mn-look:hover img,.mn-look:focus img{transform:scale(1.05)}.mn-look span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.8));color:#fff;font-weight:700;font-size:16px}" +
    ".mn-cel .mn-portada{display:block;width:100%;position:relative;border:0;padding:0;margin:0 0 6px;height:128px;overflow:hidden;background:#0b0b0b;text-align:left}.mn-portada .mn-f{position:absolute;right:0;top:0;height:100%;width:58%;object-fit:cover;object-position:50% 22%}.mn-portada:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0b0b0b 42%,transparent 80%)}.mn-portada span{position:absolute;z-index:1;left:16px;top:50%;transform:translateY(-50%);color:#fff;font-size:14px;line-height:1.35}.mn-portada strong{display:block;font:700 25px/1.1 var(--heading-font,Roboto,sans-serif);letter-spacing:.05em;margin-bottom:4px}.mn-portada em{display:inline-block;font-style:normal;font-weight:700;margin-top:8px;background:#e3061b;padding:5px 10px}" +
    ".mn-cel .mn-looks{grid-template-columns:repeat(2,minmax(0,1fr));padding:18px;margin-top:12px;background:#0b0b0b;gap:10px}.mn-cel .mn-pres{grid-column:1/-1;padding:0;gap:10px}.mn-cel .mn-look:last-child{grid-column:1/-1}.mn-cel .mn-look:last-child img{aspect-ratio:16/10;object-position:50% 25%}" +
    ".mn-panel{position:absolute;left:0;right:0;top:100%;background:#fff;color:#111;box-shadow:0 18px 30px rgba(0,0,0,.18);max-height:calc(100vh - 130px);overflow:auto;display:none}.mn-panel.mn-ver{display:block}" +
    ".mn-int{max-width:1280px;margin:0 auto;padding:30px 40px 36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:24px}.mn-pila>.mn-col+.mn-col{margin-top:20px}.mn-logos{gap:12px}" +
    ".mn-col b{display:block;font:700 17px/1.2 var(--heading-font,Roboto,sans-serif);margin-bottom:10px;color:#111}.mn-col a{display:block;padding:6px 0;font-size:15px;line-height:1.3;color:#111}.mn-col a:hover,.mn-col a:focus{color:#c80416;text-decoration:underline}" +
    ".mn-marca{text-align:center;font-size:15px;color:#444;padding:14px 0;min-height:1px}.mn-doble{grid-column:span 2}.mn-doble .mn-links{columns:2;column-gap:32px}.mn-doble a{break-inside:avoid}" +
    ".mn-foto{display:block;background:#f1f1f1;align-self:start;max-width:230px}.mn-foto img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}.mn-foto img.mn-prod{object-fit:contain;background:#fff}.mn-foto{border:1px solid #e2e2e2}.mn-foto span{display:block;background:#111;color:#fff;font-weight:700;font-size:15px;padding:10px 12px}" +
    ".mn-logos{grid-template-columns:repeat(8,minmax(0,1fr));gap:12px}.mn-logos a{display:flex;align-items:center;justify-content:center;height:92px;padding:12px;border:1px solid #d5d5d5;color:#111;font-weight:700;font-size:16px;text-align:center;line-height:1.15}.mn-logos a:hover{border-color:#111}.mn-logos img{max-width:100%;max-height:52px;object-fit:contain}.mn-logos img[alt=Vulk],.mn-logos img[alt=Vans]{max-width:78%}" +
    "@media(max-width:1150px){.mn-logos{grid-template-columns:repeat(4,minmax(0,1fr))}.mn-barra{gap:9px}.mn-barra a,.mn-barra button{font-size:13.5px}.mn-barra .mn-act{font-size:12px;padding:6px 9px;letter-spacing:.02em}.mn-int{padding:24px}.mn-looks{padding:24px;gap:10px}.mn-pres b{font-size:23px}}" +
    ".mn-cel form{display:flex;border:1px solid #bbb;margin:0 0 10px}.mn-cel input{flex:1;min-width:0;border:0;background:#fff;color:#111;height:46px;padding:0 14px;font:400 16px var(--body-font,Gabarito,sans-serif)}.mn-cel form button{border:0;background:#111;color:#fff;padding:0 16px;font-size:15px}" +
    ".mn-cel .mn-it{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:48px;padding:10px 0;border:0;border-bottom:1px solid #e6e6e6;background:none;color:#111;font-size:17px;font-weight:600;text-align:left;line-height:1.25}.mn-cel .mn-it.mn-promo{color:#c80416}.mn-cel .mn-it i{font-style:normal;font-size:22px;line-height:1}" +
    ".mn-cel .mn-volver{font-weight:400;font-size:15px}.mn-cel .mn-int{padding:16px 0;gap:22px;grid-template-columns:repeat(2,minmax(0,1fr))}.mn-cel .mn-col a{padding:9px 0;font-size:16px}.mn-cel .mn-logos a{height:80px}.mn-cel .mn-foto{display:none}.mn-cel .mn-pila{display:contents}.mn-cel .mn-pila>.mn-col+.mn-col{margin-top:0}" +
    ".mn-ayuda{display:flex;flex-wrap:wrap;gap:4px 20px;padding:18px 0}.mn-ayuda a{color:#111;font-size:15px;padding:8px 0;text-decoration:underline}";

  function ruta(u) { try { return new URL(u, location.href).pathname.replace(/\/?$/, "/"); } catch (e) { return ""; } }
  function el(tag, clase, texto) { var e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; }
  function link(texto, url, clase) { var a = el("a", clase, texto); a.href = url; return a; }
  function esCategoria(p) { return /^\/(hombre1|mujer2|nino|calzado|deporte|accesorios)\//.test(p); }
  function otra(p) { var r = ""; JUNTAS.forEach(function (j) { if (j[0] === p) r = j[1]; if (j[1] === p) r = j[0]; }); return r; }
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
    JUNTAS.forEach(function (j) { usadas[j[0]] = usadas[j[1]] = 1; });
    MENU.forEach(function (s) {
      if (s.u) usadas[ruta(s.u)] = 1;
      (s.cols || []).forEach(function (c) {
        c[1] = c[1].filter(function (l) { var p = ruta(l[1]); usadas[p] = 1; if (!actuales[p] && otra(p) && actuales[otra(p)]) l[1] = p = otra(p); return !esCategoria(p) || actuales[p]; });
      });
      if (s.cols) s.cols = s.cols.filter(function (c) { return c[1].length; });
      if (s.foto && esCategoria(ruta(s.foto[2])) && !actuales[ruta(s.foto[2])]) s.foto = null;
    });
    Object.keys(actuales).forEach(function (p) {
      if (usadas[p]) return;
      if (!/[a-záéíóúñ]/i.test(actuales[p]) || /auxiliar/i.test(actuales[p])) return;   // códigos internos de Dragon ("1", "11", "Promo auxiliar"): no se muestran; sus productos ya están en la categoría de arriba
      var sec = MENU.filter(function (s) { return s.cols && s.u && p.indexOf(s.u) === 0; })[0] || MENU[MENU.length - 1];
      var mas = sec.cols.filter(function (c) { return c[0] === "Más"; })[0];
      if (!mas) sec.cols.push(mas = ["Más", []]);
      mas[1].push([titulo(actuales[p]), p]);
    });

    /* Foto del costado: muestra un producto de la categoría sobre la que está el cursor (o el foco del teclado) */
    var rotas = {};
    function fotoDe(p, listo) {
      if (FOTOS[p]) return listo(CDN + FOTOS[p] + "-480-0.webp");
      if (FOTOS[p] === "") return;   // ya se buscó y no hay
      if (!esCategoria(p)) return;
      FOTOS[p] = "";
      fetch(p).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {   // categoría nueva: se toma la foto de su primer producto
        var m = h.slice(Math.max(0, h.indexOf("js-item-product"))).match(/\/products\/([^\s"']+?)-480-0\.webp/);
        if (m) { FOTOS[p] = m[1]; listo(CDN + m[1] + "-480-0.webp"); }
      }).catch(function () {});
    }
    function cuadroFoto(s, g) {
      var f = link("", s.foto[2], "mn-foto"), im = el("img"), tx = el("span", "", s.foto[1]), turno = 0, espera;
      im.alt = ""; if (s.foto[0]) im.src = IMG + s.foto[0]; else { im.className = "mn-prod"; im.src = CDN + FOTOS[ruta(s.foto[2])] + "-480-0.webp"; } f.appendChild(im); f.appendChild(tx);
      function mostrar(a) {
        var p = ruta(a.href), n = ++turno, nombre = a.textContent;
        fotoDe(p, function (src) {
          var pre = new Image();
          pre.onload = function () { if (n !== turno) return; im.src = src; im.className = "mn-prod"; tx.textContent = nombre; f.href = a.href; };   // recién cambia cuando la foto ya bajó
          pre.onerror = function () { if (FOTOS[p] && !rotas[p]) { rotas[p] = 1; delete FOTOS[p]; if (n === turno) mostrar(a); } };   // la foto ya no existe: se busca otra
          pre.src = src;
        });
      }
      function pedir(e) { var a = e.target.closest && e.target.closest(".mn-col a"); clearTimeout(espera); if (a) espera = setTimeout(function () { mostrar(a); }, 90); }
      g.addEventListener("mouseover", pedir); g.addEventListener("focusin", pedir);
      return f;
    }

    function looksActive(s) {
      var g = el("div", "mn-looks"), p = el("div", "mn-pres"), lo = el("img"); lo.src = IMG + "looks-active/logo.png"; lo.alt = "Captain Fin";
      p.appendChild(lo); p.appendChild(el("b", "", "Captain Fin Active")); p.appendChild(el("p", "", "Looks completos para entrenar. Elegí tus talles y llevate todo junto.")); p.appendChild(link("Ver todos los looks", s.u)); g.appendChild(p);
      s.looks.forEach(function (l) { var a = link("", s.u, "mn-look"), i = el("img"); i.src = IMG + "looks-active/" + l[1]; i.alt = ""; a.appendChild(i); a.appendChild(el("span", "", l[0])); g.appendChild(a); });
      return g;
    }
    function contenido(s) {
      if (s.looks) return looksActive(s);
      var g = el("div", "mn-int" + (s.logos ? " mn-logos" : ""));
      if (s.logos) s.logos.forEach(function (l) {
        var a = link(l[2] ? "" : l[0], l[1]);
        if (l[2]) { var i = el("img"); i.src = IMG + "looks-home/" + l[2]; i.alt = l[0]; i.onerror = function () { a.textContent = l[0]; }; a.appendChild(i); }
        g.appendChild(a);
      });
      else {
        var pila;
        s.cols.forEach(function (c) { var d = el("div", "mn-col"); d.appendChild(el("b", "", c[0])); var ls = el("div", "mn-links"); c[1].forEach(function (l) { ls.appendChild(link(l[0], l[1])); }); d.appendChild(ls); if (c[1].length > 9) d.className += " mn-doble"; if (c[2] && pila) pila.appendChild(d); else { pila = el("div", "mn-pila"); if (c[1].length > 9) pila.className += " mn-doble"; pila.appendChild(d); g.appendChild(pila); } });
        if (s.foto) g.appendChild(cuadroFoto(s, g));
      }
      return g;
    }

    /* Regla 3: ocultar las que quedaron sin productos. Consulta poco a propósito (la tienda frena los pedidos
       en ráfaga): de a una, solo las de la sección abierta, y guarda la respuesta 24 horas en el navegador. */
    var DIA = 864e5, visto = {}, enCurso = false;
    try { visto = JSON.parse(localStorage.getItem("mnVacias")) || {}; } catch (e) {}
    function ocultarVacias() {
      document.querySelectorAll(".mn-col a,.mn-foto").forEach(function (a) { var v = visto[ruta(a.href)]; if (v && v[0]) { var x = otra(ruta(a.href)); if (x && actuales[x] && !(visto[x] && visto[x][0])) { a.href = x; return; } var c = a.closest(".mn-col"); a.remove(); if (c && !c.querySelector("a")) c.remove(); } });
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
      panel.textContent = ""; panel.appendChild(contenido(s)); panel.classList.toggle("mn-negro", !!s.looks); panel.classList.add("mn-ver"); panel.scrollTop = 0; revisarVacias();
    }
    function luego(f, ms) { clearTimeout(espera); espera = setTimeout(f, ms); }
    MENU.forEach(function (s) {
      var li = el("li"), con = !!(s.cols || s.logos || s.looks), bt = s.u ? link(s.t, s.u) : el("button", "", s.t);
      if (!s.u) bt.type = "button";
      if (s.promo) bt.className = "mn-promo"; if (s.active) bt.className = "mn-act";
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
      MENU.filter(function (s) { return s.active; }).forEach(function (s) {
        var p = el("button", "mn-portada"), i = el("img", "mn-f"), x = el("span"); p.type = "button"; i.src = IMG + "looks-active/running.jpg"; i.alt = "";
        x.appendChild(el("strong", "", "ACTIVE")); x.appendChild(document.createTextNode("Looks para entrenar")); x.appendChild(el("br")); x.appendChild(el("em", "", "Ver looks")); p.appendChild(i); p.appendChild(x); p.addEventListener("click", function () { seccionCel(s); }); caja.appendChild(p);
      });
      MENU.slice(-1).concat(MENU.slice(0, -1)).forEach(function (s) {
        if (s.active) return;
        var con = !!(s.cols || s.logos || s.looks), it = con ? el("button", "mn-it") : link("", s.u, "mn-it");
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
      if (s.looks) ; else if (s.u) caja.appendChild(link("Ver todo en " + s.t, s.u, "mn-it")); else caja.appendChild(el("div", "mn-it", s.t));
      caja.appendChild(contenido(s)); revisarVacias();
      var sc = caja.closest(".modal-scrollable-area,.modal"); if (sc) sc.scrollTop = 0; v.focus({ preventScroll: true });
    }
    inicioCel();
    document.documentElement.classList.add("mn-si");   // recién acá se oculta el menú anterior
  }

  /* Página de un corte: suma las 4x3 de ese corte a medida que se baja, de a una página por vez */
  function sumarCorte(grilla, corte) {
    var pag = 1, ocupado = false, fin = false, fallas = 0, hay = {}, marca = el("div", "mn-marca");
    grilla.querySelectorAll("[data-product-id]").forEach(function (x) { hay[x.getAttribute("data-product-id")] = 1; });
    grilla.parentNode.insertBefore(marca, grilla.nextSibling);
    function cerca() { return marca.getBoundingClientRect().top < window.innerHeight + 1400; }
    function traer(n) {
      var q = new URLSearchParams(location.search); q.delete("prueba"); q.set("mpage", "1"); q.set("page", n);
      return fetch(CORTES.desde + "?" + q).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) { return new DOMParser().parseFromString(h, "text/html"); });
    }
    function sumar(d) {
      var todos = d.querySelectorAll(".js-product-table > .js-item-product");
      todos.forEach(function (x) {
        var id = x.getAttribute("data-product-id"), m = x.textContent.match(/\(\s*[A-Z]{1,3}\s*\d{3}(\d)\d{2}[A-Z]?\s*\)/i);
        if (hay[id] || !m || m[1] !== corte) return;
        hay[id] = 1; x.classList.add("is-inViewport"); grilla.appendChild(document.importNode(x, true));
      });
      if (!todos.length || d.querySelector(".last-page")) fin = true;
    }
    function seguir() {
      if (ocupado || fin || !cerca()) return;
      ocupado = true; marca.textContent = "Cargando más remeras…";
      Promise.all([traer(pag), traer(pag + 1)]).then(function (ds) { ds.forEach(function (d) { if (!fin) sumar(d); }); pag += 2; fallas = 0; })
        .catch(function () { if (++fallas > 4) fin = true; })
        .then(function () { if (fin || !cerca()) marca.textContent = ""; setTimeout(function () { ocupado = false; seguir(); }, fallas ? 2000 * fallas : 200); });
    }
    window.addEventListener("scroll", seguir, { passive: true }); seguir();
  }

  /* Página de una marca (es una búsqueda): deja solo los productos de esa marca.
     Vale la primera marca que aparece en el nombre; si el nombre no trae ninguna, decide el código (RF... = Reef). */
  var MARCAS = {
    "captain fin": [/\bcaptain\s+fin\b/, /^C[FBJWC]\d/], "zimith": [/\bzimi+th\b/, /^Z[HNCG]\d/], "vans": [/\bvans\b/, /^VS\d/], "rusty": [/\brusty\b/, /^R[YUGJ]\d/], "reef": [/\breef\b/, /^RF\d/],
    "converse": [/\bconverse\b/, /^C([VA]\d|\d)/], "adidas": [/\badidas\b/, /^AD/], "billabong": [/\bbillabong\b/, /^BG\d/], "lacoste": [/\blacoste\b/, /^LE\d/], "47 street": [/\b47\s*street\b/, /^47\d/],
    "freeday": [/\bfreeday\b/, /^FR\d/], "vulk": [/\bvulk\b/, /^VK\d/], "element": [/\belement\b/, /^ET\d/], "crocs": [/\bcrocs\b/, /^CO\d/], "havaianas": [/\bhavaianas?\b/, /^HA\d/], "stark": [/\bstark\b/, /^KA\d/],
    "new balance": [/\bnew\s+balance\b/, /^NB\d/], "woodoo": [/\bwoodoo\b/, /^WO\d/], "pro-tec": [/\bpro[\s-]*tec\b/, /^BD\d/], "tech deck": [/\btech\s+deck\b/, /^$/]
  };
  function marcaDe(nombre) {
    var n = nombre.toLowerCase(), cual = "", pos = Infinity, m, cod;
    for (m in MARCAS) { var i = n.search(MARCAS[m][0]); if (i > -1 && i < pos) { pos = i; cual = m; } }
    if (cual) return cual;
    cod = (nombre.match(/\(\s*([A-Z0-9]+)\s*\)\s*$/i) || [])[1] || "";
    for (m in MARCAS) if (MARCAS[m][1].test(cod.toUpperCase())) return m;
    return "";
  }
  function soloMarca() {
    if (!/^\/search\/?$/.test(location.pathname)) return;
    var q = (new URLSearchParams(location.search).get("q") || "").trim().toLowerCase().replace(/\s+/g, " "), grilla = document.querySelector(".js-product-table");
    if (!MARCAS[q] || !grilla) return;
    var cont = [].filter.call(document.querySelectorAll(".visible-when-content-ready"), function (c) { return !c.children.length && /^\s*\d+ productos?\s*$/.test(c.textContent); });
    function limpiar() {
      var quedan = 0, saco = 0;
      grilla.querySelectorAll(".js-item-product[data-product-id]").forEach(function (x) {
        var nom = x.querySelector(".js-item-name");
        if (nom && !x.hasAttribute("data-mn-m")) { x.setAttribute("data-mn-m", marcaDe(nom.textContent.trim())); if (x.getAttribute("data-mn-m") !== q) { x.style.setProperty("display", "none", "important"); saco++; } }
        if (x.style.display !== "none") quedan++;
      });
      var txt = grilla.querySelector(".last-page") ? quedan + (quedan === 1 ? " producto" : " productos") : "";
      cont.forEach(function (c) { if (c.textContent !== txt) c.textContent = txt; });
      if (saco) setTimeout(function () { window.dispatchEvent(new Event("scroll")); }, 300);   // si se ocultaron, que siga cargando
    }
    limpiar(); new MutationObserver(limpiar).observe(grilla, { childList: true });
  }

  /* Página de descuentos (/sale/): muestra solo lo que tiene el precio rebajado en este momento.
     1. De la categoría SALE oculta lo que no tiene descuento. 2. Suma los rebajados que no están en SALE:
     los busca por código (REBAJADOS = código:id) y los muestra solo si siguen con descuento.
     Lo que se cargue en SALE con precio rebajado aparece solo, sin tocar esta lista. */
  var REBAJADOS = "TH010004:383849991 CN265101:383825969 CN263103:383825756 CN263101:383825545 CN169701:383825119 CN169104:383824926 CN165701:383824712 CN162109:383824612 CN162105:383824585 CN159105:383824334 CN269101:382517612 CN265601:382517597 CN263701:382517577 CN263102:382517552 CN262103:382517524 CN262102:382517507 CN262101:382517474 CN169105:382517459 VK252101:378016995 RU152105:378016967 ZH252101:359758070 VK152112:359741148 CN169101:359717313 CN152110:359716843 PT017209:358746252 CN162103:342861451 RK241106:342760951 TH020026:342689262 CF169612:339424679 CF252101:325301122 MI241402:320886980 NB041140:305576103 VS041114:304951096 VS041108:304950954 NB041141:304949495 RY241405:299867546 RU231404:295312794 MA221408:295304533 LE041183:295304083 KA039004:295303694 FN041208:295237667 CO071502:295045476 BG094102:294978474 FR034004:283550912 DM051704:281263862 DM051706:280142365 TH010005:277338895 VS051268:276277137 CF152101:273278610 VS051219:273170059 VS131102:272110343 VS051110:256531215 FR024002:253507146 FR012003:253507080 PT017207:247561780 FR024001:240055889 VS041137:238149052 NB041145:238148458 FR025011:234734224 FR023003:234732235 FR022004:234731274 QX031241:225530814 QX031240:224969232 CF017201:221970894 CA01304C:219843702 TH020025:215521115 GP090712:215520092 GP090710:215520081 GP080825:215520077 GP070730:215520072 GP070715:215520069 CF017002:215517713 CF017001:215517710 GP030704:194177961 GP020711:194177922 GP020710:186373128 PT017208:180424452 PT017206:180424428 PT017205:180424423 PT017204:180424417 PT017203:180424408 PT017201:180424398 CJ102201:178807247 TH020231:176480615";
  var TIPOS = { calzado: /^(zapat|borceg|sandal|ojota|chancl|crocs|bota)/, ropa: /^(jean|camp|camis|remer|berm|falda|poller|top\b|chaleco|pantal|buzo|muscul|short|vestid|jogg|corpi|bombach|bikini|parka)/ };
  function soloDescuentos() {
    if (ruta(location.pathname) !== "/sale/") return;
    var grilla = document.querySelector(".js-product-table"), par = new URLSearchParams(location.search), ver = par.get("ver") || "", orden = par.get("sort_by") || "";
    if (!grilla) return;
    var hay = {}, cola = null, activos = 0, fallas = 0, aviso = el("div", "mn-marca"), cont = [].filter.call(document.querySelectorAll(".visible-when-content-ready"), function (c) { return !c.children.length && /^\s*\d+ productos?\s*$/.test(c.textContent); });
    grilla.parentNode.insertBefore(aviso, grilla.nextSibling);
    function plata(x, sel) { var n = x.querySelector(sel); return n && n.style.display !== "none" ? parseFloat(n.textContent.replace(/[^\d,]/g, "").replace(",", ".")) || 0 : 0; }
    function sirve(x) {
      var n = ((x.querySelector(".js-item-name") || x).textContent).trim().toLowerCase(), tipo = TIPOS.calzado.test(n) ? "calzado" : TIPOS.ropa.test(n) ? "ropa" : "accesorios";
      return plata(x, ".js-compare-price-display") > plata(x, ".js-price-display") && (!ver || ver === tipo);
    }
    function propios() {
      var saco = 0;
      grilla.querySelectorAll(".js-item-product[data-product-id]").forEach(function (x) {
        var id = x.getAttribute("data-product-id"); if (hay[id]) return;
        hay[id] = 1; if (!sirve(x)) { x.style.setProperty("display", "none", "important"); saco++; }
      });
      cont.forEach(function (c) { if (c.textContent && !cola) c.textContent = ""; });
      if (saco) setTimeout(function () { window.dispatchEvent(new Event("scroll")); }, 300);
      if (!cola && grilla.querySelector(".last-page")) {
        cola = REBAJADOS.split(" ").map(function (r) { return r.split(":"); }).filter(function (r) { return !hay[r[1]]; });
        window.addEventListener("scroll", seguir, { passive: true }); seguir(); seguir(); seguir();
      }
    }
    function poner(x) {
      var y = document.importNode(x, true), antes = null, p = plata(y, ".js-price-display"), s = orden === "price-ascending" ? 1 : orden === "price-descending" ? -1 : 0;
      y.classList.add("is-inViewport");
      if (s) antes = [].filter.call(grilla.children, function (o) { return o.matches(".js-item-product") && o.style.display !== "none" && s * (plata(o, ".js-price-display") - p) > 0; })[0] || null;
      grilla.insertBefore(y, antes);
    }
    function seguir() {   // de a pocos códigos, hasta 3 pedidos a la vez, a medida que se baja
      if (activos > 2 || !cola) return;
      if (!cola.length) { if (!activos) { aviso.textContent = ""; var n = [].filter.call(grilla.querySelectorAll(".js-item-product[data-product-id]"), function (x) { return x.style.display !== "none"; }).length; cont.forEach(function (c) { c.textContent = n + (n === 1 ? " producto" : " productos"); }); if (!n) aviso.textContent = "No hay productos con descuento en esta sección."; } return; }
      if (!orden && aviso.getBoundingClientRect().top > window.innerHeight + 1400) return;
      var g = cola.splice(0, POR), q = new URLSearchParams(location.search); activos++; aviso.textContent = "Cargando más descuentos…";
      ["prueba", "ver", "mpage", "page"].forEach(function (k) { q.delete(k); }); q.set("q", g.map(function (r) { return r[0]; }).join(" "));
      fetch("/search/?" + q).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, "text/html");
        g.forEach(function (r) { var x = d.querySelector('.js-product-table .js-item-product[data-product-id="' + r[1] + '"]'); if (x && !hay[r[1]]) { hay[r[1]] = 1; if (sirve(x)) poner(x); } });
        fallas = 0;
      }).catch(function () { if (++fallas < 6) cola = cola.concat(g); }).then(function () { setTimeout(function () { activos--; seguir(); }, fallas ? 2000 * fallas : 150); });
    }
    propios(); new MutationObserver(propios).observe(grilla, { childList: true });
  }
  var POR = 2;   // códigos por pedido

  /* Página de una categoría repetida: agrega al final los productos de su pareja (respeta orden y filtros elegidos) */
  function juntar() {
    var aca = ruta(location.pathname), par = otra(aca), grilla = document.querySelector(".js-product-table"), corte = CORTES[aca];
    if (corte && grilla) { document.querySelectorAll(".visible-when-content-ready").forEach(function (c) { if (!c.children.length && /^\s*\d+ productos?\s*$/.test(c.textContent)) c.textContent = ""; }); return alFinal(function () { sumarCorte(grilla, corte); }); }
    if (!par || !grilla) return;
    function agregar() {
      fetch(par + location.search).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, "text/html"), hay = {}, n = 0;
        grilla.querySelectorAll("[data-product-id]").forEach(function (x) { hay[x.getAttribute("data-product-id")] = 1; });
        d.querySelectorAll(".js-product-table > .js-item-product").forEach(function (x) {
          if (hay[x.getAttribute("data-product-id")]) return;
          x.classList.add("is-inViewport"); grilla.appendChild(document.importNode(x, true)); n++;
        });
        if (n) document.querySelectorAll(".visible-when-content-ready").forEach(function (c) { if (!c.children.length && /^\s*\d+ productos?\s*$/.test(c.textContent)) c.textContent = parseInt(c.textContent, 10) + n + " productos"; });
      }).catch(function () {});
    }
    alFinal(agregar);
    function alFinal(f) {   // espera a que carguen todas las de esta categoría
      if (grilla.querySelector(".last-page")) return f();
      var ob = new MutationObserver(function () { if (grilla.querySelector(".last-page")) { ob.disconnect(); f(); } });
      ob.observe(grilla, { childList: true });
    }
  }

  function seguro() { try { iniciar(); if (document.documentElement.classList.contains("mn-si")) { soloMarca(); soloDescuentos(); juntar(); } } catch (e) { document.documentElement.classList.remove("mn-si"); document.querySelectorAll(".mn").forEach(function (x) { x.remove(); }); if (window.console) console.warn("[tienda] menu-nuevo:", e); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", seguro); else seguro();
})();
