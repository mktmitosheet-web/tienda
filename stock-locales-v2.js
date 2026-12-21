/* Stock en locales (consulta a Hub Mito). Solo en páginas de producto.
   v2: renglón debajo de los talles que dice solo, según el talle elegido, en cuántos locales está
   ("Talle 38: disponible en 4 locales · Ver cuáles"), y botón "Ver stock en locales" con borde para que se vea como botón.
   Los dos abren el mismo panel con los locales. */
(function(){
if(location.pathname.indexOf('/productos/')===-1)return;
var API='https://hub-mito.vercel.app/api/sql/stock-publico?articulo=';
// Locales: código de Hub Mito -> nombre, dirección y coordenadas (para ordenar por cercanía)
var LOCS={
"MUNOZ":{n:"Indonesia Galería Muñoz",a:"9 de Julio 40 - Córdoba Capital",g:[-31.41461,-64.18407]},
"LIBERD":{n:"Indonesia Libertad - Rodriguez del Busto",a:"Damian Garat 3255 - Córdoba Capital",g:[-31.36091,-64.20954]},
"RUTA9D2":{n:"Indonesia Libertad Sabattini - Ruta 9",a:"Av. Amadeo Sabattini 3250 - Córdoba Capital",g:[-31.43306,-64.14342]},
"RIVERAD":{n:"Indonesia Paseo Rivera",a:"Av. Agrim Enrique Bodereau 7571 - Córdoba Capital",g:[-31.33475,-64.28824]},
"NVOCED":{n:"Indonesia Nuevocentro Shopping",a:"Duarte Quirós 1400 - Córdoba Capital",g:[-31.41289,-64.20385]},
"WALMARTD":{n:"Indonesia Chango Mas",a:"Mauricio Yadarola 1699 - Córdoba Capital",g:[-31.39309,-64.1596]},
"BUSTOD":{n:"Indonesia Dinosaurio Mall",a:"Rodríguez de Busto 4086 - Córdoba Capital",g:[-31.36708,-64.21933]},
"ESPINOD":{n:"Indonesia Paseo Del Jockey",a:"Elías Yofre 1050 - Córdoba Capital",g:[-31.45095,-64.18029]},
"DINOD":{n:"Indonesia Dinosaurio Mall Ruta 20",a:"Av. Fuerza Aerea Argentina 1700 - Córdoba Capital",g:[-31.42865,-64.21217]},
"VCPD":{n:"Indonesia Villa Carlos Paz",a:"9 de Julio 20 - Villa Carlos Paz",g:[-31.4209,-64.49952]},
"9DEJULIO":{n:"Indonesia 9 de Julio",a:"9 de Julio 130 - Córdoba Capital",g:[-31.41427,-64.18529],x:1}
// 9DEJULIO (x:1) solo se muestra si es el único local con stock de esa combinación color/talle.
// Ocultos por ahora, sin dirección cargada: CFD Captain Fin Bustos, CFPO Captain Fin Patio Olmos, CFR4 Captain Fin Río Cuarto, CFRA Captain Fin Rivera Indarte, CFR9 Captain Fin Ruta 9, GPAZD General Paz Outlet
};
var me=null;
function km(a,b){var R=6371,dLa=(b[0]-a[0])*Math.PI/180,dLo=(b[1]-a[1])*Math.PI/180,x=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(dLo/2)*Math.sin(dLo/2);return 2*R*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));}
function fmtKm(d){return d<1?Math.round(d*1000)+' m':(d<10?d.toFixed(1).replace('.',','):Math.round(d))+' km';}
var CSS='.gcs-btn{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border:1.5px solid #111;border-radius:8px;padding:12px 14px;margin:4px 0 16px;cursor:pointer;font:inherit;font-size:15px;font-weight:700;color:#111;text-align:left}.gcs-btn:hover{background:#fafafa}.gcs-btn svg{flex:none}.gcs-btn>svg:first-child{color:#ff0014}.gcs-btn .gcs-chev{margin-left:auto}.gcs-btn small{display:block;font-weight:400;font-size:12px;color:#666;margin-top:2px}'
+'.gcs-linew{margin:2px 0 8px}.gcs-line{display:flex;align-items:center;gap:8px;width:100%;background:#eef8f1;border:0;border-radius:6px;padding:10px 12px;cursor:pointer;font:inherit;font-size:13px;line-height:1.35;color:#111;text-align:left}.gcs-line .gcs-dot{width:9px;height:9px;border-radius:50%;background:#1d9a4a;flex:none}.gcs-line u{margin-left:auto;padding-left:8px;font-weight:700;white-space:nowrap}.gcs-line.no,.gcs-line.wait{background:#f3f3f3;color:#555}.gcs-line.no .gcs-dot,.gcs-line.wait .gcs-dot{background:#b5b5b5}.gcs-linew[hidden]{display:none}'
+'.gcs-ov{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483646;opacity:0;transition:opacity .2s}.gcs-ov.on{opacity:1}'
+'.gcs-panel{position:fixed;top:0;right:0;height:100%;width:min(440px,100%);background:#fff;z-index:2147483647;transform:translateX(100%);transition:transform .25s ease;display:flex;flex-direction:column;font-size:14px;color:#111}.gcs-panel.on{transform:none}'
+'@media(max-width:767px){.gcs-panel{top:auto;bottom:0;height:88%;width:100%;border-radius:14px 14px 0 0;transform:translateY(100%)}}'
+'.gcs-head{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid #eee}.gcs-head h3{margin:0;font-size:16px;letter-spacing:.04em;text-transform:uppercase;font-weight:600}.gcs-x{background:none;border:0;font-size:28px;line-height:1;cursor:pointer;color:#111;padding:0 4px}'
+'.gcs-body{padding:16px 20px 24px;overflow:auto;flex:1}.gcs-sub{color:#555;margin:0 0 14px}.gcs-lbl{font-weight:700;font-size:12px;letter-spacing:.06em;text-transform:uppercase;margin:16px 0 8px}'
+'.gcs-opts{display:flex;flex-wrap:wrap;gap:8px}.gcs-opt{border:1px solid #bbb;background:#fff;border-radius:4px;padding:8px 12px;cursor:pointer;font:inherit;font-size:13px;color:#111}.gcs-opt.sel{border-color:#111;box-shadow:inset 0 0 0 1px #111;font-weight:700}.gcs-opt:disabled{color:#bbb;border-color:#e3e3e3;text-decoration:line-through;cursor:default}'
+'.gcs-sum{margin:20px 0 8px;font-weight:600}.gcs-list{list-style:none;margin:0;padding:0;border-top:1px solid #eee}.gcs-list li{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #eee}.gcs-tag{font-size:12px;font-weight:600;padding:3px 8px;border-radius:20px;white-space:nowrap}.gcs-ok{background:#e7f6ec;color:#1d7a3a}.gcs-low{background:#fff2e0;color:#b25e00}'
+'.gcs-sumrow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:20px 0 8px}.gcs-sumrow .gcs-sum{margin:0}.gcs-geo{display:inline-flex;align-items:center;gap:5px;background:none;border:1px solid #111;border-radius:20px;padding:5px 10px;font:inherit;font-size:12px;font-weight:600;color:#111;cursor:pointer;white-space:nowrap}.gcs-geomsg{font-size:12px;color:#b25e00}.gcs-geomsg:empty{display:none}'
+'.gcs-loc{display:flex;flex-direction:column;gap:2px;min-width:0}.gcs-loc b{font-weight:600}.gcs-loc em{font-style:normal;font-size:11px;font-weight:700;color:#fff;background:#111;border-radius:10px;padding:1px 7px;margin-left:4px;vertical-align:1px}.gcs-loc small{color:#666;font-size:12px}.gcs-loc a{font-size:12px;color:#111;text-decoration:underline;width:max-content}'
+'.gcs-empty{color:#666;padding:12px 0}.gcs-note{display:flex;gap:8px;background:#f2f2f2;border-radius:6px;padding:10px 12px;margin-top:18px;font-size:12px;color:#444}';
var STORE='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9c0 1.4 1.1 2.5 2.5 2.5S8 10.4 8 9c0 1.4 1.1 2.5 2.5 2.5h3C14.9 11.5 16 10.4 16 9c0 1.4 1.1 2.5 2.5 2.5S21 10.4 21 9"/><path d="M4.5 11.3V20h15v-8.7"/><path d="M10 20v-5h4v5"/></svg>';
var PIN='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
var CHEV='<svg class="gcs-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function cods(){var n=(window.LS&&LS.product&&LS.product.name)||(document.querySelector('.js-product-name')||{}).textContent||'',r=[],m,re=/\(\s*([A-Z]{1,4}\d{4,8}[A-Z]{0,3}|\d{6,8})\s*\)|\b([A-Z]{2}\d{6}[A-Z]{0,3})\b/gi;while(m=re.exec(n)){m=(m[1]||m[2]).toUpperCase();if(r.indexOf(m)<0)r.push(m);}return r;}
function articulo(){return cods()[0]||null;}
function variants(){try{return JSON.parse(document.querySelector('[data-variants]').getAttribute('data-variants'))||[];}catch(e){return [];}}
function groupIdx(word){var gs=[].slice.call(document.querySelectorAll('.js-product-variants-group'));for(var i=0;i<gs.length;i++){var l=gs[i].querySelector('label');if(l&&l.textContent.toUpperCase().indexOf(word)>-1)return i;}return -1;}
function selected(i){var gs=document.querySelectorAll('.js-product-variants-group');var g=gs[i];if(!g)return null;var s=g.querySelector('.js-insta-variant.selected');if(s)return s.getAttribute('data-option');var sel=g.querySelector('select');return sel?sel.value:null;}
// Arma la lista de variantes de Tiendanube con su color y talle de Hub Mito (sacados del SKU "02-_-XS")
function model(){var ci=groupIdx('COLOR'),ti=groupIdx('TALLE');if(ti<0)ti=ci===0?1:0;var out=[];variants().forEach(function(v){var p=String(v.sku||'').split('-_-');if(p.length<2)return;out.push({c:p[0],t:p[1],cl:ci>-1?v['option'+ci]:'',tl:v['option'+ti]||p[1]});});return {v:out,ci:ci,ti:ti};}
var data=null,M=null,col=null,tal=null,btn,ov,pn,lw,ln;
function stockOf(c,t){if(!data||!data.locales)return [];var r=[];for(var k in data.locales){if(!LOCS[k])continue;var n=0;data.locales[k].forEach(function(x){if((!c||x.color===c)&&(!t||x.talle===t))n+=x.stock;});if(n>0)r.push([k,n]);}if(r.some(function(e){return !LOCS[e[0]].x;}))r=r.filter(function(e){return !LOCS[e[0]].x;});return r.sort(function(a,b){return b[1]-a[1];});}
function uniq(arr,key){var s={},o=[];arr.forEach(function(x){if(!s[x[key]]){s[x[key]]=1;o.push(x);}});return o;}
function render(msg){var b=pn.querySelector('.gcs-body');var h='<p class="gcs-sub">Elegí color y talle para ver en qué locales lo tenemos.</p>';
if(msg){b.innerHTML=h+'<div class="gcs-empty">'+msg+'</div>';return;}
var colors=uniq(M.v,'c').filter(function(x){return x.cl;});
if(colors.length>1||(colors.length===1&&colors[0].cl)){h+='<div class="gcs-lbl">Color</div><div class="gcs-opts">'+colors.map(function(x){return '<button type="button" class="gcs-opt'+(x.c===col?' sel':'')+'" data-c="'+esc(x.c)+'"'+(stockOf(x.c,null).length?'':' disabled')+'>'+esc(x.cl)+'</button>';}).join('')+'</div>';}
var tallas=uniq(M.v.filter(function(x){return !col||x.c===col;}),'t');
h+='<div class="gcs-lbl">Talle</div><div class="gcs-opts">'+tallas.map(function(x){return '<button type="button" class="gcs-opt'+(x.t===tal?' sel':'')+'" data-t="'+esc(x.t)+'"'+(stockOf(col,x.t).length?'':' disabled')+'>'+esc(x.t)+'</button>';}).join('')+'</div>';
if(tal){var rows=stockOf(col,tal);
if(me)rows.forEach(function(r){var L=LOCS[r[0]];r[2]=L&&L.g?km(me,L.g):null;});
if(me)rows.sort(function(a,b){return (a[2]==null?1e9:a[2])-(b[2]==null?1e9:b[2]);});
h+='<div class="gcs-sumrow"><div class="gcs-sum">'+(rows.length?'Disponible en '+rows.length+(rows.length===1?' local':' locales'):'Sin stock en locales para esta combinación')+'</div>'+(rows.length&&navigator.geolocation?'<button type="button" class="gcs-geo">'+PIN+(me?'Ordenado por cercanía':'Ver los más cercanos')+'</button>':'')+'</div><div class="gcs-geomsg"></div><ul class="gcs-list">'+rows.map(function(r,i){var L=LOCS[r[0]]||{n:r[0]};
return '<li><div class="gcs-loc"><b>'+esc(L.n)+(me&&i===0&&r[2]!=null?' <em>Más cerca</em>':'')+'</b>'+(L.a?'<small>'+esc(L.a)+(r[2]!=null?' · a '+fmtKm(r[2]):'')+'</small>':'')+(L.a?'<a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(L.n+', '+L.a)+'" target="_blank" rel="noopener">Cómo llegar</a>':'')+'</div><span class="gcs-tag '+(r[1]>=2?'gcs-ok">Disponible':'gcs-low">Última unidad')+'</span></li>';}).join('')+'</ul>';}
else h+='<div class="gcs-empty">Elegí un talle para ver los locales.</div>';
h+='<div class="gcs-note"><span>ⓘ</span><span>El stock es orientativo y se actualiza durante el día.</span></div>';b.innerHTML=h;}
function preselect(){M=model();var cl=M.ci>-1?selected(M.ci):null,tl=selected(M.ti);col=null;tal=null;M.v.forEach(function(x){if(cl&&x.cl===cl)col=x.c;if(tl&&x.tl===tl)tal=x.t;});if(!col&&M.v.length)col=M.v[0].c;}
// Renglón debajo de los talles: se actualiza solo cuando cambian el talle o el color.
function talleTxt(){var gs=document.querySelectorAll('.js-product-variants-group'),g=gs[M?M.ti:-1];var s=g&&g.querySelector('.js-insta-variant.selected');if(s){var a=s.querySelector('.ar-talle');return (a||s).textContent.replace(/\s+/g,' ').trim();}var sel=g&&g.querySelector('select');return sel?sel.value:'';}
function updateLine(){if(!ln)return;
if(!data){ln.className='gcs-line wait';ln.innerHTML='<span class="gcs-dot"></span><span>Consultando stock en locales…</span>';lw.hidden=false;return;}
preselect();if(!M.v.length){lw.hidden=true;return;}lw.hidden=false;
if(!tal){ln.className='gcs-line no';ln.innerHTML='<span class="gcs-dot"></span><span>Elegí tu talle y te decimos en qué locales está</span>';return;}
var n=stockOf(col,tal).length,t=esc(talleTxt()||tal);
if(n){ln.className='gcs-line';ln.innerHTML='<span class="gcs-dot"></span><span>Talle <b>'+t+'</b>: disponible en <b>'+n+(n===1?' local':' locales')+'</b></span><u>Ver '+(n===1?'cuál':'cuáles')+'</u>';}
else{ln.className='gcs-line no';ln.innerHTML='<span class="gcs-dot"></span><span>Talle <b>'+t+'</b>: sin stock en locales</span><u>Ver otros talles</u>';}}
function open(){preselect();ov.hidden=pn.hidden=false;requestAnimationFrame(function(){ov.classList.add('on');pn.classList.add('on');});document.documentElement.style.overflow='hidden';
if(data){render();return;}render('Consultando stock…');
fetchData().then(function(){if(!pn.hidden)render();}).catch(function(){req=null;if(!pn.hidden)render('No pudimos consultar el stock en este momento. Probá de nuevo en unos minutos.');});}
var req=null;
function get(){var c=cods(),i=0;function t(){return fetch(API+encodeURIComponent(c[i])).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){if(!j||!j.locales)throw 0;return j;}).catch(function(e){if(++i<c.length)return t();throw e;});}return t();}
function fetchData(){if(!req)req=get().catch(function(){return new Promise(function(r){setTimeout(r,1200);}).then(get);}).then(function(j){data=j;return j;});return req;}
function prefetch(){fetchData().then(updateLine).catch(function(){req=null;if(lw)lw.hidden=true;});}
function close(){ov.classList.remove('on');pn.classList.remove('on');document.documentElement.style.overflow='';setTimeout(function(){ov.hidden=pn.hidden=true;},250);}
function init(){if(btn||!articulo())return;var a=document.querySelector('#product_form .js-addtocart');var row=a&&a.closest('.form-row');if(!row)return;
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
btn=document.createElement('button');btn.type='button';btn.className='gcs-btn';btn.innerHTML=STORE+'<span>Ver stock en locales<small>Consultá en qué sucursal está tu talle</small></span>'+CHEV;row.parentNode.insertBefore(btn,row.nextSibling);
var gs=document.querySelectorAll('.js-product-variants-group'),tg=gs[(model().ti)]||gs[gs.length-1];
if(tg){lw=document.createElement('div');lw.className='gcs-linew col-12';ln=document.createElement('button');ln.type='button';lw.appendChild(ln);tg.parentNode.insertBefore(lw,tg.nextSibling);ln.addEventListener('click',open);updateLine();
var up=function(e){if(e.target.closest&&e.target.closest('.js-product-variants-group'))setTimeout(updateLine,60);};document.addEventListener('click',up);document.addEventListener('change',up);}
ov=document.createElement('div');ov.className='gcs-ov';ov.hidden=true;pn=document.createElement('div');pn.className='gcs-panel';pn.hidden=true;pn.setAttribute('role','dialog');pn.setAttribute('aria-modal','true');pn.setAttribute('aria-label','Stock en locales');
pn.innerHTML='<div class="gcs-head"><h3>Stock en locales</h3><button type="button" class="gcs-x" aria-label="Cerrar">×</button></div><div class="gcs-body"></div>';document.body.appendChild(ov);document.body.appendChild(pn);
pn.addEventListener('click',function(e){var b=e.target.closest('.gcs-opt');if(b&&!b.disabled){if(b.getAttribute('data-c')){col=b.getAttribute('data-c');if(!stockOf(col,tal).length)tal=null;}else tal=b.getAttribute('data-t');render();}if(e.target.closest('.gcs-x'))close();
if(e.target.closest('.gcs-geo')&&!me){var m=pn.querySelector('.gcs-geomsg');m.textContent='Buscando tu ubicación…';navigator.geolocation.getCurrentPosition(function(p){me=[p.coords.latitude,p.coords.longitude];render();},function(){m.textContent='No pudimos acceder a tu ubicación. Revisá el permiso de ubicación del navegador.';},{enableHighAccuracy:false,timeout:10000,maximumAge:600000});}});
ov.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pn.hidden)close();});btn.addEventListener('click',open);
prefetch();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
