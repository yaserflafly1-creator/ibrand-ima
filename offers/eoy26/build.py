import json, sys
C = 'https://cdn.jsdelivr.net/gh/yaserflafly1-creator/ibrand-ima@ccb393e6150a42620c75d421e3e17716b5fc2b4a/offers/eoy26/'
D15 = '2026-12-16T00:00:00+03:00'   # offers end 15/12 (per offer file 08122026)
D5J = '2027-01-06T00:00:00+03:00'   # Care Expo ends 5/1
D31M = '2027-04-01T00:00:00+03:00'  # 31/3/2027
D20 = '2026-12-20T09:00:00+03:00'   # discounts confirmed live 20/12 09:00
# key: [alt, link, hide-at, on, show-from]
I = {
 'bj-jumbo': ['بيبي جوي حفاضات جامبو', '-/c1853063281', D5J, 1, D20],  # 79.95
 'bj-olive': ['بيبي جوي أوليف', '-/c1853063281', D5J, 1, D20],  # 1+50%
 'humana': ['هيومانا بيبي ميل', '-/c1260492666', D5J, 1, D20],  # 1+40%
 'fabimilk': ['فابي ميلك 2 و 3', 'fabi/brand-1145459362', D5J, 1],  # 15% on 900/1700
 'similac1': ['سيميلاك جولد 1 - 1600 جم', '-/c1569802879', D5J, 1, D20],  # 15%
 'nan3': ['نان حليب أطفال 2 و 3', '-/c2034534521', D5J, 1, D20],  # 10%
 'mrtommy': ['مستر تومي', '-/c796813688', D5J, 1, D20],  # 50%
 'nido1': ['نيدو 1 بلس بالعسل', 'nido-baby-formula-no-1-plus-honey-natural-1-3-years-1800-g/p231600668', D5J, 1],  # old design
 'bj-wipes': ['مناديل بيبي جوي', '-/c1853063281', D5J, 1, D20],  # 1+50%
 'babyskin': ['بيبي سكين', 'baby-skin/brand-354145697', D5J, 1],  # 1+50%
 'johnson': ['جونسون شامبو أطفال', '-/c837749885', D5J, 1, D20],  # old design
 'ivatherm': ['إيفا ثيرم', 'eva-therm/brand-2091706914', D5J, 1],  # 70%
 'collagenat': ['كولاجينات قناع إكسترا ريبير للشعر', 'collagenat-mask-extra-repair-hair-200-ml/p1749457671', D5J, 1],  # 44.95
 'biofar': ['بيوفار مكملات غذائية', 'biofar/brand-1982086109', D5J, 1],  # 50%
 'trq': ['تي آر كيو فيتامين د3 وفيتامينات متعددة', 'search?q=%D8%AA%D9%8A%20%D8%A3%D8%B1%20%D9%83%D9%8A%D9%88', D5J, 1],  # 31.95 / 41.95
 'dermabella': ['ديرما بيلا', '-/c621721211', D5J, 1],  # old design
 'biocystine': ['بيوسيستين', 'biocystine-120-tablets/p365939634', D31M, 1],
 'caroxa': ['كاروكسا سكار جل', 'caroxa-scar-gel-30-g/p1935590838', D31M, 1],
 'supra': ['سوبرا', 'supra-120-capsule/p951251840', D31M, 1],
 'forta': ['فورتا', 'forta-6-mg-30-bag/p489569372', D31M, 0],  # out of stock
}
GROUPS = {
 'k': ['عروض <b>الأم والطفل</b>', [['w', ['bj-jumbo', 'bj-olive']], ['d', ['humana', 'fabimilk']], ['w', ['similac1', 'nan3', 'mrtommy', 'nido1']], ['d', ['bj-wipes', 'babyskin', 'johnson']]]],
 'b': ['عروض <b>الصحة والعناية</b>', [['w', ['ivatherm', 'collagenat', 'biofar', 'trq', 'dermabella']], ['d', ['biocystine', 'caroxa', 'supra', 'forta']]]],
}
CSS = ('.ib-ey{margin:18px 0}.ib-ey__h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px}'
 '.ib-ey__h h2{margin:0;font-size:22px;font-weight:900;color:#202848;display:flex;align-items:center;gap:8px}.ib-ey__h h2 b{color:#ee2a67}'
 '.ib-ey__h h2 small{font-size:11px;font-weight:800;background:#ffd166;color:#202848;border-radius:999px;padding:3px 10px}'
 '.ib-ey__h a{flex:none;background:#202848;color:#fff!important;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:800;text-decoration:none!important}'
 '.ib-ey__b+.ib-ey__b{margin-top:12px}.ib-ey__t{direction:ltr;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;border-radius:20px}'
 '.ib-ey__t::-webkit-scrollbar{display:none}.ib-ey__s{flex:0 0 100%;scroll-snap-align:center;display:block;line-height:0}'
 '.ib-ey img{width:100%;height:auto;display:block}.ib-ey__s img{aspect-ratio:1290/574}'
 '.ib-ey__d{direction:ltr;display:flex;justify-content:center;gap:6px;margin-top:8px}.ib-ey__d i{width:7px;height:7px;border-radius:99px;background:#d9dbe6;cursor:pointer;transition:all .25s}.ib-ey__d i.on{width:20px;background:#ee2a67}'
 '.ib-ey__w{position:relative}.ib-ey__a{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.92);color:#202848;font-size:24px;line-height:1;font-weight:700;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(32,40,72,.18);padding:0 0 3px;transition:background .2s,color .2s}.ib-ey__a:hover{background:#ee2a67;color:#fff}.ib-ey__al{left:12px}.ib-ey__ar{right:12px}'
 '.ib-ey__2{display:flex;justify-content:center;gap:12px}.ib-ey__q{flex:0 1 calc(50% - 6px);border-radius:16px;overflow:hidden;line-height:0;box-shadow:0 3px 12px rgba(32,40,72,.07)}.ib-ey__q img{aspect-ratio:1/1}.ib-ey__3 .ib-ey__q{flex-basis:calc((100% - 24px)/3)}'
 '@media(min-width:768px){.ib-ey{margin:26px 0}.ib-ey__s img{aspect-ratio:1920/500}.ib-ey__b+.ib-ey__b{margin-top:16px}.ib-ey__2{gap:16px}.ib-ey__q{flex-basis:calc(50% - 8px)}.ib-ey__3 .ib-ey__q{flex-basis:calc((100% - 32px)/3)}.ib-ey__q img{aspect-ratio:700/300}}'
 '@media(max-width:767px){.ib-ey__h h2{font-size:18px}.ib-ey__h a{padding:6px 11px;font-size:11.5px}.ib-ey__t{border-radius:14px}.ib-ey__2{gap:10px}.ib-ey__q{flex-basis:calc(50% - 5px);border-radius:14px}.ib-ey__3 .ib-ey__q{flex-basis:calc((100% - 20px)/3);border-radius:12px}.ib-ey__a{width:30px;height:30px;font-size:20px}.ib-ey__al{left:6px}.ib-ey__ar{right:6px}}')

