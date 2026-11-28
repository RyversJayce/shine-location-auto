/* Dossiers clients, état du véhicule avant et après, carte et suivi de livraison */
(function(){
const st=document.createElement('style');st.textContent=`
.cl-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.cl-top input{flex:1 1 220px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:12px;background:var(--panel);font:inherit;color:var(--ink)}
.cl-top button{min-height:44px;padding:0 16px;border-radius:12px;background:var(--red);color:#fff;font-weight:700}
.cl-top small{color:var(--mute)}
.cl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
.cl-card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:16px;box-shadow:var(--shadow);cursor:pointer;text-align:left;transition:transform .2s,border-color .2s;display:block;width:100%;color:var(--ink);font:inherit}
.cl-card:hover{transform:translateY(-3px);border-color:var(--red)}
.cl-h{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.cl-av{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--red);color:#fff;font-weight:800;font-size:16px}
.cl-h b{display:block;font-size:15.5px}.cl-h small{color:var(--mute)}
.cl-st{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:12px;color:var(--mute);border-top:1px solid var(--line);padding-top:10px}
.cl-st b{display:block;font-size:14.5px;color:var(--ink);font-variant-numeric:tabular-nums}
.cl-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.xm form,.xm .xbox{width:min(100%,820px);max-height:92vh;overflow:auto;background:var(--panel);border-radius:20px;padding:22px;box-shadow:var(--shadow)}
.xm.s .xbox{width:min(100%,640px)}
.xh{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px}
.xh h2{margin:0;font-size:26px;line-height:1.05}
.xh .x{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--line);font-size:18px;line-height:1}
.d-id{display:flex;gap:14px;align-items:center;margin-bottom:14px}
.d-id .cl-av{width:60px;height:60px;font-size:21px}
.d-id h2{margin:0;font-size:26px;line-height:1.05}.d-id small{color:var(--mute)}
.d-id .lk{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}
.d-id .lk a{font-size:12.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);text-decoration:none;color:var(--ink)}
.d-k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
.d-k div{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:12px;color:var(--mute)}
.d-k b{display:block;font-size:17px;color:var(--ink);font-variant-numeric:tabular-nums}
.d-sec{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin:18px 0 8px;display:flex;justify-content:space-between;align-items:center}
.d-sec button,.d-sec label{font-size:12.5px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--red);cursor:pointer}
.d-save{margin-top:10px;min-height:42px;padding:0 16px;border-radius:10px;background:var(--red);color:#fff;font-weight:700}
.d-pc{display:flex;gap:8px;flex-wrap:wrap}
.d-docs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media(max-width:640px){.d-docs{grid-template-columns:1fr}}
.d-doc{border:1px solid var(--line);border-radius:14px;padding:12px;background:var(--panel2);display:flex;flex-direction:column;gap:8px;min-width:0}
.d-doc.ok{border-color:rgba(22,163,74,.45);background:rgba(22,163,74,.06)}
.d-doc.no{border-style:dashed}
.d-doc h5{margin:0;font-size:13.5px;display:flex;align-items:center;gap:7px}
.d-doc h5 i{width:9px;height:9px;border-radius:50%;background:#f59e0b;flex:none}
.d-doc.ok h5 i{background:var(--green)}
.d-doc small{color:var(--mute);font-size:12.5px;overflow-wrap:anywhere}
.d-doc .th{height:92px;border-radius:10px;background:var(--panel);border:1px solid var(--line);display:grid;place-items:center;overflow:hidden;font-weight:800;color:var(--mute);font-size:13px}
.d-doc .th img{width:100%;height:100%;object-fit:cover}
.d-doc .ac{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}
.d-doc .ac a,.d-doc .ac label,.d-doc .ac button{font-size:12.5px;font-weight:700;padding:7px 10px;border-radius:9px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer;text-decoration:none}
.d-doc .ac .p{background:var(--red);border-color:var(--red);color:#fff}
.d-ctl{margin-top:8px;display:grid;gap:6px}
.d-ctl div{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13px;border:1px solid var(--line);border-radius:10px;padding:7px 10px}
.d-ctl a,.d-ctl label{color:var(--red);font-weight:700;cursor:pointer;font-size:12.5px;white-space:nowrap}
.d-pc .p{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:10px;padding:6px 8px 6px 10px;font-size:13px;font-weight:600;background:var(--panel2)}
.d-pc .p a{color:var(--ink)}.d-pc .p button{color:var(--mute);font-size:15px}
.d-pc em{font-style:normal;color:var(--mute);font-size:13px}
.dl{border:1px solid var(--line);border-radius:16px;margin-bottom:10px;overflow:hidden}
.dl summary{list-style:none;cursor:pointer;display:flex;gap:10px;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--panel2);flex-wrap:wrap}
.dl summary::-webkit-details-marker{display:none}
.dl summary b{font-size:14.5px}.dl summary small{color:var(--mute);display:block}
.dl .in{padding:14px}
.d-g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 12px;font-size:13px;margin-bottom:6px}
.d-g small{display:block;color:var(--mute);font-size:11.5px}.d-g b{font-weight:600}
.d-tl{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:4px 0 6px}
.d-tl div{border-radius:10px;padding:8px 10px;font-size:12px;background:var(--panel2);border:1px solid var(--line);color:var(--mute)}
.d-tl div.ok{background:rgba(22,163,74,.08);border-color:rgba(22,163,74,.3);color:var(--ink)}
.d-tl b{display:block;font-size:12.5px}
.et{width:100%;border-collapse:collapse;font-size:13px}
.et th{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--mute);text-align:left;padding:6px 8px;border-bottom:1px solid var(--line)}
.et td{padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}
.et td:first-child{color:var(--mute)}
.et .ok{color:var(--green);font-weight:700}.et .pb{color:var(--amber);font-weight:700}.et .na{color:var(--mute)}
.et .ph{display:flex;gap:5px;flex-wrap:wrap}
.et .ph img,.ef .ph img{width:54px;height:54px;object-fit:cover;border-radius:8px;border:1px solid var(--line);display:block}
.d-al{display:grid;gap:6px;margin:10px 0 4px}
.d-al div{font-size:13px;border-radius:10px;padding:8px 12px;background:var(--panel2);border:1px solid var(--line)}
.d-al div.w{background:rgba(224,148,11,.1);border-color:rgba(224,148,11,.4)}
.d-al div.g{background:rgba(22,163,74,.08);border-color:rgba(22,163,74,.3)}
.dmap{height:240px;margin-top:8px;border:1px solid var(--line)}
.d-tr{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;font-size:13px}
.d-tr button,.d-tr a,.fm-a button,.fm-a a{display:inline-flex;align-items:center;min-height:38px;padding:0 13px;border-radius:10px;border:1px solid var(--line);font-size:13px;font-weight:700;text-decoration:none;color:var(--ink);background:var(--panel);cursor:pointer}
.d-tr .p,.fm-a .p{background:var(--red);color:#fff;border-color:var(--red)}
.fm-h{display:flex;justify-content:space-between;gap:10px;font-size:13px;margin-bottom:8px}.fm-h span{color:var(--mute);text-align:right}
.fmap{height:190px;margin-bottom:10px;border:1px solid var(--line)}
.fm-a{display:flex;gap:8px;flex-wrap:wrap}
.ef{border-top:1px dashed var(--line);margin:4px 0 12px;padding-top:10px}
.ef h5{margin:0 0 8px;font-size:13px}
.ef .ck{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}
.ef .ck div{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px}
.ef .tg{display:inline-flex;border:1px solid var(--line);border-radius:8px;overflow:hidden;flex:none}
.ef .tg label{font-size:12px;font-weight:700;padding:5px 9px;cursor:pointer;color:var(--mute);margin:0}
.ef .tg input{position:absolute;opacity:0;pointer-events:none}
.ef .tg label:has(input:checked){background:var(--green);color:#fff}
.ef .tg label.b:has(input:checked){background:var(--amber);color:#fff}
.ef .ph{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:10px}
.ef .ph label{display:inline-flex;align-items:center;min-height:38px;padding:0 12px;border-radius:10px;border:1px dashed var(--mute);font-size:13px;font-weight:700;cursor:pointer;color:var(--ink)}
#tMap{height:min(52vh,420px);border:1px solid var(--line)}
#pMap{height:min(56vh,440px);border:1px solid var(--line)}
.t-k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}
.t-k div{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:9px 11px;font-size:11.5px;color:var(--mute)}
.t-k b{display:block;font-size:16px;color:var(--ink);font-variant-numeric:tabular-nums}
.t-s{display:flex;align-items:center;gap:8px;font-size:13.5px;margin-bottom:10px;color:var(--mute)}
.t-s i{width:10px;height:10px;border-radius:50%;background:var(--mute);flex:none}
.t-s.live i{background:var(--red);animation:blink 1.2s infinite}.t-s.done i{background:var(--green)}
.t-s b{color:var(--ink)}
.t-msg{font-size:13px;border-radius:10px;padding:9px 12px;background:rgba(224,148,11,.1);border:1px solid rgba(224,148,11,.4);margin-top:10px}
#liveChip{position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:35;display:none;align-items:center;gap:9px;background:#141414;color:#fff;border-radius:999px;padding:10px 16px;font:700 13px Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer}
#liveChip.on{display:inline-flex}#liveChip i{width:9px;height:9px;border-radius:50%;background:#ff3b4e;animation:blink 1.2s infinite}
@media(max-width:640px){.d-k,.t-k{grid-template-columns:1fr 1fr}.d-g{grid-template-columns:1fr 1fr}.d-tl{grid-template-columns:1fr 1fr}.ef .ck{grid-template-columns:1fr}.xm form,.xm .xbox{padding:16px}.mobnav button{font-size:9px}}
`;document.head.appendChild(st);

const CHK=[['car','Carrosserie'],['vit','Pare-brise et vitres'],['feu','Phares et feux'],['pne','Pneus et jantes'],['int','Intérieur et sièges'],['cli','Climatisation'],['sec','Roue de secours et cric'],['pap','Papiers du véhicule'],['pro','Propreté']];
const SPEC={k3:{cat:'Berline',moteur:'1.6 L',portes:'4 portes'},m17:{cat:'Citadine',moteur:'1.0 L',portes:'5 portes'},m15:{cat:'Citadine',moteur:'1.0 L',portes:'5 portes'}};
const CORD={'14':1,'12':2,'34':3,'plein':4};
const digits=t=>String(t||'').replace(/\D/g,'');
const nrm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const ckey=b=>{const d=digits(b.tel);return d.length>=6?'t'+d.slice(-8):'n'+(nrm(b.client).replace(/ /g,'-')||'inconnu');};
const ini=n=>{const p=nrm(n).split(' ').filter(Boolean);return((p[0]||'?')[0]+(p[1]?p[1][0]:(p[0]||'')[1]||'')).toUpperCase();};
const km=m=>m>=1000?(m/1000).toFixed(1).replace('.',',')+' km':Math.round(m)+' m';
const dur=s=>{s=Math.max(0,Math.round(s));const m=Math.floor(s/60);return m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'):m+' min '+String(s%60).padStart(2,'0')+' s';};
const blob=id=>'/_blob/'+encodeURIComponent(id);
const gmap=(b)=>b.lat?`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((b.adresse||'')+' Port-Gentil Gabon');
const agency=()=>{const a=S.settings.find(x=>x.id==='agency');return a&&a.lat?{lat:a.lat,lng:a.lng,set:true}:{...SMap.PG,set:false};};
const trackOf=id=>S.tracks.find(t=>t.id===id);
const dec=p=>String(p||'').split(';').filter(Boolean).map(s=>s.split(',').map(Number));
const enc=pts=>pts.map(p=>p[0].toFixed(5)+','+p[1].toFixed(5)+','+Math.round(p[2])).join(';');
async function assets(){if(ASSETS===undefined)ASSETS=await capUse('assets');return ASSETS;}

/* ---------- clients ---------- */
function clients(){const m=new Map();
  [...S.bookings].sort((a,b)=>String(a.start).localeCompare(String(b.start))).forEach(b=>{const k=ckey(b);if(!m.has(k))m.set(k,{key:k,bs:[]});const c=m.get(k);c.bs.push(b);c.name=b.client;if(b.tel)c.tel=b.tel;if(b.email)c.email=b.email;if(b.adresse)c.adresse=b.adresse;});
  S.clients.forEach(i=>{if(!m.has(i.id))m.set(i.id,{key:i.id,bs:[]});});
  return[...m.values()].map(c=>{const i=S.clients.find(x=>x.id===c.key)||{};const ok=c.bs.filter(b=>b.status!=='annulee');
    let kmT=0;ok.forEach(b=>{const v=b.val||{};if(v.liv&&v.ret&&v.liv.km&&v.ret.km)kmT+=Math.max(0,v.ret.km-v.liv.km);});
    return{...c,info:i,name:i.nom||c.name||'Client',tel:i.tel||c.tel||'',email:i.email||c.email||'',adresse:i.adresse||c.adresse||'',n:ok.length,days:ok.reduce((a,b)=>a+(b.days||0),0),paid:ok.filter(b=>b.paid).reduce((a,b)=>a+(b.total||0),0),due:ok.filter(b=>!b.paid).reduce((a,b)=>a+(b.total||0),0),km:kmT,last:ok.length?ok[ok.length-1].start:'',live:ok.some(b=>b.status==='livree')};
  }).sort((a,b)=>(b.live-a.live)||String(b.last).localeCompare(String(a.last)));}
let clQ='',dKey=null,dSig='';
function renderClients(){const v=$('v-clients');if(!v)return;
  if(!v._init){v._init=1;v.innerHTML=`<div class="cl-top"><input id="clQ" type="search" placeholder="Chercher un client, un numéro"><small id="clN"></small><button type="button" id="clAdd">+ Client</button></div><div class="cl-grid" id="clGrid"></div>`;
    $('clQ').addEventListener('input',e=>{clQ=nrm(e.target.value);renderClients();});
    $('clAdd').addEventListener('click',()=>openDossier('new'));
    v.addEventListener('click',e=>{const c=e.target.closest('[data-cl]');if(c)openDossier(c.dataset.cl);});}
  const all=clients(),L=all.filter(c=>!clQ||nrm(c.name+' '+c.tel).includes(clQ)||digits(c.tel).includes(clQ.replace(/\D/g,'')||'#'));
  $('clN').textContent=all.length+' dossier'+(all.length>1?'s':'');
  $('clGrid').innerHTML=L.length?L.map(c=>{const pc=(c.info.pieces||[]).length,fid=c.n>=3;
    return`<button type="button" class="cl-card" data-cl="${esc(c.key)}"><div class="cl-h"><span class="cl-av">${esc(ini(c.name))}</span><span><b>${esc(c.name)}</b><small>${esc(c.tel||'téléphone non renseigné')}</small></span></div>
    <div class="cl-st"><span><b>${c.n}</b>location${c.n>1?'s':''}</span><span><b>${c.days}</b>jour${c.days>1?'s':''}</span><span><b>${short(c.paid)}</b>FCFA payés</span></div>
    <div class="cl-tags">${c.live?'<span class="tag loue">En location</span>':''}${fid?'<span class="tag terminee">Client fidèle</span>':''}${c.due?`<span class="tag attente">${fmt(c.due)} à encaisser</span>`:''}<span class="tag">${pc?pc+' pièce'+(pc>1?'s':'')+' au dossier':'Aucune pièce au dossier'}</span>${c.last?`<span class="tag">Dernière : ${fdate(c.last)}</span>`:''}</div></button>`;}).join('')
   :`<div class="empty" style="grid-column:1/-1"><b>${all.length?'Aucun client ne correspond':'Aucun dossier pour le moment'}</b>${all.length?'Essaie un autre nom ou un autre numéro.':'Un dossier se crée tout seul à la première réservation de chaque client.'}</div>`;}

/* ---------- état du véhicule ---------- */
const PH={};
const phKey=(b,k)=>b.id+':'+k;
function etatForm(b,k){const ph=PH[phKey(b,k)]||[];
  return`<div class="ef"><h5>État de la voiture ${k==='liv'?'au départ':'au retour'}</h5><div class="ck">${CHK.map(([id,l])=>`<div><span>${l}</span><span class="tg"><label><input type="radio" name="ck_${id}" value="ok" checked>OK</label><label class="b"><input type="radio" name="ck_${id}" value="pb">À signaler</label></span></div>`).join('')}</div>
  <div class="ph" data-ph="${k}">${ph.map(p=>`<a href="${blob(p.id)}" target="_blank" rel="noopener"><img src="${blob(p.id)}" alt="Photo"></a>`).join('')}<label>+ Photos de la voiture<input type="file" accept="image/*" multiple hidden data-phin="${k}"></label></div></div>`;}
function etatRead(box,b,k){const chk={};CHK.forEach(([id])=>{const r=box.querySelector(`[name=ck_${id}]:checked`);if(r)chk[id]=r.value;});const ph=PH[phKey(b,k)]||[];delete PH[phKey(b,k)];return ph.length?{chk,photos:ph}:{chk};}
document.addEventListener('change',async e=>{const inp=e.target.closest('[data-phin]');if(!inp||!inp.files.length)return;const b=S.bookings.find(x=>x.id===fId);if(!b)return;const k=inp.dataset.phin,A=await assets();
  if(!A){inp.value='';return toast('Les photos ne peuvent pas être enregistrées dans ce mode');}
  const key=phKey(b,k);PH[key]=PH[key]||[];toast('Envoi des photos…');
  for(const f of [...inp.files].slice(0,8)){try{const r=await A.upload(f,{type:f.type||'image/jpeg'});PH[key].push({id:r.id,name:f.name});}catch(x){toast('Une photo n\'a pas pu être envoyée');}}
  const box=document.querySelector(`[data-ph="${k}"]`);if(box){box.querySelectorAll('a').forEach(a=>a.remove());box.insertAdjacentHTML('afterbegin',PH[key].map(p=>`<a href="${blob(p.id)}" target="_blank" rel="noopener"><img src="${blob(p.id)}" alt="Photo"></a>`).join(''));}
  inp.value='';toast(PH[key].length+' photo'+(PH[key].length>1?'s':'')+' prête'+(PH[key].length>1?'s':''));});
function etatTable(b){const v=b.val||{},a=v.liv,r=v.ret;if(!a&&!r)return'<div class="d-al"><div>L\'état de la voiture sera relevé à la livraison, puis à la reprise.</div></div>';
  const cell=(d,f)=>d?f(d):'<span class="na">pas encore</span>';
  const ck=(d,id)=>!d.chk||!d.chk[id]?'<span class="na">non relevé</span>':d.chk[id]==='ok'?'<span class="ok">OK</span>':'<span class="pb">À signaler</span>';
  const ph=d=>d.photos&&d.photos.length?'<div class="ph">'+d.photos.map(p=>`<a href="${blob(p.id)}" target="_blank" rel="noopener"><img src="${blob(p.id)}" alt="Photo" loading="lazy"></a>`).join('')+'</div>':'<span class="na">aucune</span>';
  const rows=[['Date',d=>fdt(d.at)||'—'],['Kilométrage',d=>d.km?(+d.km).toLocaleString('fr-FR')+' km':'<span class="na">non relevé</span>'],['Carburant',d=>d.carb?CARB[d.carb]:'<span class="na">non relevé</span>'],...CHK.map(([id,l])=>[l,d=>ck(d,id)]),['Remarques',d=>d.note?esc(d.note):'<span class="na">aucune</span>'],['Fait par',d=>d.par?esc(d.par):'<span class="na">—</span>'],['Photos',ph]];
  let al='';if(a&&r){const out=[];if(a.km&&r.km)out.push(`<div class="g">Distance parcourue pendant la location : <b>${(r.km-a.km).toLocaleString('fr-FR')} km</b>${b.days?', soit environ '+Math.round((r.km-a.km)/b.days).toLocaleString('fr-FR')+' km par jour':''}.</div>`);
    if(a.carb&&r.carb&&CORD[r.carb]<CORD[a.carb])out.push(`<div class="w">Carburant rendu plus bas qu'au départ : ${CARB[a.carb]} au départ, ${CARB[r.carb]} au retour.</div>`);
    const nw=CHK.filter(([id])=>r.chk&&r.chk[id]==='pb'&&!(a.chk&&a.chk[id]==='pb')).map(x=>x[1]);
    if(nw.length)out.push(`<div class="w">Signalé au retour et pas au départ : <b>${nw.join(', ')}</b>.</div>`);else if(r.chk)out.push('<div class="g">Rien de nouveau signalé au retour par rapport au départ.</div>');
    al='<div class="d-al">'+out.join('')+'</div>';}
  return`<table class="et"><tr><th></th><th>Avant, à la livraison</th><th>Après, à la reprise</th></tr>${rows.map(([l,f])=>`<tr><td>${l}</td><td>${cell(a,f)}</td><td>${cell(r,f)}</td></tr>`).join('')}</table>${al}`;}

/* ---------- dossier ---------- */
function ensure(id,cls,html){let m=$(id);if(!m){m=document.createElement('div');m.className='modal xm '+(cls||'');m.id=id;m.innerHTML=html;document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-x]'))shut(id);});}return m;}
const shut=id=>{$(id).classList.remove('on');if(id==='mTrack')trackClose();if(id==='mPick'&&PK.res){PK.res(null);PK.res=null;}};
function openDossier(key){dKey=key;dSig='';ensure('mDossier','','<div class="xbox"><div id="dBody"></div></div>');renderDossier(true);$('mDossier').classList.add('on');$('mDossier').firstElementChild.scrollTop=0;}
const dMaps={};
const pkind=p=>p.kind||(/^permis/i.test(p.label||'')?'permis':/^pi[eè]ce/i.test(p.label||'')?'identite':'autre');
const isImg=f=>/^image\//.test(f.type||'')||/\.(jpe?g|png|webp|gif|heic)$/i.test(f.name||'');
function docsBlock(c){const ps=c.info.pieces||[],find=k=>{const i=ps.findIndex(p=>pkind(p)===k);return i<0?null:{...ps[i],k:i};};
  const tile=(kind,title,hint)=>{const p=find(kind);return`<div class="d-doc ${p?'ok':'no'}"><h5><i></i>${title}</h5>${p?`<a class="th" href="${blob(p.id)}" target="_blank" rel="noopener">${isImg(p)?`<img src="${blob(p.id)}" alt="">`:'PDF'}</a><small>Enregistré${p.date?' le '+fdate(p.date):''}</small><div class="ac"><a class="p" href="${blob(p.id)}" target="_blank" rel="noopener">Voir</a><label>Remplacer<input type="file" accept="image/*,application/pdf" hidden data-dkind="${kind}"></label><button type="button" data-d="delp" data-k="${p.k}">×</button></div>`:`<div class="th">Manquant</div><small>${hint}</small><div class="ac"><label class="p">Ajouter la copie<input type="file" accept="image/*,application/pdf" hidden data-dkind="${kind}"></label></div>`}</div>`;};
  const bs=[...c.bs].reverse().filter(b=>b.status!=='annulee'),b0=bs[0],k0=b0&&b0.contrat;
  const ct=b0?`<div class="d-doc ${k0?'ok':'no'}"><h5><i></i>Contrat signé</h5>${k0?`<a class="th" href="${blob(k0.id)}" target="_blank" rel="noopener">${isImg(k0)?`<img src="${blob(k0.id)}" alt="">`:'PDF'}</a>`:'<div class="th">Manquant</div>'}<small>Location du ${fdate(b0.start)} · ${esc(car(b0.carId).nom)}</small><div class="ac">${k0?`<a class="p" href="${blob(k0.id)}" target="_blank" rel="noopener">Voir</a><label>Remplacer<input type="file" accept="image/*,application/pdf" hidden data-dcontrat="${b0.id}"></label>`:`<label class="p">Ajouter la copie signée<input type="file" accept="image/*,application/pdf" hidden data-dcontrat="${b0.id}"></label><a href="#" data-d="contrat" data-b="${b0.id}">Préparer le contrat</a>`}</div></div>`
    :`<div class="d-doc no"><h5><i></i>Contrat signé</h5><div class="th">Aucune location</div><small>Le contrat se rattache à une réservation.</small></div>`;
  const others=ps.map((p,k)=>({...p,k})).filter(p=>pkind(p)==='autre');
  return`<div class="d-sec">Documents du client</div><div class="d-docs">${tile('permis','Permis de conduire','Photo ou scan du permis, recto et verso si possible.')}${tile('identite','Pièce d\'identité','Carte d\'identité ou passeport.')}${ct}</div>
  ${bs.length>1?`<div class="d-ctl">${bs.slice(1).map(b=>`<div><span>Contrat du ${fdate(b.start)} · ${esc(car(b.carId).nom)}</span>${b.contrat?`<a href="${blob(b.contrat.id)}" target="_blank" rel="noopener">Voir la copie signée</a>`:`<label>Ajouter la copie signée<input type="file" accept="image/*,application/pdf" hidden data-dcontrat="${b.id}"></label>`}</div>`).join('')}</div>`:''}
  <div class="d-sec">Autres pièces<label>+ Ajouter une pièce<input type="file" accept="image/*,application/pdf" hidden data-dkind="autre"></label></div>
  <div class="d-pc">${others.length?others.map(p=>`<span class="p"><a href="${blob(p.id)}" target="_blank" rel="noopener">${esc(p.label||p.name)}</a><button type="button" data-d="delp" data-k="${p.k}" aria-label="Retirer">×</button></span>`).join(''):'<em>Justificatif de domicile, attestation, autre document utile.</em>'}</div>`;}

function renderDossier(force){const m=$('mDossier');if(!m||!m.classList.contains('on')&&!force)return;
  const isNew=dKey==='new',c=isNew?{key:'new',bs:[],info:{},name:'',tel:'',email:'',adresse:'',n:0,days:0,paid:0,km:0}:clients().find(x=>x.key===dKey);
  if(!c){shut('mDossier');return;}
  const sg=JSON.stringify([c.bs,c.info,S.tracks.filter(t=>c.bs.some(b=>b.id===t.id)).map(t=>[t.id,t.status,t.upd]),S.settings,S.fleet]);if(!force&&sg===dSig)return;dSig=sg;
  const openIds=new Set([...m.querySelectorAll('details.dl[open]')].map(d=>d.dataset.b)),first=!m.querySelector('details.dl');
  const i=c.info,num=waNum(c.tel),since=c.bs.length?c.bs[0].start:'';
  const fld=(n,l,v,t,ph)=>`<label>${l}<input name="${n}" type="${t||'text'}" value="${esc(v||'')}" ${ph?`placeholder="${ph}"`:''}></label>`;
  const bs=[...c.bs].reverse();
  $('dBody').innerHTML=`<div class="xh"><div class="d-id"><span class="cl-av">${esc(ini(c.name||'+'))}</span><div><h2 class="d">${isNew?'Nouveau <span class="red">client</span>':esc(c.name)}</h2><small>${isNew?'Remplis la fiche puis enregistre.':(since?'Client depuis '+fdate(since):'Pas encore de location')+(c.tel?' · '+esc(c.tel):'')}</small>${num?`<div class="lk"><a href="tel:+${num}">Appeler</a><a href="https://wa.me/${num}" target="_blank" rel="noopener">WhatsApp</a>${c.email?`<a href="mailto:${esc(c.email)}">E-mail</a>`:''}</div>`:''}</div></div><button type="button" class="x" data-x aria-label="Fermer">×</button></div>
  ${isNew?'':`<div class="d-k"><div><b>${c.n}</b>location${c.n>1?'s':''}</div><div><b>${c.days}</b>jour${c.days>1?'s':''} de location</div><div><b>${fmt(c.paid)}</b>payés${c.due?' · '+fmt(c.due)+' dus':''}</div><div><b>${c.km?c.km.toLocaleString('fr-FR')+' km':'—'}</b>parcourus</div></div>`}
  ${isNew?'':docsBlock(c)}
  <div class="d-sec">Fiche du loueur</div>
  <form id="dForm" onsubmit="return false"><div class="f">${fld('nom','Nom complet',c.name)}${fld('tel','Téléphone',c.tel,'tel')}${fld('email','E-mail',c.email,'email')}${fld('adresse','Adresse',c.adresse)}${fld('naissance','Date de naissance',i.naissance,'date')}${fld('nationalite','Nationalité',i.nationalite)}${fld('permis','N° du permis de conduire',i.permis)}${fld('permisDate','Permis délivré le',i.permisDate,'date')}${fld('piece','N° pièce d\'identité ou passeport',i.piece)}${fld('urgence','Personne à prévenir',i.urgence,'text','Nom et téléphone')}<label class="w">Notes<textarea name="note" placeholder="Ce qu'il faut savoir sur ce client">${esc(i.note||'')}</textarea></label></div><button type="button" class="d-save" data-d="save">Enregistrer la fiche</button></form>
  ${isNew?'':`  <div class="d-sec">Locations (${c.bs.length})</div>
  ${bs.length?bs.map((b,k)=>rental(b,first?k===0:openIds.has(b.id))).join(''):'<div class="d-al"><div>Aucune location enregistrée pour ce client.</div></div>'}`}`;
  for(const k in dMaps)delete dMaps[k];
  m.querySelectorAll('details.dl[open]').forEach(d=>initDMap(d.dataset.b));}
function rental(b,open){const c=car(b.carId),sp=SPEC[c.id]||{},st=fsteps(b),tr=trackOf(b.id),v=b.val||{};
  const pts=tr?dec(tr.p):[],hasMap=b.lat||pts.length>1;
  return`<details class="dl" data-b="${b.id}" ${open?'open':''}><summary><span><b>${esc(c.nom)} ${c.annee}</b><small>${fdate(b.start)} → ${fdate(addDays(b.start,b.days))} · ${b.days} jour${b.days>1?'s':''} · ${kRef(b)}</small></span><span><b>${fmt(b.total)}</b> <span class="tag ${b.status}">${STATUS[b.status]||b.status}</span></span></summary><div class="in">
   <div class="d-sec" style="margin-top:0">Véhicule loué</div>
   <div class="d-g"><div><small>Modèle</small><b>${esc(c.nom)} ${c.annee}</b></div><div><small>Immatriculation</small><b>${esc(c.plaque||'à renseigner')}</b></div><div><small>Catégorie</small><b>${sp.cat||'—'}</b></div><div><small>Couleur</small><b>${esc(c.couleur||'à renseigner')}</b></div><div><small>Boîte</small><b>Automatique</b></div><div><small>Carburant</small><b>Essence</b></div><div><small>Moteur</small><b>${sp.moteur||'—'}</b></div><div><small>Places et portes</small><b>5 places, ${sp.portes||''}</b></div><div><small>N° de châssis</small><b>${esc(c.chassis||'à renseigner')}</b></div><div><small>Tarif appliqué</small><b>${fmt(b.days?b.total/b.days:c.jour)} / jour</b></div><div><small>Paiement</small><b>${b.paid?'Payé':'Non payé'}</b></div><div><small>Contrat</small><b>${b.contrat?`<a href="${blob(b.contrat.id)}" target="_blank" rel="noopener" style="color:var(--red)">copie signée</a>`:'pas de copie signée'}</b></div></div>
   <div class="d-sec">Chaîne de validation<button type="button" data-d="fiche" data-b="${b.id}">Ouvrir la fiche</button></div>
   <div class="d-tl">${st.map(x=>`<div class="${x.ok?'ok':''}"><b>${x.ok?'✓ ':''}${x.t}</b>${x.ok?(x.d&&x.d.at?fdt(x.d.at):'validé'):'en attente'}</div>`).join('')}</div>
   <div class="d-sec">État du véhicule avant et après</div>${etatTable(b)}
   <div class="d-sec">Livraison et parcours</div>
   <div style="font-size:13px"><b>${esc(b.adresse||'Adresse non renseignée')}</b>${tr&&pts.length>1?` · trajet enregistré le ${fdt(tr.start)}, ${km(tr.dist||SMap.len(pts))} en ${dur((pts[pts.length-1][2]||0))}`:tr&&tr.status==='live'?' · livraison en cours':' · aucun trajet enregistré'}</div>
   ${hasMap?`<div class="dmap" id="dmap-${b.id}"></div>`:''}
   <div class="d-tr">${pts.length>1?`<button type="button" class="p" data-d="replay" data-b="${b.id}">Rejouer le trajet</button>`:''}<button type="button" data-d="track" data-b="${b.id}">${tr&&tr.status==='live'?'Suivre en direct':pts.length>1?'Ouvrir le suivi':'Suivre la livraison'}</button><a href="${gmap(b)}" target="_blank" rel="noopener">Google Maps</a></div>
  </div></details>`;}
function mapFor(el,b,pts){const ag=agency(),mk=[{lat:ag.lat,lng:ag.lng,html:SMap.PIN('#141414')}],fit=[[ag.lat,ag.lng]];
  if(b.lat){mk.push({lat:b.lat,lng:b.lng,html:SMap.PIN()});fit.push([b.lat,b.lng]);}
  const m=SMap(el,{lat:b.lat||ag.lat,lng:b.lng||ag.lng,zoom:14});
  if(pts&&pts.length>1){m.setLine(pts.map(p=>[p[0],p[1]]));pts.forEach(p=>fit.push([p[0],p[1]]));mk.push({lat:pts[pts.length-1][0],lng:pts[pts.length-1][1],html:SMap.CAR});}
  else if(b.lat&&ag.set)m.setLine([[ag.lat,ag.lng],[b.lat,b.lng]],{dash:true,color:'#141414'});
  m.setMarkers(mk);requestAnimationFrame(()=>{if(fit.length>1)m.fit(fit,44);});return{m,mk};}
function initDMap(id){const el=$('dmap-'+id);if(!el||dMaps[id])return;const b=S.bookings.find(x=>x.id===id),tr=trackOf(id);dMaps[id]={...mapFor(el,b,tr?dec(tr.p):[]),b};}
function replay(id){initDMap(id);const o=dMaps[id],tr=trackOf(id);if(!o||!tr)return;const pts=dec(tr.p);if(pts.length<2)return;cancelAnimationFrame(o.raf);const t0=performance.now(),T=Math.min(9000,Math.max(3500,pts.length*60));const base=o.mk.slice(0,-1);
  const step=now=>{const f=Math.min(1,(now-t0)/T),x=f*(pts.length-1),i=Math.floor(x),g=x-i,a=pts[i],b=pts[Math.min(pts.length-1,i+1)],p=[a[0]+(b[0]-a[0])*g,a[1]+(b[1]-a[1])*g];
    o.m.setLine(pts.slice(0,i+1).map(q=>[q[0],q[1]]).concat([p]));o.m.setMarkers([...base,{lat:p[0],lng:p[1],html:SMap.CAR}]);if(f<1)o.raf=requestAnimationFrame(step);};o.raf=requestAnimationFrame(step);}
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.dl')&&d.open)initDMap(d.dataset.b);},true);
document.addEventListener('click',async e=>{const t=e.target.closest('#mDossier [data-d]');if(!t)return;const a=t.dataset.d;
  if(a==='fiche'){shut('mDossier');return openFiche(t.dataset.b);}
  if(a==='contrat'){e.preventDefault();close();return openContrat(t.dataset.b);}
  if(a==='replay')return replay(t.dataset.b);
  if(a==='track')return openTrack(t.dataset.b);
  if(a==='save'){if(t._busy)return;const f=$('dForm'),g=n=>f[n].value.trim();if(!g('nom'))return toast('Indique au moins le nom');
    const cur=dKey==='new'?null:clients().find(x=>x.key===dKey),key=dKey==='new'?ckey({tel:g('tel'),client:g('nom')}):dKey;
    if(dKey==='new'&&clients().some(x=>x.key===key)){toast('Ce client a déjà un dossier, je l\'ouvre');dKey=key;return renderDossier(true);}
    t._busy=true;try{const d={...(cur?cur.info:{}),updated:nowIso()};delete d.id;['nom','tel','email','adresse','naissance','nationalite','permis','permisDate','piece','urgence','note'].forEach(n=>d[n]=g(n));if(!d.created)d.created=today;
      await write('clients',key,d);dKey=key;toast('Fiche enregistrée');if(!DB)renderDossier(true);}finally{t._busy=false;}return;}
  if(a==='delp'){const c=clients().find(x=>x.key===dKey);if(!c)return;if(!t._arm){t._arm=1;t.textContent='Retirer ?';return setTimeout(()=>{t._arm=0;t.textContent='×';},2500);}
    const ps=[...(c.info.pieces||[])],p=ps.splice(+t.dataset.k,1)[0],d={...c.info,pieces:ps};delete d.id;await write('clients',dKey,d);try{const A=await assets();A&&p&&await A.delete(p.id);}catch(x){}toast('Pièce retirée');if(!DB)renderDossier(true);}});
document.addEventListener('change',async e=>{const inp=e.target.closest&&e.target.closest('[data-dkind],[data-dcontrat]');if(!inp||!inp.files[0])return;const f=inp.files[0],c=clients().find(x=>x.key===dKey);if(!c)return;const A=await assets();
  if(!A){inp.value='';return toast('Les fichiers ne peuvent pas être enregistrés dans ce mode');}
  if(f.size>20*1048576){inp.value='';return toast('Fichier trop lourd, 20 Mo au maximum');}
  const type=f.type||'application/octet-stream';
  try{toast('Envoi…');const r=await A.upload(f,{type});
    if(inp.dataset.dcontrat){const b=S.bookings.find(x=>x.id===inp.dataset.dcontrat);if(!b)return;const old=b.contrat,nb={...b,contrat:{id:r.id,name:f.name,type,date:today}};delete nb.id;await write('bookings',b.id,nb);try{if(old)await A.delete(old.id);}catch(x){}toast('Contrat signé enregistré');}
    else{const kind=inp.dataset.dkind,label=kind==='permis'?'Permis de conduire':kind==='identite'?'Pièce d\'identité':f.name;let ps=[...(c.info.pieces||[])],old=null;
      if(kind!=='autre'){old=ps.find(p=>pkind(p)===kind);ps=ps.filter(p=>pkind(p)!==kind);}
      ps.push({id:r.id,name:f.name,type,kind,label,date:today});const d={...c.info,nom:c.info.nom||c.name,tel:c.info.tel||c.tel,pieces:ps};delete d.id;await write('clients',dKey,d);try{if(old)await A.delete(old.id);}catch(x){}toast(label+(kind==='autre'?' ajouté au dossier':' enregistré'));}
    if(!DB)renderDossier(true);}catch(x){toast('Envoi impossible');}});

/* ---------- choix d'un point sur la carte ---------- */
const PK={};
function pickPoint(title,lat,lng){ensure('mPick','s',`<div class="xbox"><div class="xh"><h2 class="d" id="pTitle"></h2><button type="button" class="x" data-x aria-label="Fermer">×</button></div><div id="pMap"></div><p style="font-size:13px;color:var(--mute);margin:8px 0 0">Déplace la carte pour amener le repère au bon endroit.</p><div class="mbtn"><button type="button" class="no" id="pLoc">Ma position</button><button type="button" class="ok" id="pOk">Valider ce point</button></div></div>`);
  $('pTitle').textContent=title;$('mPick').classList.add('on');const a=agency();PK.map=SMap($('pMap'),{pin:true,lat:lat||a.lat,lng:lng||a.lng,zoom:lat?16:14});
  $('pLoc').onclick=async()=>{try{const p=await SMap.locate();PK.map.setView(p.lat,p.lng,17);}catch(e){toast('Position indisponible sur cet appareil');}};
  return new Promise(res=>{PK.res=res;$('pOk').onclick=()=>{const c=PK.map.center();PK.res=null;$('mPick').classList.remove('on');res({lat:+c.lat.toFixed(6),lng:+c.lng.toFixed(6)});};});}

/* ---------- carte dans la fiche de validation ---------- */
function ficheMap(b){const ag=agency(),tr=trackOf(b.id),d=b.lat?SMap.dist([ag.lat,ag.lng],[b.lat,b.lng]):0;
  return`<div class="kc"><div class="fm-h"><b>Livraison</b><span>${esc(b.adresse||'Adresse non renseignée')}${b.lat&&ag.set?' · '+km(d)+' de l\'agence à vol d\'oiseau':''}</span></div>${b.lat?'<div class="fmap" id="fMap"></div>':''}
  <div class="fm-a"><button type="button" class="p" data-fk="track">${tr&&tr.status==='live'?'Suivre en direct':tr&&tr.status==='done'?'Voir le trajet':'Suivre la livraison'}</button><button type="button" data-fk="place">${b.lat?'Déplacer le point':'Placer sur la carte'}</button><a href="${gmap(b)}" target="_blank" rel="noopener">Itinéraire Google Maps</a>${ag.set?'':'<button type="button" data-fk="agency">Placer l\'agence</button>'}</div></div>`;}
function ficheInit(b){const el=$('fMap');if(!el)return;const tr=trackOf(b.id);mapFor(el,b,tr?dec(tr.p):[]);}
function ficheAct(a,b){
  if(a==='track'){openTrack(b.id);return true;}
  if(a==='place'){pickPoint('Point de livraison',b.lat,b.lng).then(async p=>{if(!p)return;await write('bookings',b.id,{...b,...p});toast('Point de livraison enregistré');});return true;}
  if(a==='agency'){setAgency();return true;}
  return false;}
async function setAgency(){const a=agency(),p=await pickPoint('Position de l\'agence',a.set?a.lat:0,a.set?a.lng:0);if(!p)return;await write('settings','agency',p);toast('Position de l\'agence enregistrée');}

/* ---------- suivi de livraison ---------- */
const TR={id:null,map:null,watch:null,pts:[],t0:0,mine:false,demo:false,lastW:0,follow:true,msg:''};
function openTrack(id){ensure('mTrack','',`<div class="xbox"><div class="xh"><h2 class="d">Suivi de <span class="red">livraison</span></h2><button type="button" class="x" data-x aria-label="Fermer">×</button></div><div class="t-s" id="tS"></div><div id="tMap"></div><div class="t-k" id="tK"></div><div id="tMsg"></div><div class="d-tr" id="tA"></div></div>`);
  if(TR.id!==id||!TR.mine){trackStopLocal();TR.id=id;TR.pts=[];TR.mine=false;}TR.demo=false;TR.msg='';
  const b=S.bookings.find(x=>x.id===id),ag=agency();$('mTrack').classList.add('on');
  TR.map=SMap($('tMap'),{lat:b.lat||ag.lat,lng:b.lng||ag.lng,zoom:14});TR.fit=false;renderTrack(true);}
function trackClose(){cancelAnimationFrame(TR.raf);TR.demo=false;if(!TR.mine)TR.id=null;}
function trackStopLocal(){if(TR.watch!=null){try{navigator.geolocation.clearWatch(TR.watch);}catch(e){}TR.watch=null;}if(TR.lock){try{TR.lock.release();}catch(e){}TR.lock=null;}}
function renderTrack(force){const m=$('mTrack');if(!m||!m.classList.contains('on')||TR.demo)return;const b=S.bookings.find(x=>x.id===TR.id);if(!b)return;
  const tr=trackOf(b.id),c=car(b.carId),ag=agency(),live=TR.mine||(tr&&tr.status==='live'),done=!TR.mine&&tr&&tr.status==='done';
  const pts=TR.mine?TR.pts:tr?dec(tr.p):[];
  drawTrack(b,pts,live);
  const last=pts[pts.length-1],dist=pts.length>1?SMap.len(pts):0,secs=last?last[2]:0,rest=last&&b.lat?SMap.dist(last,[b.lat,b.lng]):null,spd=secs>20?dist/secs*3.6:0;
  $('tS').className='t-s '+(live?'live':done?'done':'');
  $('tS').innerHTML=`<i></i><span><b>${esc(c.nom)} ${c.annee}</b> pour <b>${esc(b.client)}</b> · ${live?(TR.mine?'suivi en cours depuis ce téléphone':'en route, position reçue '+(tr.upd?'à '+new Date(tr.upd).toLocaleTimeString('fr-FR'):'')):done?'trajet terminé le '+fdt(tr.end||tr.upd):'suivi pas encore démarré'}</span>`;
  $('tK').innerHTML=`<div><b>${pts.length>1?km(dist):'—'}</b>parcourus</div><div><b>${pts.length>1?dur(secs):'—'}</b>de trajet</div><div><b>${rest==null?'—':done?'arrivé':km(rest)}</b>${done?'chez le client':'avant le client'}</div><div><b>${live&&rest!=null&&rest>60?'≈ '+Math.max(1,Math.round(rest*1.3/1000/Math.max(15,spd||25)*60))+' min':spd?Math.round(spd)+' km/h':'—'}</b>${live&&rest!=null&&rest>60?'arrivée estimée':'vitesse moyenne'}</div>`;
  $('tMsg').innerHTML=TR.msg?`<div class="t-msg">${TR.msg}</div>`:!b.lat?'<div class="t-msg">Le point de livraison n\'est pas encore placé sur la carte. Tu peux le placer depuis la fiche de validation.</div>':'';
  $('tA').innerHTML=TR.mine?'<button type="button" class="p" data-t="stop">Voiture arrivée, terminer</button>':live?'<button type="button" data-t="stop">Terminer le suivi</button><a href="'+gmap(b)+'" target="_blank" rel="noopener">Google Maps</a>':`<button type="button" class="p" data-t="start">${done?'Refaire le suivi depuis ce téléphone':'Démarrer le suivi sur ce téléphone'}</button>${done?'<button type="button" data-t="replay">Rejouer le trajet</button>':''}<button type="button" data-t="demo">Voir une démonstration</button><a href="${gmap(b)}" target="_blank" rel="noopener">Google Maps</a>${ag.set?'':'<button type="button" data-t="agency">Placer l\'agence</button>'}`;}
function drawTrack(b,pts,live){const ag=agency(),mk=[{lat:ag.lat,lng:ag.lng,html:SMap.PIN('#141414')}],fit=[[ag.lat,ag.lng]];
  if(b.lat){mk.push({lat:b.lat,lng:b.lng,html:SMap.PIN()});fit.push([b.lat,b.lng]);}
  if(pts.length){const l=pts[pts.length-1];mk.push({lat:l[0],lng:l[1],html:SMap.CAR});TR.map.setLine(pts.length>1?pts.map(p=>[p[0],p[1]]):null);pts.forEach(p=>fit.push([p[0],p[1]]));}else TR.map.setLine(null);
  TR.map.setMarkers(mk);if(!TR.fit||pts.length<3){TR.fit=true;requestAnimationFrame(()=>{if(fit.length>1)TR.map.fit(fit,50);});}
  else if(live&&pts.length){const l=pts[pts.length-1],c=TR.map.center();if(SMap.dist([c.lat,c.lng],l)>400)TR.map.setView(l[0],l[1]);}}
async function pushTrack(final){const b=S.bookings.find(x=>x.id===TR.id);if(!b||!TR.pts.length)return;let pts=TR.pts;if(pts.length>1500){pts=pts.filter((p,i)=>i%2===0||i===pts.length-1);TR.pts=pts;}
  TR.lastW=Date.now();try{await write('tracks',b.id,{status:final?'done':'live',start:new Date(TR.t0).toISOString(),upd:nowIso(),...(final?{end:nowIso()}:{}),p:enc(pts),dist:Math.round(SMap.len(pts)),client:b.client,carId:b.carId});}catch(e){console.error('track write',e);}}
function startTrack(){if(!navigator.geolocation){TR.msg='Cet appareil ne donne pas sa position.';return renderTrack();}
  TR.pts=[];TR.t0=Date.now();TR.mine=true;TR.msg='Recherche de la position GPS…';TR.fit=false;renderTrack();
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>TR.lock=l).catch(()=>{});}catch(e){}
  TR.watch=navigator.geolocation.watchPosition(p=>{const q=[p.coords.latitude,p.coords.longitude,(Date.now()-TR.t0)/1000],l=TR.pts[TR.pts.length-1];
    if(p.coords.accuracy>120&&TR.pts.length)return;if(l&&SMap.dist(l,q)<8){l[2]=q[2];}else TR.pts.push(q);
    TR.msg='Garde cette page ouverte pendant le trajet. Le gérant voit la voiture avancer sur sa carte.';renderTrack();if(Date.now()-TR.lastW>6000)pushTrack(false);},
   err=>{TR.msg=err.code===1?'La position est bloquée sur cette page. Sur cette page de démonstration le GPS peut être refusé ; il fonctionnera une fois l\'espace gérant installé à son adresse définitive. En attendant, regarde la démonstration.':'Position GPS introuvable pour le moment. Vérifie que la localisation du téléphone est activée.';if(err.code===1){trackStopLocal();TR.mine=false;}renderTrack();},
   {enableHighAccuracy:true,maximumAge:2000,timeout:20000});}
