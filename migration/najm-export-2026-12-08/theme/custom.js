(function(){
  if(window.__ibMag)return;window.__ibMag=1;
  var U='https://ibrand.com.sa/ar/pages/lp1304367330/1029586759',n=0;
  var s=document.createElement('style');
  s.textContent='a.ib-mag{display:inline-flex!important;align-items:center;gap:4px;border:1.5px solid #ec699e;color:#ee2a67!important;background:#fff5f8;border-radius:999px;padding:4px 10px!important;font-weight:800;line-height:1.3;margin-inline-start:2px;white-space:nowrap;transition:all .2s}a.ib-mag::before{content:"\\1F4D6";font-size:14px}a.ib-mag:hover{background:#ec699e;color:#fff!important}.global-tabs--item:has(>a.ib-mag){order:-1}.main-menu:has(.ib-mag)>li.root-level>a:not(.ib-mag):not([href*="c875118918"]){padding-inline:8px!important}';
  document.head.appendChild(s);
  function go(){
    try{
      var d=document.querySelector('.main-menu>li.root-level>a[href*="c875118918"]');
      if(d&&!document.querySelector('.main-menu .ib-mag')){
        var li=document.createElement('li');
        li.className='!hidden lg:!block root-level lg:!inline-block';
        li.innerHTML='<a class="ib-mag" href="'+U+'"><span>المجلة</span></a>';
        d.parentElement.insertAdjacentElement('afterend',li);
      }
      var m=document.querySelector('.global-tabs--item>a[href*="c875118918"]');
      if(m&&!document.querySelector('.global-tabs .ib-mag')){
        var x=document.createElement('div');
        x.className='global-tabs--item mx-1';
        x.innerHTML='<a class="ib-mag block py-1 px-2.5" href="'+U+'"><span>مجلة العروض</span></a>';
        m.parentElement.insertAdjacentElement('afterend',x);
      }
    }catch(e){}
    if(++n<6)setTimeout(go,1200);
  }
  go();
})();
/* iBrand: تصغير الهللات في الأسعار (نسخة 2) */
(function(){try{
if(window.__ibHl)return;window.__ibHl=1;
var Z='\u200b',st=document.createElement('style');
st.textContent='ib-hl{display:inline;font-size:.6em!important;vertical-align:.5em;line-height:1;color:inherit!important;font-weight:inherit!important;text-decoration:none!important}';
document.head.appendChild(st);
var re=/^(\s*[\d,\u0660-\u0669]+)([.\u066b][\d\u0660-\u0669]{1,2})(\s*)$/;
function run(){
document.querySelectorAll('ib-hl').forEach(function(s){var p=s.previousSibling;if(!p||p.nodeType!==3||p.data.slice(-1)!==Z){var par=s.parentNode;s.remove();par&&par.normalize()}});
document.querySelectorAll('i.sicon-sar').forEach(function(ic){
var t=ic.previousSibling;if(!t||t.nodeType!==3)return;
var m=t.data.match(re);if(!m)return;
try{if((getComputedStyle(ic.parentNode).textDecorationLine||'').indexOf('line-through')>-1)return}catch(e){}
var s=document.createElement('ib-hl');s.textContent=m[2];
t.data=m[1]+Z;
ic.parentNode.insertBefore(s,ic);
if(m[3])ic.parentNode.insertBefore(document.createTextNode(m[3]),ic);
});}
var tm;function q(){clearTimeout(tm);tm=setTimeout(run,120)}
run();
new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
}catch(e){}})();
/* iBrand 3D pharmacy → Salla cart bridge.
   Paste this into Salla: Store design → (active theme) → Custom JS.
   When a visitor arrives from the 3D pharmacy with a link like
   https://ibrand.com.sa/ar/cart#ib3d=123:2,456:1
   the listed products are added to their cart, then the cart page opens. */
(function () {
  var m = location.hash.match(/ib3d=([0-9:,]+)/);
  if (!m) return;
  var items = m[1].split(',').slice(0, 60).map(function (s) {
    var a = s.split(':'); return { id: parseInt(a[0], 10), quantity: Math.min(10, Math.max(1, parseInt(a[1], 10) || 1)) };
  }).filter(function (i) { return i.id > 0; });
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  if (!items.length) return;
  var box = document.createElement('div');
  box.setAttribute('style', 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.92);font:700 18px Tahoma,sans-serif;color:#c9518b;direction:rtl');
  box.textContent = 'جاري إضافة منتجاتك من صيدلية اي براند 3D…';
  (document.body || document.documentElement).appendChild(box);
  var tries = 0;
  (function wait() {
    if (window.salla && salla.cart && salla.cart.api && salla.cart.api.addItem) return run();
    if (++tries > 80) { box.remove(); return; }
    setTimeout(wait, 150);
  })();
  function run() {
    var chain = Promise.resolve(), ok = 0;
    items.forEach(function (it) {
      chain = chain.then(function () { return salla.cart.api.addItem({ id: it.id, quantity: it.quantity }).then(function () { ok++; }).catch(function () {}); });
    });
    chain.then(function () {
      box.textContent = ok ? 'تمت إضافة ' + ok + ' منتج إلى سلتك' : 'تعذرت إضافة المنتجات، جرّب مرة ثانية';
      setTimeout(function () { location.replace('/ar/cart'); }, 700);
    });
  }
})();
(function(){
  if(window.__ibRestore)return;window.__ibRestore=1;
  function need(el,c){
    return (c.indexOf('<style')>-1&&!el.querySelector('style'))||
           (c.indexOf('<script')>-1&&!el.querySelector('script'))||
           (c.indexOf('onerror=')>-1&&!el.querySelector('[onerror]'));
  }
  function scan(){
    var L=document.querySelectorAll('[component-name="html-content"]');
    for(var i=0;i<L.length;i++){
      var el=L[i],c=el.config;
      if(typeof c==='string'){try{c=JSON.parse(c)}catch(e){c=null}}
      c=c&&c.code;
      if(!c||!el.updateComplete||!el.childNodes.length)continue;
      if(need(el,c))el.innerHTML=c;
    }
  }
  var n=0,iv=setInterval(function(){scan();if(++n>200)clearInterval(iv)},300);
  scan();
})();
;(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/yaserflafly1-creator/ibrand-ima@418ee48f36678a0d5336a9cd91c725719f737c51/ask/ask.js';s.async=true;document.head.appendChild(s)})();
;(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/yaserflafly1-creator/ibrand-ima@bj5-frames/boot.js?d='+Math.floor(Date.now()/216e5);s.async=true;document.head.appendChild(s)})();