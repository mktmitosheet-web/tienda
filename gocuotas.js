/* GoCuotas: cuota en producto y listado, oculta "24 x". Logos en img/. */
(function(){
var CUOTAS=6; // vale para toda la tienda, aunque GOcuotas informe otra cantidad (el 29/12/2026 seguia mandando 8)
var GO='https://mktmitosheet-web.github.io/tienda/img/gocuotas-logo.svg',OFF='https://mktmitosheet-web.github.io/tienda/img/gocuotas-15off.svg';
var css=document.createElement('style');
css.textContent='.js-max-installments-container{display:none!important}.gocuotas-info-container-product>div>div,.gc-ph>div>div{flex-wrap:wrap;row-gap:4px;flex:1;min-width:0}.item-price-container .js-payment-discount-price-product-container{display:inline-block;margin:0 0 0 6px;vertical-align:baseline}.item-price-container{container-type:inline-size}.gc-list-cuota{display:flex;align-items:center;flex-wrap:wrap;gap:.3em;margin:4px 0;font-size:12px;font-size:max(9px,min(12px,4.3cqw));line-height:1.3;color:#000}.gc-list-cuota .gc-go{height:1.6em;width:auto}.gc-list-cuota .gc-off{height:1.4em;width:auto}.gc-off-in{display:none}@container (max-width:230px){.gc-list-cuota{display:grid;grid-template-columns:auto 1fr;column-gap:6px;align-items:start;font-size:10px;margin:6px 0}.gc-list-cuota .gc-go{height:20px;margin-top:2px}.gc-list-cuota>span{line-height:1.25}.gc-list-cuota>.gc-off{display:none}.gc-list-cuota .gc-pw{white-space:nowrap}.gc-list-cuota .gc-off-in{display:inline-block;height:12px;width:auto;vertical-align:-2px;margin-left:4px}}html body .gc-list-cuota{color:#000!important}html body .gcs-btn{color:#111!important}html body .gcs-btn svg{stroke:#111!important}html body .gcs-btn small{color:#666!important}html body .price-compare{color:#000!important;opacity:1!important;text-decoration-color:#000!important}';
(document.head||document.documentElement).appendChild(css);
function fmt(n){return '$'+n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2});}
function num(el){return parseFloat(el.textContent.replace(/[^\d,]/g,'').replace(',','.'));}
function prodTxt(n,v){return '<strong class="js-gocuotas-max">'+n+'</strong> cuotas <strong style="color:#EE2A7B">SIN INTERÉS</strong> de <strong>'+fmt(v/n)+'</strong> con débito';}
function product(){
var pe=document.getElementById('price_display');if(!pe)return;
var v=num(pe);if(!v)return;
var real=document.querySelector('.gocuotas-info-container-product span');
var ph=document.querySelector('.gc-ph');
if(real){
if(ph)ph.parentNode.removeChild(ph);
var box=real.closest('.gocuotas-info-container-product');
box.querySelectorAll('img').forEach(function(i){if(i.getAttribute('data-gc'))return;if(/logo/.test(i.src))i.src=GO;else if(/coupon/.test(i.src))i.src=OFF;i.setAttribute('data-gc','1');});
var n=CUOTAS,k=n+'|'+v;
if(real.getAttribute('data-gc')!==k||real.textContent.indexOf(n+' cuotas')!==0){real.innerHTML=prodTxt(n,v);real.setAttribute('data-gc',k);}
return;
}
var pc=document.querySelector('.js-product-payments-container');if(!pc)return;
if(!ph){ph=document.createElement('div');ph.className='col-12 mb-2 gc-ph';ph.setAttribute('style','padding:0!important;margin-bottom:16px!important');ph.innerHTML='<div style="display:flex;align-items:center;gap:6px"><img src="'+GO+'" alt="GOcuotas" style="height:25px;width:auto"><div style="display:inline-flex;align-items:center;gap:6px"><span class="gc-ph-t" style="white-space:nowrap"></span><img src="'+OFF+'" alt="15% OFF" style="width:70px;height:auto;display:block"></div></div>';pc.insertBefore(ph,pc.firstChild);}
var s=ph.querySelector('.gc-ph-t'),k2=CUOTAS+'|'+v;
if(s.getAttribute('data-gc')!==k2){s.innerHTML=prodTxt(CUOTAS,v);s.setAttribute('data-gc',k2);}
}
/* Ventana "Ver mas detalles" (medios de pago): la fila de GOcuotas viene con la cantidad que informa GOcuotas. */
function modal(){
var filas=[].slice.call(document.querySelectorAll('tr[id^="installment_GOcuotas_"]'));
var ya=filas.some(function(f){return f.id==='installment_GOcuotas_'+CUOTAS;});
filas.forEach(function(f){
var orig=parseInt(f.id.split('_').pop(),10);if(!(orig>CUOTAS))return;
if(ya){f.style.setProperty('display','none','important');return;}
var a=f.querySelector('.js-installment-amount'),p=f.querySelector('.js-installment-price'),t=f.querySelector('.js-installment-total-price');
var v=t&&num(t);if(!a||!p||!v)return;
var txt=fmt(v/CUOTAS);
if(a.textContent.trim()!==String(CUOTAS))a.textContent=CUOTAS;
if(p.textContent.trim()!==txt)p.textContent=txt;
});
}
function list(){
document.querySelectorAll('.item-price-container').forEach(function(pc){
var p=pc.querySelector('.js-price-display');if(!p)return;
var d=pc.querySelector('.js-payment-discount-price-product-container');
if(d&&p.nextElementSibling!==d)p.after(d);
var v=num(p);if(!v)return;
var g=pc.querySelector('.gc-list-cuota');
if(!g){g=document.createElement('div');g.className='gc-list-cuota';pc.appendChild(g);}
var key=String(v);if(g.getAttribute('data-gc')===key)return;
g.innerHTML='<img class="gc-go" src="'+GO+'" alt="GOcuotas"><span><strong>'+CUOTAS+'</strong> cuotas <strong style="color:#EE2A7B">SIN INTERÉS</strong> de <span class="gc-pw"><strong>'+fmt(v/CUOTAS)+'</strong><img class="gc-off-in" src="'+OFF+'" alt="15% OFF"></span></span><img class="gc-off" src="'+OFF+'" alt="15% OFF">';
g.setAttribute('data-gc',key);
});
}
function run(){try{modal();}catch(e){}try{product();}catch(e){}try{list();}catch(e){}}
var q=0;function sched(){if(!q)q=requestAnimationFrame(function(){q=0;run();});}
new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
document.addEventListener('DOMContentLoaded',run);
run();
})();
