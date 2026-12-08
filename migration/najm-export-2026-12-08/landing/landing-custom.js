/* Custom JS of every landing page (same code on magazine 1029586759; assumed same on the others). Served by Salla from
   https://cdn.assets.salla.network/themes/customization/1972477543/lp/<page_id>.js */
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
