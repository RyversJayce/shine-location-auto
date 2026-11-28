/* Vue Documents & échéances : conformité, tuiles par voiture, prochaines échéances */
(function(){
const st=document.createElement('style');st.textContent=`
.dx-tl{background:var(--panel);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:16px 20px 12px;margin-top:16px}
.dx-tl h3{margin:0 0 4px;font-size:15px}
.dx-tl .hd2{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px}
.dx-tl .hd2 button{min-height:40px;padding:0 16px;border-radius:999px;background:var(--red);color:#fff;font-weight:700}
.dx-ax{position:relative;height:74px;margin:0 8px}
.dx-ax .ln{position:absolute;left:0;right:0;top:34px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--red) 0,var(--amber) 9%,var(--green) 22%,var(--green) 100%);opacity:.3}
.dx-ax .mo{position:absolute;top:46px;font-size:11px;color:var(--mute);transform:translateX(-50%);white-space:nowrap}
.dx-ax .tk{position:absolute;top:29px;width:1px;height:14px;background:var(--line)}
.dx-ax .dt{position:absolute;top:24px;width:24px;height:24px;margin-left:-12px;border-radius:50%;border:3px solid var(--panel);box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer;transform:scale(0);animation:dxpop .5s cubic-bezier(.3,1.5,.5,1) forwards;transition:filter .2s}
.dx-ax .dt:hover{filter:brightness(1.15);z-index:2}
.dx-ax .dt.ok{background:var(--green)}.dx-ax .dt.warn{background:var(--amber)}.dx-ax .dt.bad{background:var(--red)}
.dx-ax .td{position:absolute;top:2px;left:0;font-size:11px;font-weight:800;color:var(--ink)}
.dx-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px}
.dx-c{background:var(--panel);border:1px solid var(--line);border-radius:22px;overflow:hidden;box-shadow:var(--shadow);opacity:0;animation:mxin .55s cubic-bezier(.2,.8,.2,1) forwards}
.dx-h{position:relative;display:flex;align-items:center;gap:14px;padding:16px;color:#fff;background:#141414 center/cover;min-height:92px}
.dx-h::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,12,.92) 30%,rgba(10,10,12,.72) 100%)}
.dx-h>*{position:relative}
.dx-h h3{margin:0;font:italic 800 26px/1 "Saira Condensed",sans-serif;text-transform:uppercase}
.dx-h small{color:#d5d7de;font-size:12.5px}
.dx-h .pc{margin-left:auto;text-align:right;font:italic 800 30px/1 "Saira Condensed",sans-serif}
.dx-h .pc small{display:block;font:500 11.5px Inter,sans-serif}
.dx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;padding:14px}
.dx-t{position:relative;text-align:left;border-radius:16px;padding:12px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font:inherit;cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s;display:flex;flex-direction:column;gap:4px;min-height:118px}
.dx-t:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.dx-t .ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;margin-bottom:2px}
.dx-t .ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dx-t b{font-size:13.5px;line-height:1.2}
.dx-t small{font-size:12px;color:var(--mute)}
.dx-t .g{height:5px;border-radius:3px;background:var(--line);overflow:hidden;margin-top:auto}
.dx-t .g i{display:block;height:100%;width:0;border-radius:3px;transition:width 1s cubic-bezier(.2,.8,.2,1)}
.dx-t.ok .ic{background:rgba(31,157,85,.14);color:var(--green)}.dx-t.ok .g i{background:var(--green)}
.dx-t.warn{border-color:var(--amber)}.dx-t.warn .ic{background:rgba(224,148,11,.16);color:var(--amber)}.dx-t.warn .g i{background:var(--amber)}.dx-t.warn small{color:var(--amber);font-weight:700}
.dx-t.bad{border-color:var(--red);background:var(--red-soft)}.dx-t.bad .ic{background:var(--red);color:#fff}.dx-t.bad .g i{background:var(--red)}.dx-t.bad small{color:var(--red);font-weight:700}
.dx-t.no{border-style:dashed;background:none}.dx-t.no .ic{background:var(--panel2);color:var(--mute)}.dx-t.no small{color:var(--red);font-weight:700}
.dx-t .rn{position:absolute;top:10px;right:10px;font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:999px;background:var(--red);color:#fff}
@keyframes dxpop{to{transform:scale(1)}}
@media(max-width:1000px){.dx-cards{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.dx-g{grid-template-columns:1fr 1fr;padding:10px;gap:8px}}
`;document.head.appendChild(st);
const IC={assurance:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',visite:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500M8.500 11l2 2 3-3.500"/>',cartegrise:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h5M7 14h10"/>',vignette:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500v9M9.500 9.500h4a1.500 1.500 0 010 3h-3a1.500 1.500 0 000 3h4"/>',transport:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 14l2 2 4-4"/>',patente:'<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>',extincteur:'<path d="M9 21h6V10a3 3 0 00-6 0zM12 7V4M12 4h4l2 2M12 4H9"/>',trousse:'<rect x="3" y="7" width="18" height="13" rx="2.500"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M12 10.500v6M9 13.500h6"/>',autre:'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>'};
const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]||IC.autre}</svg>`;
const REQ_CAR=['assurance','visite','cartegrise','vignette','extincteur','trousse'],REQ_AG=['transport','patente'];
const state0=d=>{if(!d.fin)return['ok','Permanent',100];const l=daysBetween(today,d.fin),tot=d.debut?Math.max(1,daysBetween(d.debut,d.fin)):365;return l<0?['bad','Expiré depuis '+(-l)+' j',100]:l<=(d.rappel||30)?['warn','Expire dans '+l+' j',Math.max(4,100*l/tot)]:['ok','Valide encore '+l+' j',Math.max(4,Math.min(100,100*l/tot))];};
/* ---- trousse de secours ---- */
if(!DOCTYPES.some(t=>t.k==='trousse'))DOCTYPES.splice(DOCTYPES.length-1,0,{k:'trousse',l:'Trousse de secours',mois:6,cat:'entretien',h:'Kit de premiers soins à bord, contenu à contrôler régulièrement.'});
const KIT=[['Compresses stériles',1],['Pansements adhésifs',1],['Bandes de gaze',1],['Sparadrap',1],['Antiseptique (désinfectant)',1],['Sérum physiologique',1],['Gants jetables',1],['Ciseaux',0],['Pince à échardes',0],['Couverture de survie',0]];
const ym=today.slice(0,7),ymEnd=m=>{const [y,mo]=m.split('-').map(Number);return m+'-'+String(new Date(y,mo,0).getDate()).padStart(2,'0');};
function kitState(d){const k=d.kit||[],miss=k.filter(x=>!x.ok),exp=k.filter(x=>x.ok&&x.exp&&x.exp<ym),soon=k.filter(x=>x.ok&&x.exp&&x.exp>=ym&&daysBetween(today,ymEnd(x.exp))<=60),next=d.debut?addMonths(d.debut,6):today,late=next<today,n=miss.length+exp.length;
  const okN=k.length-n,w=k.length?100*okN/k.length:0;
  if(n)return['bad',[miss.length?miss.length+' manquant'+(miss.length>1?'s':''):'',exp.length?exp.length+' périmé'+(exp.length>1?'s':''):''].filter(Boolean).join(', '),Math.max(6,w)];
  if(soon.length)return['warn',soon.length+' article'+(soon.length>1?'s':'')+' bientôt périmé'+(soon.length>1?'s':''),w];
  if(late)return['warn','Contrôle à refaire',w];
  return['ok','Complète et à jour',100];}
const state=d=>d.type==='trousse'?kitState(d):state0(d);
let kitCar=null;
function openKit(carId){kitCar=carId;let m=$('mKit');if(!m){m=document.createElement('div');m.className='modal';m.id='mKit';m.innerHTML='<form id="kitForm" onsubmit="return false" style="width:min(100%,600px)"><h2 class="d">Trousse de <span class="red">secours</span></h2><div id="kitBody"></div><div class="mbtn"><button type="button" class="no" id="kitNo">Fermer</button><button type="button" class="ok" id="kitOk">Enregistrer le contrôle</button></div></form>';document.body.appendChild(m);
    const s2=document.createElement('style');s2.textContent='.kt-r{display:grid;grid-template-columns:auto minmax(0,1fr) 150px;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--line);font-size:14px}.kt-r:first-of-type{border-top:0}.kt-r input[type=checkbox]{width:22px;height:22px;accent-color:var(--green)}.kt-r input[type=month],.kt-r input[type=text]{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);font:inherit;color:var(--ink)}.kt-r small{display:block;font-size:12px;color:var(--mute)}.kt-r small.b{color:var(--red);font-weight:700}.kt-r small.w{color:var(--amber);font-weight:700}.kt-r em{font-style:normal;color:var(--mute);font-size:12.5px}.kt-top{display:flex;gap:12px;align-items:end;flex-wrap:wrap;margin-bottom:10px}.kt-top label{font-size:12.5px;font-weight:600;color:var(--mute)}.kt-top input{display:block;margin-top:4px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);font:inherit;color:var(--ink)}.kt-add{display:flex;gap:8px;margin-top:10px}.kt-add input{flex:1;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);font:inherit;color:var(--ink)}.kt-add button{padding:0 14px;border-radius:10px;border:1px solid var(--line);font-weight:700}@media(max-width:520px){.kt-r{grid-template-columns:auto minmax(0,1fr)}.kt-r>span:last-child{grid-column:2}}';document.head.appendChild(s2);
    m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('on');});$('kitNo').onclick=()=>m.classList.remove('on');
    $('kitBody').addEventListener('click',e=>{if(e.target.id==='kitAdd'){const i=$('kitNew'),v=i.value.trim();if(!v)return;$('kitRows').insertAdjacentHTML('beforeend',kitRow({l:v,ok:true,exp:'',p:1}));i.value='';}});
    $('kitBody').addEventListener('change',e=>{const r=e.target.closest('.kt-r');if(r)kitHint(r);});
    $('kitOk').onclick=async()=>{const b=$('kitOk');if(b._busy)return;b._busy=true;try{const c=car(kitCar),old=S.docs.find(d=>d.type==='trousse'&&d.carId===kitCar);
      const kit=[...document.querySelectorAll('#kitRows .kt-r')].map(r=>({l:r.dataset.l,ok:r.querySelector('[type=checkbox]').checked,exp:(r.querySelector('[type=month]')||{}).value||'',p:+r.dataset.p}));
      const verif=$('kitDate').value||today,d={type:'trousse',carId:kitCar,custom:'',numero:'',cout:0,debut:verif,rappel:60,kit},st=kitState(d),exps=kit.filter(x=>x.ok&&x.exp).map(x=>ymEnd(x.exp)).sort();
      d.fin=st[0]==='bad'?(exps[0]&&exps[0]<today?exps[0]:verif):[addMonths(verif,6),...(exps[0]?[exps[0]]:[])].sort()[0];d.note=st[1];
      await write('docs',old?old.id:uid(),d);m.classList.remove('on');toast('Contrôle de la trousse enregistré · '+c.nom+' '+c.annee);}finally{b._busy=false;}};}
  const c=car(carId),d=S.docs.find(x=>x.type==='trousse'&&x.carId===carId),kit=d&&d.kit?d.kit:KIT.map(([l,p])=>({l,ok:false,exp:'',p}));
  $('kitBody').innerHTML=`<div class="kt-top"><div style="flex:1;min-width:180px"><b>${esc(c.nom)} ${c.annee}</b><small style="display:block;color:var(--mute)">${d?'Dernier contrôle le '+fdate(d.debut)+' · prochain avant le '+fdate(addMonths(d.debut,6)):'Premier contrôle : coche ce qui est dans la trousse et note les dates de péremption.'}</small></div><label>Contrôle fait le<input type="date" id="kitDate" value="${today}" max="${today}"></label></div><div id="kitRows">${kit.map(kitRow).join('')}</div><div class="kt-add"><input id="kitNew" placeholder="Ajouter un article, par exemple paracétamol"><button type="button" id="kitAdd">Ajouter</button></div>`;
  document.querySelectorAll('#kitRows .kt-r').forEach(kitHint);m.classList.add('on');}
function kitRow(x){return`<label class="kt-r" data-l="${esc(x.l)}" data-p="${x.p?1:0}"><input type="checkbox" ${x.ok?'checked':''}><span>${esc(x.l)}<small></small></span><span>${x.p?`<input type="month" value="${esc(x.exp||'')}" title="Date de péremption">`:'<em>sans péremption</em>'}</span></label>`;}
function kitHint(r){const ok=r.querySelector('[type=checkbox]').checked,mo=r.querySelector('[type=month]'),s=r.querySelector('small'),e=mo&&mo.value;
  if(!ok){s.className='b';s.textContent='manquant, à racheter';}else if(e&&e<ym){s.className='b';s.textContent='périmé, à remplacer';}else if(e&&daysBetween(today,ymEnd(e))<=60){s.className='w';s.textContent='périme bientôt';}else if(mo&&!e){s.className='';s.textContent='note la date de péremption';}else{s.className='';s.textContent='présent';}}
let sig='';
function render(D){const v=$('v-docs');if(!v||view!=='docs')return;
  if(!$('dxTop')){$('docKpis').style.display='none';$('docList').closest('.card').style.display='none';$('docKpis').insertAdjacentHTML('beforebegin','<div id="dxTop"></div><div class="dx-tl"><div class="hd2"><div><h3>Prochaines échéances, 12 mois</h3><small style="color:var(--mute)" id="dxN"></small></div><button type="button" data-add="doc">+ Document</button></div><div class="dx-ax" id="dxAx"></div></div><div class="dx-cards" id="dxCards"></div>');
    v.addEventListener('click',e=>{const kt=e.target.closest('[data-kit]');if(kt){e.stopPropagation();return openKit(kt.dataset.kit);}const n=e.target.closest('[data-dnew]');if(n){const [c,t]=n.dataset.dnew.split('|');openDoc(null,{type:t,carId:c});try{docHint();}catch(x){}}});}
  const s=JSON.stringify([S.docs,D.C.map(c=>[c.id,c.photo]),today,document.documentElement.dataset.theme]);if(s===sig)return;sig=s;
  const groups=[...D.C.map(c=>({id:c.id,n:c.nom,y:c.annee,ph:c.photo,req:REQ_CAR})),{id:'all',n:'L\'agence',y:'',ph:'',req:REQ_AG}];
  let need=0,good=0,nb=0,nw=0;
  const cards=groups.map((g,gi)=>{const docs=S.docs.filter(d=>d.carId===g.id),tiles=[];let ok=0;
    g.req.forEach(t=>{const ds=docs.filter(d=>d.type===t).sort((a,b)=>String(b.fin||'9').localeCompare(String(a.fin||'9'))),d=ds[0];need++;
      if(!d)return tiles.push(`<button type="button" class="dx-t no" ${t==='trousse'?`data-kit="${g.id}"`:`data-dnew="${g.id}|${t}"`}><span class="ic">${svg(t)}</span><b>${esc(dtype(t).l)}</b><small>${t==='trousse'?'À contrôler':'À ajouter'}</small></button>`);
      tiles.push(tile(d));const k=state(d)[0];if(k!=='bad'){ok++;good++;}});
    docs.filter(d=>!g.req.includes(d.type)).forEach(d=>tiles.push(tile(d)));
    docs.forEach(d=>{const k=state(d)[0];if(k==='bad')nb++;if(k==='warn')nw++;});
    const pc=Math.round(100*ok/g.req.length);
    return`<div class="dx-c" style="animation-delay:${gi*80}ms"><div class="dx-h" ${g.ph?`style="background-image:url(${g.ph})"`:''}><div><h3>${esc(g.n)} <span style="color:#ff5a6a">${g.y}</span></h3><small>${ok} papier${ok>1?'s':''} en règle sur ${g.req.length} obligatoire${g.req.length>1?'s':''}</small></div><div class="pc" style="color:${pc===100?'#5fe39a':pc>=50?'#f2b23a':'#ff8c98'}">${pc}%<small style="color:#d5d7de">en règle</small></div></div><div class="dx-g">${tiles.join('')}</div></div>`;});
  function tile(d){const [k,txt,w]=state(d);if(d.type==='trousse')return`<button type="button" class="dx-t ${k}" data-kit="${d.carId}"><span class="ic">${svg('trousse')}</span>${k!=='ok'?'<span class="rn">Contrôler</span>':''}<b>Trousse de secours</b><small>${txt}</small><small style="color:var(--mute);font-weight:500">contrôlée le ${fdate(d.debut)} · ${(d.kit||[]).filter(x=>x.ok).length} articles sur ${(d.kit||[]).length}</small><div class="g"><i data-w="${Math.round(w)}"></i></div></button>`;return`<button type="button" class="dx-t ${k}" data-dedit="${d.id}"><span class="ic">${svg(d.type)}</span>${k!=='ok'&&d.fin?`<span class="rn" data-renew="${d.id}">Renouveler</span>`:''}<b>${esc(docName(d))}</b><small>${txt}</small><small style="color:var(--mute);font-weight:500">${d.fin?'jusqu\'au '+fdate(d.fin):'sans date de fin'}${d.numero?' · '+esc(d.numero):''}</small><div class="g"><i data-w="${Math.round(w)}"></i></div></button>`;}
  const score=need?Math.round(100*good/need):0,col=score>=80?'#3fc478':score>=50?'#f2b23a':'#ff3b4e',C=2*Math.PI*56,miss=need-good;
  const msg=!S.docs.length?'Aucun papier n\'est encore enregistré. Touche une case « À ajouter » sous chaque voiture : assurance, visite technique, carte grise, vignette, extincteur, trousse de secours.':nb?`<b>${nb} document${nb>1?'s':''} expiré${nb>1?'s':''}</b>, à régulariser avant de sortir la voiture.`:nw?`Rien d'expiré. <b>${nw} document${nw>1?'s':''} arrive${nw>1?'nt':''} à échéance</b>, pense au renouvellement.`:miss?`Rien d'expiré. Il reste <b>${miss} papier${miss>1?'s':''} obligatoire${miss>1?'s':''} à enregistrer</b>.`:'<b>Tous les papiers sont en règle.</b> En cas de contrôle, tout est là.';
  $('dxTop').innerHTML=`<div class="mx-hero"><div class="mx-big"><svg viewBox="0 0 132 132"><circle class="bg" cx="66" cy="66" r="56"/><circle class="fg" cx="66" cy="66" r="56" style="stroke:${col}" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-o="${C*(1-score/100)}"/></svg><b>${score}<small>%</small></b></div>
    <div><h2 class="d">Papiers en <span style="color:#ff3b4e">règle</span></h2><p>${msg}</p></div>
    <div class="mx-pills"><div><b>${nb}</b><i style="background:#ff3b4e"></i>expirés</div><div><b>${nw}</b><i style="background:#f2b23a"></i>bientôt</div><div><b>${good}</b><i style="background:#3fc478"></i>en règle</div><div><b>${miss}</b>à ajouter</div></div></div>`;
  /* frise 12 mois */
  const end=addDays(today,365),span=395,x=d=>Math.max(0,Math.min(100,100*(daysBetween(today,d)+30)/span));
  let ax='<div class="ln"></div>';for(let i=0;i<=12;i++){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+i);const ds=iso(d);if(ds<=end)ax+=`<span class="tk" style="left:${x(ds)}%"></span><span class="mo" style="left:${x(ds)}%">${MOIS[d.getMonth()]}</span>`;}
  ax+=`<span class="td" style="left:${x(today)}%;transform:translateX(-50%)">Aujourd'hui</span><span class="tk" style="left:${x(today)}%;background:var(--ink);height:22px;top:20px;width:2px"></span>`;
  const due=S.docs.filter(d=>d.fin&&d.fin<=end).sort((a,b)=>a.fin.localeCompare(b.fin));
  ax+=due.map((d,i)=>{const [k,txt]=state(d);return`<span class="dt ${k}" ${d.type==='trousse'?`data-kit="${d.carId}"`:`data-dedit="${d.id}"`} style="left:${x(d.fin)}%;animation-delay:${i*70}ms" title="${esc(docName(d)+' · '+(d.carId==='all'?'Agence':car(d.carId).nom+' '+car(d.carId).annee)+' · '+txt)}"></span>`;}).join('');
  $('dxAx').innerHTML=ax;$('dxN').textContent=due.length?due.length+' échéance'+(due.length>1?'s':'')+', la prochaine le '+fdate((due.find(d=>d.fin>=today)||due[0]).fin):'Aucune date enregistrée pour le moment';
  $('dxCards').innerHTML=cards.join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{v.querySelectorAll('.fg[data-o]').forEach(e=>e.style.strokeDashoffset=e.dataset.o);v.querySelectorAll('.g i[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');}));
}
window.DOCX={render};
if(typeof lastD!=='undefined'&&lastD)render(lastD);
})();
