/* =====================================================================
   BARRA DE ARRIBA Y PIE (home nueva, opción A) - en todas las páginas
   - Barra de arriba con un solo texto fijo (BARRA).
     El menú, el logo y el buscador no se tocan.
   - Pie negro con los mismos links de hoy, agrupados (PIE).
   ===================================================================== */
(function () {
  if (window.__barraPie) return;   // por si se carga dos veces
  window.__barraPie = true;

  var BARRA = {
    compu: '6 cuotas sin interés con débito \u00a0·\u00a0 Envío gratis a todo el país desde $159.999 \u00a0·\u00a0 5% de descuento por transferencia',
    celular: 'Envío gratis desde $159.999'
  };
  // [texto que se muestra, parte de la dirección del link actual del pie]
  var PIE = {
    mail: 'Novedades y promos en tu mail',
    columnas: [
      ['Ayuda', [['Envíos', '/politicadeenvios'], ['Cambios y devoluciones', '/politica-de-devolucion'], ['Formas de pago', '/formas-de-pago'], ['Preguntas frecuentes', '/preguntasfrecuentes'], ['Garantía', '/politicas-de-garantia']]],
      ['Indonesia', [['Quiénes somos', '/quienes-somos'], ['Nuestras sucursales', '/nuestrassucursales'], ['Trabajá con nosotros', 'docs.google.com/forms'], ['Política de privacidad', '/politicas-de-privacidad']]]
    ]
  };

  var F = 'Figtree,Gabarito,Arial,sans-serif';
  var CSS =
    '.en-barra{padding:0 16px;text-align:center;font:500 14px/1.4 ' + F + ';color:#fff}.en-barra .en-cel{display:none}' +
    '.section-adbar.en-lista{display:flex;align-items:center;justify-content:center;background:#111;padding:0}.section-adbar.en-lista .js-swiper-adbar{display:none}' +
    '.en-pie{background:#000;color:#fff;margin-top:0!important;padding-top:56px;font-family:' + F + '}.en-pie>.container-fluid{max-width:1360px;margin:0 auto;padding-left:40px;padding-right:40px}.en-pie a{color:#fff}.en-pie svg{fill:currentColor}' +
    '.en-cols{display:grid;grid-template-columns:minmax(0,1.6fr) repeat(3,minmax(0,1fr));gap:48px;margin-bottom:48px}.en-cols h2{margin:0 0 8px;font:700 22px/1 "Barlow Condensed",Impact,sans-serif;color:#fff}.en-cols .en-mail h2{font-size:30px;margin-bottom:16px}' +
    '.en-cols>div:not(.en-mail)>a,.en-cols>div>span{display:block;width:auto;margin:0;padding:7px 0;font-size:15px;line-height:1.4;color:#fff;text-decoration:none;overflow-wrap:anywhere}' +
    '.en-mail form{padding:0!important}.en-mail .newsletter-form{display:flex;margin:0}.en-mail .form-group{flex:1;min-width:0;margin:0}.en-mail .form-control{width:100%;height:46px;margin:0;border:0;border-radius:0;background:#fff;padding:0 14px;font:400 16px ' + F + ';color:#111}.en-mail .form-control::placeholder{color:#555!important;opacity:1!important}' +
    '.en-mail .btn{position:static;width:auto;height:46px;margin:0;border:0;border-radius:0;padding:0 18px;background:#d9040f;color:#fff;font:700 16px/1 ' + F + ';text-transform:none;letter-spacing:0;opacity:1!important;text-indent:0}.en-mail .newsletter-form>svg,.en-mail .newsletter-form>:not(.form-group):not(input):not(.winnie-pooh){display:none}' +
    '.en-pie .container-fluid>.row{margin-left:0;margin-right:0}.en-pie .container-fluid>.row>[class^="col"]{padding-left:0;padding-right:0}' +
    '.en-pie .social-icon{text-align:left}.en-pie .container-fluid>.row,.en-pie .container-fluid>.row *{color:#fff}' +
    '@media(max-width:767px){.en-pie{padding-top:36px}.en-pie>.container-fluid{padding-left:16px;padding-right:16px}.en-cols{grid-template-columns:1fr;gap:28px}.en-barra .en-compu{display:none}.en-barra .en-cel{display:inline}}';


  function iniciar() {
    if (!document.getElementById('hn-letras')) {
      var l = document.createElement('link'); l.id = 'hn-letras'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Figtree:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(l);
    }
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var ad = document.querySelector('header .section-adbar');
    if (ad) {
      var b = document.createElement('div'); b.className = 'en-barra';
      b.innerHTML = '<span class="en-compu">' + BARRA.compu + '</span><span class="en-cel">' + BARRA.celular + '</span>';
      ad.style.minHeight = ad.offsetHeight + 'px';   // mismo alto que tenía: la página no se corre
      ad.appendChild(b); ad.classList.add('en-lista');
    }

    pie();
  }

  // Pie negro: mismas direcciones que hoy, agrupadas en columnas
  function pie() {
    var foot = document.querySelector('footer.js-footer'), fila = foot && foot.querySelector('.container-fluid > .row');
    if (!foot || !fila) return;
    foot.classList.add('en-pie');
    var links = [].slice.call(fila.querySelectorAll('.footer-menu-link'));
    function tomar(dir) { return links.filter(function (a) { return a.getAttribute('href').indexOf(dir) >= 0 && !a.__usado && (a.__usado = true); })[0]; }
    var g = document.createElement('div'); g.className = 'en-cols';
    function col(tit) {
      var c = document.createElement('div'); c.innerHTML = '<h2>' + tit + '</h2>'; g.appendChild(c); return c;
    }
    var mail = col(PIE.mail), form = fila.querySelector('[data-store="newsletter-form"]');
    mail.className = 'en-mail';
    if (form) {
      mail.appendChild(form);
      var e = form.querySelector('[type="email"]'), b = form.querySelector('[type="submit"]');
      if (e) e.placeholder = 'Tu email';
      if (b) b.value = 'Suscribirme';
    } else mail.remove();
    var redes = [].slice.call(fila.querySelectorAll('.social-icon'));
    var cols = PIE.columnas.map(function (x) {
      var c = col(x[0]);
      x[1].forEach(function (y) { var a = tomar(y[1]); if (a) { a.textContent = y[0]; c.appendChild(a); } });
      return c;
    });
    // un link nuevo cargado en Tiendanube no se pierde: va a la última columna
    links.forEach(function (a) { if (!a.__usado) cols[cols.length - 1].appendChild(a); });
    var con = col('Contacto');
    [].forEach.call(fila.querySelectorAll('.contact-info > li'), function (li) {
      var a = li.querySelector('a'), n = a || document.createElement('span');
      if (!a) n.textContent = li.textContent.trim();
      else if (/wa\.me/.test(a.href)) n.textContent = 'WhatsApp ' + a.textContent.trim();
      con.appendChild(n);
    });
    redes.forEach(function (a) { a.textContent = /instagram/.test(a.href) ? 'Instagram' : /facebook/.test(a.href) ? 'Facebook' : a.getAttribute('aria-label'); con.appendChild(a); });
    fila.parentNode.replaceChild(g, fila);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