async function stopTrack(){const b=S.bookings.find(x=>x.id===TR.id);if(TR.mine){trackStopLocal();await pushTrack(true);TR.mine=false;toast('Trajet enregistré dans le dossier');}
  else{const tr=trackOf(TR.id);if(tr){const d={...tr,status:'done',end:nowIso()};delete d.id;await write('tracks',TR.id,d);toast('Suivi terminé');}}
  TR.msg='';if(!DB)renderTrack();}
function demo(){const b=S.bookings.find(x=>x.id===TR.id),ag=agency(),A=[ag.lat,ag.lng],B=b.lat?[b.lat,b.lng]:[ag.lat+.012,ag.lng-.009];
  const way=[A,[A[0],A[1]+(B[1]-A[1])*.35],[A[0]+(B[0]-A[0])*.55,A[1]+(B[1]-A[1])*.35],[A[0]+(B[0]-A[0])*.55,A[1]+(B[1]-A[1])*.8],[B[0],A[1]+(B[1]-A[1])*.8],B],pts=[];
  for(let i=1;i<way.length;i++)for(let k=0;k<14;k++)pts.push([way[i-1][0]+(way[i][0]-way[i-1][0])*k/14,way[i-1][1]+(way[i][1]-way[i-1][1])*k/14]);pts.push(B);
  const total=SMap.len(pts),T=14000,t0=performance.now();TR.demo=true;cancelAnimationFrame(TR.raf);
  $('tS').className='t-s live';$('tS').innerHTML='<i></i><span><b>Démonstration</b> · voilà ce que tu verras pendant une vraie livraison. Rien n\'est enregistré.</span>';$('tMsg').innerHTML='';$('tA').innerHTML='<button type="button" data-t="enddemo">Arrêter la démonstration</button>';
  TR.map.fit([A,B],50);
  const step=now=>{if(!TR.demo)return;const f=Math.min(1,(now-t0)/T),n=Math.max(1,Math.floor(f*(pts.length-1))),cur=pts.slice(0,n+1),l=cur[cur.length-1],d=SMap.len(cur);
    TR.map.setLine(cur);TR.map.setMarkers([{lat:A[0],lng:A[1],html:SMap.PIN('#141414')},{lat:B[0],lng:B[1],html:SMap.PIN()},{lat:l[0],lng:l[1],html:SMap.CAR}]);
    const secs=f*total/1000/28*3600,rest=total-d;$('tK').innerHTML=`<div><b>${km(d)}</b>parcourus</div><div><b>${dur(secs)}</b>de trajet</div><div><b>${f>=1?'arrivé':km(rest)}</b>${f>=1?'chez le client':'avant le client'}</div><div><b>${f>=1?'28 km/h':'≈ '+Math.max(1,Math.round(rest/1000/28*60))+' min'}</b>${f>=1?'vitesse moyenne':'arrivée estimée'}</div>`;
    if(f<1)TR.raf=requestAnimationFrame(step);};TR.raf=requestAnimationFrame(step);}
