/* Espace gérant hébergé : connexion par mot de passe et données en ligne.
   Fournit window.claude.use('db'|'assets'|'downloads') avec la même forme que la page de démonstration. */
(function(){
const C=window.SHINE_CFG||{},URLB=(C.url||'').replace(/\/$/,''),KEY=C.key||'',SK='shine_session',T='shine_docs',BUCKET='shine';
let ses=null;try{ses=JSON.parse(localStorage.getItem(SK)||'null');}catch(e){}
const save=()=>{try{ses?localStorage.setItem(SK,JSON.stringify(ses)):localStorage.removeItem(SK);}catch(e){}};
const err=(m,code)=>Object.assign(new Error(m),{code});
async function auth(path,body){const r=await fetch(URLB+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw err(j.msg||j.error_description||j.message||'Connexion refusée',j.error_code||j.code||r.status);return j;}
const keep=j=>{ses={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,email:j.user&&j.user.email};save();};
let refreshing=null;
async function token(){if(!ses)throw err('Non connecté','auth');
  if(Date.now()>ses.exp-60000){refreshing=refreshing||auth('token?grant_type=refresh_token',{refresh_token:ses.rt}).then(keep).catch(e=>{if(e.code!==undefined&&!/fetch/i.test(e.message)){ses=null;save();location.reload();}throw e;}).finally(()=>refreshing=null);await refreshing;}
  return ses.at;}
async function api(path,opt){opt=opt||{};const t=await token();const r=await fetch(URLB+path,{...opt,headers:{apikey:KEY,Authorization:'Bearer '+t,...(opt.headers||{})}});
  if(!r.ok){const j=await r.json().catch(()=>({}));throw err(j.message||j.error||('Erreur '+r.status),j.code||r.status);}return r;}

/* ---- données ---- */
const cache=new Map(),subs=new Map();let loaded=false,stamp='';
const colDocs=col=>[...cache.values()].filter(x=>x.col===col).map(x=>({id:x.id,data:()=>JSON.parse(JSON.stringify(x.data))}));
const fire=col=>(subs.get(col)||[]).forEach(s=>{try{s.cb({docs:colDocs(col)});}catch(e){console.error(e);}});
async function pull(full){
  if(!full){const r=await api('/rest/v1/'+T+'?select=col,id,updated_at&order=col,id',{headers:{Range:'0-9999'}});const keys=await r.json();const sig=keys.map(k=>k.col+'/'+k.id+'@'+k.updated_at).join('|');if(sig===stamp)return;}
  const rows=[];for(let from=0;;from+=1000){const r=await api('/rest/v1/'+T+'?select=col,id,data,updated_at&order=col,id',{headers:{Range:from+'-'+(from+999)}});const part=await r.json();rows.push(...part);if(part.length<1000)break;}
  const before=new Map([...cache].map(([k,v])=>[k,v.updated_at+JSON.stringify(v.data)])),changed=new Set();
  cache.clear();for(const x of rows){const k=x.col+'/'+x.id;cache.set(k,x);if(before.get(k)!==x.updated_at+JSON.stringify(x.data))changed.add(x.col);before.delete(k);}
  for(const k of before.keys())changed.add(k.split('/')[0]);
  stamp=rows.map(k=>k.col+'/'+k.id+'@'+k.updated_at).join('|');
  if(!loaded){loaded=true;for(const col of subs.keys())fire(col);}else changed.forEach(fire);}
let timer=0,busy=false;
function watch(){if(timer)return;const tick=async()=>{if(busy||document.hidden)return;busy=true;try{await pull(false);}catch(e){(subs.forEach(a=>a.forEach(s=>s.er&&e.code==='auth'&&s.er(e))));}busy=false;};timer=setInterval(tick,7000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});}
const db={collection(col){return{
  doc(id){return{
    async set(data){const now=new Date().toISOString(),row={col,id:String(id),data,updated_at:now};
      await api('/rest/v1/'+T+'?on_conflict=col,id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(row)});
      cache.set(col+'/'+id,row);stamp='';fire(col);},
    async delete(){await api('/rest/v1/'+T+'?col=eq.'+encodeURIComponent(col)+'&id=eq.'+encodeURIComponent(id),{method:'DELETE',headers:{Prefer:'return=minimal'}});cache.delete(col+'/'+id);stamp='';fire(col);}};},
  onSnapshot(cb,er){const a=subs.get(col)||[];a.push({cb,er});subs.set(col,a);if(loaded)setTimeout(()=>cb({docs:colDocs(col)}),0);
    else if(!db._p)db._p=pull(true).then(watch).catch(e=>{db._p=null;er&&er(e);});else db._p.catch(()=>er&&er({code:'lecture'}));
    return()=>{const b=subs.get(col)||[];b.splice(b.findIndex(s=>s.cb===cb),1);};}};}};

/* ---- fichiers (photos, pièces, contrats signés) ---- */
const signed=new Map();
async function sign(id){const h=signed.get(id);if(h&&h.exp>Date.now())return h.url;const r=await api('/storage/v1/object/sign/'+BUCKET+'/'+id.split('/').map(encodeURIComponent).join('/'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600})});const j=await r.json();const url=URLB+'/storage/v1'+(j.signedURL||j.signedUrl);signed.set(id,{url,exp:Date.now()+50*60000});return url;}
const assets={
  async upload(file,o){const type=(o&&o.type)||file.type||'application/octet-stream',ext=((file.name||'').match(/\.([a-z0-9]{1,5})$/i)||[,type.split('/')[1]||'bin'])[1].toLowerCase(),id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.'+ext;
    await api('/storage/v1/object/'+BUCKET+'/'+id,{method:'POST',headers:{'Content-Type':type,'x-upsert':'false'},body:file});return{id,url:await sign(id),sizeBytes:file.size,contentType:type};},
  async delete(id){await api('/storage/v1/object/'+BUCKET+'/'+id.split('/').map(encodeURIComponent).join('/'),{method:'DELETE'});signed.delete(id);},
  async link(id,seconds){const r=await api('/storage/v1/object/sign/'+BUCKET+'/'+id.split('/').map(encodeURIComponent).join('/'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expiresIn:seconds||86400})});const j=await r.json();return URLB+'/storage/v1'+(j.signedURL||j.signedUrl);},
  async list(){return{assets:[],usage:{}};}};
