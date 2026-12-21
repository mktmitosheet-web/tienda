/* Barra fija COMPRAR AHORA + carrito al 85% (solo celular). Botón en rojo (#ff0014), más oscuro al tocarlo. */
(function () {
  var s = document.createElement('style');
  s.textContent = `@media(max-width:767px){#modal-cart.modal-right{width:85%!important;left:auto!important;right:0!important;box-shadow:-6px 0 20px rgba(0,0,0,.25)}.ia-b{position:fixed;left:0;right:0;bottom:0;z-index:1000;background:#fff;box-shadow:0 -2px 10px rgba(0,0,0,.1);padding-bottom:env(safe-area-inset-bottom)}.ia-c{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 12px;font-size:14px;color:#000;line-height:1.2;border-top:1px solid #eee}.ia-c:empty{display:none}.ia-k{display:block;width:100%;border:0;border-radius:0;margin:0;padding:16px 12px;background:#ff0014;color:#fff;font-weight:700;font-size:16px;letter-spacing:.06em;text-transform:uppercase;-webkit-appearance:none}.ia-k:active{background:#c8000f}.ia-k[disabled]{background:#999}body.ia-on{padding-bottom:var(--ia-h,100px)}body.ia-on .js-btn-fixed-bottom{bottom:calc(var(--ia-h,100px) + 15px)!important}body.ia-on .js-notification-cookie-banner{bottom:var(--ia-h,100px)!important}.ia-x{outline:2px solid #ff0014;outline-offset:4px;border-radius:6px}.ia-m{color:#ff0014;font-size:14px;margin:6px 0 10px}}@media(min-width:768px){.ia-b{display:none!important}}`;
  (document.head || document.documentElement).appendChild(s);
})();

(function(){if(!matchMedia('(max-width:767px)').matches)return;
function go(){var d=document,f=d.querySelector('.js-product-form'),a=f&&f.querySelector('.js-addtocart');if(!d.body.classList.contains('template-product')||!a||d.querySelector('.ia-b'))return;
var el={},run=0,q=function(s,r){return(r||d).querySelector(s)},n=function(s){return s.name.replace(/\D/g,'')};
function clr(){d.querySelectorAll('.ia-x').forEach(function(e){e.classList.remove('ia-x')});d.querySelectorAll('.ia-m').forEach(function(e){e.remove()})}
f.addEventListener('click',function(e){var b=e.target.closest('.js-insta-variant');if(b){el[b.getAttribute('data-variation-id')]=1;clr()}});
f.addEventListener('change',function(e){if(e.target.matches('select.js-variation-option')){el[n(e.target)]=1;clr()}});
var b=d.createElement('div');b.className='ia-b';b.innerHTML='<div class="ia-c"></div><button type="button" class="ia-k">Comprar ahora</button>';d.body.appendChild(b);d.body.classList.add('ia-on');
var c=q('.ia-c',b),k=q('.ia-k',b),ic='<svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="#000" stroke-width="1.4"><rect x="1" y="1" width="20" height="14" rx="2"/><path d="M1 5h20M4 11h5"/></svg>';
function up(){var p=q('.js-product-payments-container'),t='';if(p)t=(p.innerText||'').split('\n').map(function(s){return s.trim()}).filter(function(s){return/cuota/i.test(s)})[0]||'';
if(c.getAttribute('data-t')!==t){c.innerHTML=t?ic+'<span></span>':'';if(t)q('span',c).textContent=t;c.setAttribute('data-t',t)}
if(!run){var s=a.disabled||a.classList.contains('nostock');k.disabled=s;k.textContent=s?'Sin stock':'Comprar ahora'}d.body.style.setProperty('--ia-h',b.offsetHeight+'px')}
up();var o={subtree:1,childList:1,attributes:1,characterData:1};new MutationObserver(up).observe(f,o);var pe=q('.js-product-payments-container');if(pe)new MutationObserver(up).observe(pe,o);
k.addEventListener('click',function(){if(k.disabled)return;var g=[];f.querySelectorAll('select.js-variation-option').forEach(function(s){if(s.options.length>1&&!el[n(s)])g.push(n(s))});
if(g.length){clr();var op=q('.js-insta-variant[data-variation-id="'+g[0]+'"]',f),gr=(op&&op.parentElement)||q('select[name="variation['+g[0]+']"]',f)||f,m=d.createElement('div');gr.classList.add('ia-x');m.className='ia-m';m.textContent='Seleccioná tu talle';gr.parentNode.insertBefore(m,gr);scrollTo({top:m.getBoundingClientRect().top+pageYOffset-120,behavior:'smooth'});return}
run=1;k.disabled=true;k.textContent='Agregando...';var mc=d.getElementById('modal-cart'),of=d.getElementById('js-cross-selling-modal'),
sub=function(){var s=mc&&q('.js-cart-subtotal',mc);return s?s.innerText:''},op2=function(m){return!!(m&&m.classList.contains('modal-show'))},
pay=function(){run=0;up();if(!op2(mc)){var t=q('[data-toggle="#modal-cart"]');if(t)t.click()}},
s0=sub(),t0=Date.now(),ok=0,vo=0;a.click();
var iv=setInterval(function(){var t=Date.now();if(!ok){if(sub()!==s0||op2(mc)||op2(of))ok=t;else if(t-t0>1e4){clearInterval(iv);run=0;up()}return}
if(op2(of)){vo=1;k.textContent='Comprar ahora';return}if(t-ok>(vo?0:500)){clearInterval(iv);setTimeout(pay,vo?600:0)}},150)})}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