JS = r"""(function(){try{var R=document.getElementById('%(id)s');if(!R||R.__d)return;R.__d=1;var DEV='%(dev)s',HOST=R.parentNode;if(DEV){var mq=window.matchMedia('(min-width:768px)').matches;if((DEV==='m')===mq){HOST.style.display='none';return}}var C='%(cdn)s',U='https://ibrand.com.sa/ar/',I=%(items)s,B=%(blocks)s,now=Date.now();var ok=function(k){var x=I[k];return x&&x[3]&&(!x[2]||now<Date.parse(x[2]))&&(!x[4]||now>=Date.parse(x[4]))};var pic=function(k,c){var x=I[k];return '<a class="'+c+'" href="'+U+x[1]+'"><picture><source media="(min-width:768px)" srcset="'+C+k+'-w.webp"><img src="'+C+k+'-m.webp" alt="'+x[0]+' - عروض نهاية العام" loading="lazy" decoding="async"></picture></a>'};var h='',car=[];B.forEach(function(b){var ks=b[1].filter(ok);if(!ks.length)return;if(b[0]==='d'){h+='<div class="ib-ey__b ib-ey__2'+(ks.length>2?' ib-ey__3':'')+'">'+ks.map(function(k){return pic(k,'ib-ey__q')}).join('')+'</div>';return}h+='<div class="ib-ey__b"><div class="ib-ey__w"><div class="ib-ey__t">'+ks.map(function(k){return pic(k,'ib-ey__s')}).join('')+'</div>'+(ks.length>1?'<button type="button" class="ib-ey__a ib-ey__al" aria-label="السابق">&#8249;</button><button type="button" class="ib-ey__a ib-ey__ar" aria-label="التالي">&#8250;</button>':'')+'</div>'+(ks.length>1?'<div class="ib-ey__d">'+ks.map(function(){return '<i></i>'}).join('')+'</div>':'')+'</div>';if(ks.length>1)car.push(1)});if(!h){HOST.style.display='none';return}R.querySelector('.ib-ey__x').innerHTML=h;[].forEach.call(R.querySelectorAll('.ib-ey__t'),function(t){var w=t.parentNode,d=w.nextElementSibling;if(!d)return;var dots=d.children,n=dots.length,cur=0,vis=0,hold=0;var mark=function(i){cur=i;for(var k=0;k<n;k++)dots[k].className=k===i?'on':''};var go=function(i){t.scrollTo({left:i*t.clientWidth,behavior:'smooth'});mark(i)};mark(0);var st;t.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){mark(Math.round(t.scrollLeft/t.clientWidth))},80)},{passive:true});d.addEventListener('click',function(e){var i=[].indexOf.call(dots,e.target);if(i>-1){go(i);hold=Date.now()}});w.querySelector('.ib-ey__al').addEventListener('click',function(){go((cur-1+n)%%n);hold=Date.now()});w.querySelector('.ib-ey__ar').addEventListener('click',function(){go((cur+1)%%n);hold=Date.now()});['touchstart','mouseenter'].forEach(function(ev){t.addEventListener(ev,function(){hold=Date.now()},{passive:true})});if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(t);else vis=1;setInterval(function(){if(vis&&!document.hidden&&Date.now()-hold>6000)go((cur+1)%%n)},5000)})}catch(e){}})();"""


