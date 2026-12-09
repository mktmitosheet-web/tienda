/* Recuadro + botÃ³n "COMPRAR AHORA" al pasar el cursor por las tarjetas de producto (tema Cali). */
(function () {
  var s = document.createElement('style');
  s.textContent = `  @media (hover: hover) {
    .js-item-product { position: relative; }
    .js-item-product:hover { z-index: 6; }
    .ia-marco {
      position: absolute; top: -6px; left: 2px; right: 2px; bottom: -26px; z-index: -1;
      background: #fff; border: 1px solid #000; border-radius: 12px;
      box-shadow: 0 6px 18px rgba(0,0,0,.12);
      opacity: 0; pointer-events: none; transition: opacity .2s ease;
    }
    .ia-comprar-ahora {
      position: absolute; left: 7px; right: 7px; bottom: 7px;
      display: block; padding: 12px 8px; border-radius: 10px;
      background: #000; color: #fff !important; text-align: center; text-decoration: none !important;
      font-weight: 700; font-size: 15px; letter-spacing: .04em; text-transform: uppercase;
      transition: background .2s ease;
    }
    .ia-comprar-ahora:hover { background: #ff0014; }
    .js-item-product:hover .ia-marco { opacity: 1; pointer-events: auto; }
    /* Carruseles del inicio: recortan lo que sobresale, así que el recuadro va dentro de la tarjeta */
    .js-item-product.js-item-slide { padding-bottom: 40px !important; }
    .js-item-slide .item-description { padding-left: 10px !important; padding-right: 10px !important; }
    .js-item-slide .ia-marco { top: 0; left: 0; right: 0; bottom: 0; z-index: 3; background: transparent; box-shadow: none; }
    .js-item-slide:hover .ia-marco { pointer-events: none; }
    .js-item-slide:hover .ia-comprar-ahora { pointer-events: auto; }
  }
  @media (hover: none) { .ia-marco { display: none; } }`;
  (document.head || document.documentElement).appendChild(s);
})();

(function () {
  function agregarBotones() {
    document.querySelectorAll('.js-item-product').forEach(function (card) {
      if (card.querySelector('.ia-marco')) return;
      var link = card.querySelector('.item-description a.item-link') || card.querySelector('a[href]');
      if (!link) return;
      var marco = document.createElement('div');
      marco.className = 'ia-marco';
      var btn = document.createElement('a');
      btn.className = 'ia-comprar-ahora';
      btn.href = link.href;
      btn.textContent = 'Comprar ahora';
      marco.appendChild(btn);
      card.appendChild(marco);
    });
  }
  agregarBotones();
  new MutationObserver(agregarBotones).observe(document.body, { childList: true, subtree: true });
})();