function replayTrack(){const tr=trackOf(TR.id);if(!tr)return;const pts=dec(tr.p),b=S.bookings.find(x=>x.id===TR.id);if(pts.length<2)return;cancelAnimationFrame(TR.raf);const t0=performance.now(),T=Math.min(9000,Math.max(3500,pts.length*60));
  const step=now=>{const f=Math.min(1,(now-t0)/T),n=Math.max(1,Math.round(f*(pts.length-1)));drawTrack(b,pts.slice(0,n+1),false);if(f<1&&$('mTrack').classList.contains('on'))TR.raf=requestAnimationFrame(step);};TR.raf=requestAnimationFrame(step);}
document.addEventListener('click',e=>{const t=e.target.closest('#mTrack [data-t]');if(!t)return;const a=t.dataset.t;
  if(a==='start')startTrack();if(a==='stop')stopTrack();if(a==='demo')demo();if(a==='enddemo'){TR.demo=false;cancelAnimationFrame(TR.raf);TR.fit=false;renderTrack(true);}if(a==='replay')replayTrack();if(a==='agency')setAgency();});
/* pastille « livraison en cours » */
function chip(){let c=$('liveChip');if(!c){c=document.createElement('button');c.id='liveChip';c.type='button';document.body.appendChild(c);c.addEventListener('click',()=>c.dataset.id&&openTrack(c.dataset.id));}
  const fresh=S.tracks.filter(t=>t.status==='live'&&Date.now()-new Date(t.upd||0)<30*60000)[0],mo=$('mTrack');
  if(fresh&&!(mo&&mo.classList.contains('on'))){c.dataset.id=fresh.id;c.innerHTML=`<i></i>Livraison en cours${fresh.client?' chez '+esc(fresh.client):''} · suivre`;c.classList.add('on');}else c.classList.remove('on');}

function render(D){if(view==='clients')renderClients();renderDossier();renderTrack();chip();}
window.DOS={render,ckey,open:openDossier,etatForm,etatRead,ficheMap,ficheInit,ficheAct,clients};
if(typeof lastD!=='undefined'&&lastD)render(lastD);
})();
(function(){const s=document.createElement('style');s.textContent='.xm #dForm{width:auto;max-height:none;overflow:visible;padding:0;box-shadow:none;border-radius:0;background:none}';document.head.appendChild(s);})();
