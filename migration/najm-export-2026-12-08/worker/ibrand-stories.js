/* Cloudflare Worker "ibrand-stories" — https://ibrand-stories.ibrandsales.workers.dev
   Copied from the deployed script on 2026-12-08. Bindings: DB = D1 "ibrand-stories" (70331962-2cee-4d1f-b151-380c63a913c9).
   Cron: every 3 minutes. Tables: c(day,story,slide,ev,n) unique(day,story,slide,ev) · u(story,slide,vid) unique. */
const OK=/^https:\/\/(www\.)?ibrand\.com\.sa$/;const ADM='https://yaserflafly1-creator.github.io';
const EV={open:1,view:1,done:1,cta:1,cart:1};const ID=/^[\w-]{1,40}$/;
const P='yaserflafly1-creator/ibrand-ima',B='bj5-frames',FILES=['stories/data.json','boot.js'];
async function sync1(F){
 const raw=await fetch('https://raw.githubusercontent.com/'+P+'/'+B+'/'+F,{cf:{cacheTtl:0},headers:{'User-Agent':'ibrand-stories'}});
 if(!raw.ok)return 'raw '+raw.status;
 const cdn=await fetch('https://cdn.jsdelivr.net/gh/'+P+'@'+B+'/'+F,{cf:{cacheTtl:0}});
 const a=(await raw.text()).trim(),b=cdn.ok?(await cdn.text()).trim():'';
 if(a===b)return 'same';
 const pg=await fetch('https://purge.jsdelivr.net/gh/'+P+'@'+B+'/'+F);
 return 'purged '+pg.status;
}
async function sync(){const o={};for(const f of FILES){try{o[f]=await sync1(f)}catch(e){o[f]='err'}}return o}
export default{
async scheduled(ev,env,ctx){ctx.waitUntil(sync().catch(()=>{}))},
async fetch(req,env,ctx){
const url=new URL(req.url),origin=req.headers.get('Origin')||'';
const cors={'Access-Control-Allow-Origin':(OK.test(origin)||origin===ADM)?origin:'https://ibrand.com.sa','Vary':'Origin','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'};
const no=()=>new Response(null,{status:204,headers:cors});
if(req.method==='OPTIONS')return no();
if(url.pathname==='/sync'){let r;try{r=await sync()}catch(e){r='err'}return new Response(JSON.stringify({sync:r}),{headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store'}})}
if(url.pathname==='/e'&&req.method==='POST'){
 if(!OK.test(origin))return no();
 if(/bot|crawl|spider|headless|lighthouse/i.test(req.headers.get('User-Agent')||''))return no();
 let b;try{const t=await req.text();if(t.length>4000)return no();b=JSON.parse(t)}catch(e){return no()}
 const vid=typeof b.v==='string'&&ID.test(b.v)?b.v:'';const L=Array.isArray(b.e)?b.e.slice(0,25):[];
 const day=new Date(Date.now()+3*36e5).toISOString().slice(0,10);const st=[];
 for(const x of L){if(!x||!EV[x.t]||typeof x.s!=='string'||!ID.test(x.s))continue;const sl=(typeof x.x==='string'&&ID.test(x.x)&&x.t!=='open'&&x.t!=='done')?x.x:'';
  st.push(env.DB.prepare('INSERT INTO c(day,story,slide,ev,n) VALUES(?,?,?,?,1) ON CONFLICT(day,story,slide,ev) DO UPDATE SET n=n+1').bind(day,x.s,sl,x.t));
  if(vid&&(x.t==='open'||x.t==='view'))st.push(env.DB.prepare('INSERT OR IGNORE INTO u(story,slide,vid) VALUES(?,?,?)').bind(x.s,sl,vid));}
 if(st.length)ctx.waitUntil(env.DB.batch(st).catch(()=>{}));
 return no();}
if(url.pathname==='/stats'&&req.method==='GET'){
 const [c,u]=await env.DB.batch([env.DB.prepare('SELECT story,slide,ev,SUM(n) n FROM c GROUP BY story,slide,ev'),env.DB.prepare('SELECT story,slide,COUNT(*) n FROM u GROUP BY story,slide')]);
 const out={};const g=s=>out[s]||(out[s]={open:0,uniq:0,done:0,cta:0,cart:0,slides:{}});const gs=(s,x)=>{const o=g(s);return o.slides[x]||(o.slides[x]={view:0,uniq:0,cta:0,cart:0})};
 for(const r of c.results){if(r.slide===''){const o=g(r.story);if(r.ev in o&&r.ev!=='slides')o[r.ev]+=r.n}else{const o=gs(r.story,r.slide);if(r.ev in o)o[r.ev]+=r.n;if(r.ev==='cta'||r.ev==='cart')g(r.story)[r.ev]+=r.n}}
 for(const r of u.results){if(r.slide==='')g(r.story).uniq=r.n;else gs(r.story,r.slide).uniq=r.n}
 return new Response(JSON.stringify({stories:out}),{headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store'}});}
return new Response('ok',{headers:cors});}};