const PIX='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function fix(el){for(const a of ['src','href']){const v=el.getAttribute&&el.getAttribute(a);if(v&&v.indexOf('/_blob/')===0){const id=decodeURIComponent(v.slice(7));el.setAttribute(a,a==='src'?PIX:'#');el.dataset.blob=id;sign(id).then(u=>{if(el.dataset.blob===id)el.setAttribute(a,u);}).catch(()=>{});}}}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes')fix(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;fix(n);n.querySelectorAll&&n.querySelectorAll('[src^="/_blob/"],[href^="/_blob/"]').forEach(fix);});}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','href']});

const downloads={async save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}};

window.claude={use:async n=>!ses?null:n==='db'?db:n==='assets'?assets:n==='downloads'?downloads:null};
window.SHINE_AUTH={
  ready:()=>!!(URLB&&KEY),has:()=>!!ses,email:()=>ses&&ses.email,
  async login(email,password){if(!URLB||!KEY)throw err('La base n\'est pas encore configurée','config');keep(await auth('token?grant_type=password',{email,password}));
    let ok=false;try{const r=await api('/rest/v1/rpc/is_gerant',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});ok=(await r.json())===true;}catch(e){ses=null;save();throw err('La base ne répond pas correctement : '+e.message,'base');}if(!ok){ses=null;save();throw err('Ce compte n\'est pas autorisé comme gérant','droits');}},
  async setPassword(pw){const t=await token();const r=await fetch(URLB+'/auth/v1/user',{method:'PUT',headers:{apikey:KEY,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({password:pw})});if(!r.ok){const j=await r.json().catch(()=>({}));throw err(j.msg||j.message||'Changement refusé',j.error_code||r.status);}},
  askPassword(){if(document.getElementById('pwBox'))return;const d=document.createElement('div');d.id='pwBox';d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.5);display:grid;place-items:center;padding:16px';
    d.innerHTML='<form style="background:#fff;color:#141414;border-radius:18px;padding:22px;width:min(100%,380px);font:14px Inter,sans-serif"><h3 style="margin:0 0 14px;font-size:18px">Changer le mot de passe</h3><label style="display:block;font-weight:600;font-size:13px;margin-bottom:6px">Nouveau mot de passe</label><input type="password" name="a" minlength="8" required autocomplete="new-password" style="width:100%;padding:12px;border:1px solid #d9dbe1;border-radius:10px;font-size:16px;margin-bottom:12px"><label style="display:block;font-weight:600;font-size:13px;margin-bottom:6px">Le retaper</label><input type="password" name="b" minlength="8" required autocomplete="new-password" style="width:100%;padding:12px;border:1px solid #d9dbe1;border-radius:10px;font-size:16px;margin-bottom:8px"><p data-m style="margin:0 0 12px;font-size:13px;color:#5d606a">Au moins 8 caractères.</p><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" data-x style="padding:10px 16px;border-radius:10px;border:1px solid #d9dbe1;background:#fff;font-weight:600;cursor:pointer">Annuler</button><button type="submit" style="padding:10px 16px;border-radius:10px;border:0;background:#e3061b;color:#fff;font-weight:700;cursor:pointer">Enregistrer</button></div></form>';
    document.body.appendChild(d);const f=d.querySelector('form'),m=d.querySelector('[data-m]');d.querySelector('[data-x]').onclick=()=>d.remove();
    f.onsubmit=async e=>{e.preventDefault();if(f.a.value!==f.b.value){m.style.color='#e3061b';m.textContent='Les deux mots de passe ne sont pas identiques.';return;}const b=f.querySelector('[type=submit]');b.disabled=true;m.style.color='#5d606a';m.textContent='Enregistrement…';
      try{await this.setPassword(f.a.value);m.style.color='#16a34a';m.textContent='Mot de passe changé. Utilise-le à la prochaine connexion.';setTimeout(()=>d.remove(),1800);}catch(x){m.style.color='#e3061b';m.textContent=/same|different/i.test(x.message)?'Choisis un mot de passe différent de l\'actuel.':/weak|short|characters/i.test(x.message)?'Mot de passe trop faible, choisis-en un plus long.':x.message;b.disabled=false;}};},
  async logout(){try{if(ses)await fetch(URLB+'/auth/v1/logout',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+ses.at}});}catch(e){}ses=null;save();location.reload();}};
})();