def build(grp, dev):
    sid = 'ib-ey-%s%s' % (grp, ('-' + dev) if dev else '')
    title, blocks = GROUPS[grp]
    keys = {k for b in blocks for k in b[1]}
    items = {k: I[k] for k in I if k in keys}
    js = JS % dict(id=sid, dev=dev, cdn=C, items=json.dumps(items, ensure_ascii=False, separators=(',', ':')),
                   blocks=json.dumps(blocks, separators=(',', ':')))
    style = '<style id="ib-ey-css">' + CSS + '</style>' if True else ''
    html = style + ('<div class="container"><section class="ib-ey" id="%s"><div class="ib-ey__h"><h2>%s<small>نهاية العام</small></h2>'
            '<a href="https://ibrand.com.sa/ar/-/c875118918">كل العروض ←</a></div><div class="ib-ey__x"></div></section></div>'
            '<script type="text/plain" id="%s-js">%s</script><img src="data:,x" alt="" style="display:none" '
            'onerror="try{new Function(document.getElementById(\'%s-js\').textContent)()}catch(e){}">') % (sid, title, sid, js, sid)
    return sid, html


if __name__ == '__main__':
    out = {}
    for g, d in [('k', 'm'), ('k', 'd'), ('b', '')]:
        sid, h = build(g, d)
        open('/home/claude/ibrand-ima/offers/eoy26/%s.html' % sid, 'w').write(h)
        open('/tmp/claude-0/-home-claude/5e07226e-4add-598a-9b4b-c7ba18ad819e/scratchpad/%s.js' % sid, 'w').write(h.split('-js">')[1].split('</script>')[0])
        print(sid, len(h))


def build_json():
    import re
    data = {
        'cdn': C,
        'base': 'https://ibrand.com.sa/ar/',
        'badge': 'نهاية العام',
        'all_url': '-/c875118918',
        'items': {k: {'alt': v[0], 'url': v[1], 'until': v[2] or None, 'from': (v[4] if len(v) > 4 else None), 'on': bool(v[3])} for k, v in I.items()},
        'groups': {g: {'title': re.sub(r'</?b>', '*', t), 'rows': rows} for g, (t, rows) in GROUPS.items()},
    }
    open('/home/claude/ibrand-ima/offers/eoy26/data.json', 'w').write(json.dumps(data, ensure_ascii=False, indent=1))
    return data


if __name__ == '__main__':
    build_json()
