/* iBrand product-card extras: "Best Seller" badge (top sellers from Salla, refreshed every 12h) + rating pill */
(function(){
if(window.__ibCards)return;window.__ibCards=1;
var EN=/^\/en(\/|$)/.test(location.pathname)||(document.documentElement.lang||'').toLowerCase().indexOf('en')===0;
var TXT=EN?'Best Seller':'الأكثر مبيعاً',KEY='ibBestIds',TTL=12*36e5,MAX=24,best={},R={},pend={},calls=0,tm=0,ft=0;
var CROWN='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#202848" d="M2.500 19h19v2h-19zM2 7.500l5 4 5-7 5 7 5-4-1.800 9.500H3.800z"/></svg>';
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffb703" d="M12 2.500l2.900 6.200 6.600.800-4.900 4.600 1.300 6.600L12 17.400l-5.900 3.300 1.300-6.600L2.500 9.500l6.600-.800z"/></svg>';
var css='.ib-best,.ib-rate{position:absolute;z-index:3;bottom:8px;display:inline-flex;align-items:center;gap:4px;font-family:inherit;font-size:11px;font-weight:800;line-height:1;border-radius:999px;padding:5px 9px;white-space:nowrap;pointer-events:none;overflow:hidden}.ib-best{'+(EN?'left':'right')+':8px;background:linear-gradient(135deg,#ffe08a,#ffc93c);color:#202848;box-shadow:0 3px 8px rgba(32,40,72,.2);direction:'+(EN?'ltr':'rtl')+'}.ib-rate{'+(EN?'right':'left')+':8px;background:#fff;color:#202848;border:1px solid #ffe2a0;box-shadow:0 2px 6px rgba(32,40,72,.12);direction:ltr}.ib-rate small{font-size:10px;font-weight:600;color:#7b8096}.ib-best svg,.ib-rate svg{width:12px;height:12px;flex:none}.ib-best:after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);animation:ibBestSh 3.2s ease-in-out 1.200s 2}@keyframes ibBestSh{to{left:130%}}@media(prefers-reduced-motion:reduce){.ib-best:after{display:none}}@media(max-width:767px){.ib-best,.ib-rate{font-size:10px;padding:4px 7px;bottom:6px}.ib-best{'+(EN?'left':'right')+':6px}.ib-rate{'+(EN?'right':'left')+':6px}.ib-best svg,.ib-rate svg{width:10px;height:10px}.ib-rate small{display:none}}';
function pid(c){var m=/(\d{5,})$/.exec(c.id||'');if(m)return m[1];var a=c.querySelector('a[href]'),h=a&&a.getAttribute('href');m=h&&/\/p(\d+)(?:[\/?#]|$)/.exec(h);return m?m[1]:''}
function rt(p){if(!p)return null;var r=p.rating||{},s=+(r.stars||r.rate||r.average||0),n=+(r.count||r.total||0);return{s:s,n:n}}
function prop(c){var p=null;try{p=c.product;if(typeof p==='string')p=JSON.parse(p)}catch(e){p=null}if(!p){try{var a=c.getAttribute('product');if(a)p=JSON.parse(a)}catch(e){}}return p&&p.rating?rt(p):null}
function box(c){var b=c.querySelector('.s-product-card-image')||c;try{if(getComputedStyle(b).position==='static')b.style.position='relative'}catch(e){}return b}
function mark(){var L=document.querySelectorAll('.s-product-card-entry');for(var k=0;k<L.length;k++){var c=L[k],id=pid(c);if(!id)continue;
 if(best[id]&&!c.querySelector('.ib-best')){var b=document.createElement('span');b.className='ib-best';b.innerHTML=CROWN;b.appendChild(document.createTextNode(TXT));box(c).appendChild(b)}
 if(c.querySelector('.ib-rate'))continue;var r=R[id];if(r===undefined){r=prop(c);if(r)R[id]=r;else{if(!pend[id]){pend[id]=1;clearTimeout(ft);ft=setTimeout(fetchR,400)}continue}}
 if(r&&r.n>0&&r.s>0){var e=document.createElement('span');e.className='ib-rate';e.innerHTML=STAR+(Math.round(r.s*10)/10).toFixed(1)+'<small>('+r.n+')</small>';box(c).appendChild(e)}}}
function fetchR(){var ids=Object.keys(pend).filter(function(i){return pend[i]===1});if(!ids.length||calls>=3)return;calls++;ids=ids.slice(0,20);ids.forEach(function(i){pend[i]=2});
 try{salla.api.product.fetch({source:'selected',source_value:ids.map(Number)}).then(function(res){(res&&res.data||[]).forEach(function(p){R[String(p.id)]=rt(p)||{s:0,n:0}});ids.forEach(function(i){if(R[i]===undefined)R[i]={s:0,n:0}});mark();if(Object.keys(pend).some(function(i){return pend[i]===1}))fetchR()}).catch(function(){})}catch(e){}}
function go(){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);mark();new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(mark,200)}).observe(document.body,{childList:true,subtree:true})}
function setBest(i){i.forEach(function(x){best[x]=1});mark()}
function loadBest(){try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&Date.now()-c.t<TTL&&c.i&&c.i.length){setBest(c.i);return}}catch(e){}
 try{salla.api.product.fetch({source:'sales',limit:MAX}).then(function(r){var i=(r&&r.data||[]).slice(0,MAX).map(function(p){return String(p.id)});if(!i.length)return;try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),i:i}))}catch(e){}setBest(i)}).catch(function(){})}catch(e){}}
var n=0;(function boot(){if(!(window.salla&&salla.api&&salla.api.product&&document.body)){if(++n<80)setTimeout(boot,300);return}go();loadBest()})();
})();
