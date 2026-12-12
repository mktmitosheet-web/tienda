/* Galería del producto en el celular: tira de miniaturas debajo de la foto (en lugar del "< 1 / 5 >")
   y la foto ocupa todo el ancho, sin el borde de la foto siguiente asomando a la derecha.
   Tocar una miniatura cambia la foto; deslizar la foto marca la miniatura. Solo en pantallas < 768 px.
   Pensado para ir PEGADO en Tiendanube (como talles.js) cuando pase a la tienda, así aparece antes:
   no debe contener la palabra de cierre de script ni comentarios HTML. Si se carga dos veces, la segunda no hace nada. */
(function () {
  if (document.documentElement.hasAttribute("data-galeria-mini")) return;
  document.documentElement.setAttribute("data-galeria-mini", "1");

  var MOVIL = "(max-width: 767px)";
  var TAM_MINI = 60;   // px de cada miniatura (con 60 entran 5 a lo ancho del celular)

  var css =
    "@media " + MOVIL + "{" +
    ".product-paginator.gm-on{margin-top:12px!important;margin-left:0!important;text-align:left!important}" +
    ".product-paginator.gm-on>:not(.gm-tira){display:none!important}" +
    ".gm-tira{display:flex;gap:8px;overflow-x:auto;padding:2px 20px 4px 0;scrollbar-width:none;-webkit-overflow-scrolling:touch}" +
    ".gm-tira::-webkit-scrollbar{display:none}" +
    ".gm-mini{flex:0 0 " + TAM_MINI + "px;width:" + TAM_MINI + "px;height:" + TAM_MINI + "px;padding:3px;margin:0;" +
      "border:1px solid #e3e3e3;border-radius:8px;background:#fff;cursor:pointer;box-sizing:border-box;outline:none}" +
    ".gm-mini img{width:100%;height:100%;object-fit:contain;display:block;border-radius:5px}" +
    ".gm-mini.gm-activa{border:2px solid #111;padding:2px}" +
    ".gm-full .js-product-slide{padding-right:20px!important;margin-right:0!important}" +
    "}";
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function esMovil() { return window.matchMedia && window.matchMedia(MOVIL).matches; }

  // Foto chica para la miniatura (Tiendanube tiene versiones de 240 px de cada foto)
  function urlMini(slide) {
    var a = slide.querySelector("a[href]");
    var u = a ? a.getAttribute("href") : "";
    if (!u) {
      var img = slide.querySelector("img");
      u = img ? (img.getAttribute("src") || "") : "";
      if (u.indexOf("data:") === 0) u = "";
    }
    return { chica: u.replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i, "-240-0.$1"), grande: u };
  }

  function iniciar() {
    var cont = document.querySelector(".js-swiper-product");
    if (!cont) return;   // no es página de producto
    var zona = cont.closest(".col-md-8") || cont.parentElement.parentElement || document;
    var pag = zona.querySelector(".product-paginator") || document.querySelector(".product-paginator");
    if (!pag) return;

    var tira = document.createElement("div");
    tira.className = "gm-tira";
    tira.setAttribute("aria-label", "Fotos del producto");
    pag.appendChild(tira);

    function armar() {
      var slides = cont.querySelectorAll(".js-product-slide");
      tira.innerHTML = "";
      if (slides.length < 2) { pag.classList.remove("gm-on"); return; }
      for (var i = 0; i < slides.length; i++) {
        var u = urlMini(slides[i]);
        if (!u.grande) continue;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "gm-mini" + (i === 0 ? " gm-activa" : "");
        b.setAttribute("aria-label", "Ver foto " + (i + 1));
        b.setAttribute("data-i", i);
        var im = document.createElement("img");
        im.alt = "";
        im.src = u.chica;
        im.setAttribute("data-grande", u.grande);
        im.onerror = function () { this.onerror = null; this.src = this.getAttribute("data-grande"); };
        b.appendChild(im);
        tira.appendChild(b);
      }
      pag.classList.add("gm-on");
    }

    function marcar(idx) {
      var bs = tira.querySelectorAll(".gm-mini"), activa = null;
      for (var i = 0; i < bs.length; i++) {
        var si = +bs[i].getAttribute("data-i") === idx;
        bs[i].classList.toggle("gm-activa", si);
        if (si) activa = bs[i];
      }
      if (activa) {
        var x = activa.offsetLeft - (tira.clientWidth - activa.offsetWidth) / 2;
        if (tira.scrollTo) tira.scrollTo({ left: Math.max(0, x), behavior: "smooth" });
        else tira.scrollLeft = x;
      }
    }

    armar();

    tira.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".gm-mini") : null;
      if (!b) return;
      var idx = +b.getAttribute("data-i");
      marcar(idx);
      if (cont.swiper) cont.swiper.slideTo(idx);
    });

    // El carrusel del tema arranca un poco después: se espera y se conecta.
    var intentos = 0;
    (function esperar() {
      var sw = cont.swiper;
      if (!sw) { if (++intentos < 300) setTimeout(esperar, 50); return; }
      if (esMovil()) {
        sw.params.slidesPerView = 1;
        sw.params.spaceBetween = 0;
        if (sw.originalParams) { sw.originalParams.slidesPerView = 1; sw.originalParams.spaceBetween = 0; }
        cont.classList.add("gm-full");
        sw.update();
      }
      sw.on("slideChange", function () { marcar(sw.activeIndex); });
      sw.on("slidesLengthChange", function () { armar(); marcar(sw.activeIndex); });
      marcar(sw.activeIndex);
    })();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
