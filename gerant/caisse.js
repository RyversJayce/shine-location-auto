/* Vue Caisse & trésorerie */
(function(){
const st=document.createElement('style');st.textContent=`
.cz-top{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr);gap:16px}
.cz-hero{position:relative;overflow:hidden;border-radius:22px;padding:22px 24px 0;color:#fff;background:radial-gradient(120% 140% at 0% 0%,#3a0a10 0%,#16171c 55%,#0e0f13 100%);box-shadow:var(--shadow);min-height:190px;display:flex;flex-direction:column}
.cz-hero small{color:#c9ccd6;font-size:13px;font-weight:600}
.cz-hero .big{font:italic 800 clamp(34px,4.4vw,52px)/1 "Saira Condensed",sans-serif;margin:6px 0 8px;font-variant-numeric:tabular-nums;letter-spacing:.01em}
.cz-hero .big em{font-style:italic;font-size:.5em;color:#ff5a6a;margin-left:8px}
.cz-hero .dl{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.1);align-self:flex-start}
.cz-hero .dl.up{color:#5fe39a}.cz-hero .dl.dn{color:#ff8c98}
.cz-hero svg{display:block;width:calc(100% + 48px);margin:auto -24px 0;height:74px}
.cz-hero .sl{fill:none;stroke:#ff5a6a;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:czdraw 1.4s .1s cubic-bezier(.3,.7,.2,1) forwards}
.cz-hero .sa{opacity:0;animation:czfade .9s .7s forwards}
.cz-w{position:relative;overflow:hidden;border-radius:22px;padding:20px;background:var(--panel);border:1px solid var(--line);box-shadow:var(--shadow);cursor:pointer;transition:transform .25s,border-color .25s;display:flex;flex-direction:column;gap:6px;text-align:left;color:var(--ink);font:inherit}
.cz-w:hover{transform:translateY(-4px)}
.cz-w[aria-pressed=true]{border-color:var(--red);box-shadow:0 0 0 3px var(--red-soft),var(--shadow)}
.cz-w .ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:#fff;margin-bottom:4px}
.cz-w .ic svg,.cz-r .ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cz-w small{color:var(--mute);font-weight:600;font-size:13px}
.cz-w b{font-size:24px;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.cz-w .sh{height:6px;border-radius:3px;background:var(--panel2);overflow:hidden;margin-top:4px}
.cz-w .sh i{display:block;height:100%;width:0;border-radius:3px;transition:width 1s cubic-bezier(.2,.8,.2,1)}
.cz-w .io{display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-top:2px}
.cz-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:16px 0}
.cz-bar input{flex:1 1 180px;min-height:42px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:var(--panel);font:inherit;color:var(--ink)}
.cz-bar .add{min-height:42px;padding:0 18px;border-radius:999px;background:var(--red);color:#fff;font-weight:700}
.cz-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;background:var(--panel);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);overflow:hidden}
.cz-sum>div{padding:16px 20px;border-left:1px solid var(--line)}.cz-sum>div:first-child{border-left:0}
.cz-sum small{color:var(--mute);font-weight:600;font-size:12.5px;display:block}
.cz-sum b{font-size:22px;font-variant-numeric:tabular-nums}
.cz-sum>div>span{font-size:12px;color:var(--mute)}
.cz-rt{grid-column:1/-1;height:8px;display:flex;gap:2px;padding:0!important;border:0!important;background:var(--panel)}
.cz-rt i{display:block;height:100%;width:0;transition:width 1s cubic-bezier(.2,.8,.2,1)}
.cz-main{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px;margin-top:16px;align-items:start}
.cz-day{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--mute);padding:14px 4px 6px}
.cz-day span{letter-spacing:0;text-transform:none;font-weight:700;font-variant-numeric:tabular-nums}
.cz-r{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:11px 10px;border-radius:14px;cursor:pointer;transition:background .2s,transform .2s;opacity:0;animation:czin .45s cubic-bezier(.2,.8,.2,1) forwards}
.cz-r:hover{background:var(--panel2);transform:translateX(3px)}
.cz-r .ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center}
.cz-r .ic.in{background:rgba(31,157,85,.13);color:var(--green)}.cz-r .ic.out{background:var(--red-soft);color:var(--red)}
.cz-r .tx b{display:block;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cz-r .tx small{display:block;color:var(--mute);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cz-r .am{text-align:right;white-space:nowrap}
.cz-r .am b{display:block;font-size:15px;font-variant-numeric:tabular-nums}
.cz-r .am small{color:var(--mute);font-size:11.5px}
.cz-more{display:block;width:100%;margin-top:8px;padding:11px;border-radius:12px;border:1px dashed var(--line);font-weight:700;color:var(--mute)}
.cz-ch{position:relative;touch-action:pan-y}
.cz-ch svg{display:block;width:100%;overflow:visible}
.cz-ch text{font:500 11px Inter,sans-serif;fill:var(--mute)}
.cz-ch .l{fill:none;stroke:var(--red);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:czdraw 1.2s cubic-bezier(.3,.7,.2,1) forwards}
.cz-ch .a{opacity:0;animation:czfade .8s .5s forwards}
@keyframes czdraw{to{stroke-dashoffset:0}}@keyframes czfade{to{opacity:1}}@keyframes czin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:1000px){.cz-top{grid-template-columns:1fr 1fr}.cz-hero{grid-column:1/-1}.cz-main{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.cz-w b{font-size:19px}.cz-w{padding:14px}.cz-sum b{font-size:16px}.cz-sum>div{padding:12px}.cz-r{grid-template-columns:40px minmax(0,1fr) auto;gap:10px;padding:10px 4px}.cz-r .ic{width:40px;height:40px}}
`;document.head.appendChild(st);

const IC={location:'<path d="M5 16l1.5-5.5A2 2 0 018.4 9h7.2a2 2 0 011.9 1.5L19 16M5 16h14v3H5z"/><circle cx="8" cy="19" r="1.2"/><circle cx="16" cy="19" r="1.2"/>',carburant:'<path d="M12 3s6 6.4 6 11a6 6 0 01-12 0c0-4.600 6-11 6-11z"/>',entretien:'<path d="M14.500 6.500a4 4 0 00-5.200 5.200L3 18l3 3 6.300-6.300a4 4 0 005.200-5.200l-2.600 2.600-2.400-.6-.6-2.400z"/>',assurance:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',lavage:'<path d="M5 14h14l-1.500-5h-11zM7 18v-4M17 18v-4M9 4v2M12 3v3M15 4v2"/>',autre:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.500 2.500"/>',airtel:'<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M10.500 18.500h3"/>',especes:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>'};
const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]||IC.autre}</svg>`;
let CS={p:'m0',type:'all',mode:'all',q:'',n:40};try{Object.assign(CS,JSON.parse(localStorage.getItem('shine_cz')||'{}'));}catch(e){}CS.q='';CS.n=40;
const keep=()=>{try{localStorage.setItem('shine_cz',JSON.stringify({p:CS.p,type:CS.type,mode:CS.mode}));}catch(e){}};
const sgn=x=>x.type==='entree'?x.montant:-x.montant;
const mShift=o=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-o);return iso(d).slice(0,7);};
function range(){const t=today;if(CS.p==='m0')return[t.slice(0,7)+'-01',t,'ce mois'];if(CS.p==='m1'){const m=mShift(1);return[m+'-01',m+'-31','le mois dernier'];}if(CS.p==='m3')return[mShift(2)+'-01',t,'les 3 derniers mois'];if(CS.p==='y')return[t.slice(0,4)+'-01-01',t,'cette année'];return['0000','9999','depuis le début'];}
const nums={};
function count(el,to,key){const from=nums[key]??0;nums[key]=to;if(from===to){el.textContent=Math.round(to).toLocaleString('fr-FR');return;}const t0=performance.now();const stp=n=>{const t=Math.min(1,(n-t0)/900),e=1-Math.pow(1-t,3);el.textContent=Math.round(from+(to-from)*e).toLocaleString('fr-FR');if(t<1)requestAnimationFrame(stp);};requestAnimationFrame(stp);}
const tip=(html,ev)=>{const t=$('tip');if(!t)return;t.innerHTML=html;t.classList.add('on');const w=t.offsetWidth,h=t.offsetHeight;let x=ev.clientX+14,y=ev.clientY-h-12;if(x+w>innerWidth-8)x=ev.clientX-w-14;if(x<8)x=8;if(y<8)y=ev.clientY+16;t.style.left=x+'px';t.style.top=y+'px';};
const tipOff=()=>{const t=$('tip');t&&t.classList.remove('on');};
let sig='';
function render(force){const v=$('v-cash');if(!v||view!=='cash')return;
  if(!v._cz){v._cz=1;v.innerHTML=`<div id="cashKpis" hidden></div><div id="cashList" hidden></div>
    <div class="cz-top" id="czTop"></div>
    <div class="cz-bar"><div class="seg" id="czP"></div><div class="seg" id="czT"></div><input id="czQ" type="search" placeholder="Chercher : carburant, un client, un montant"><button type="button" class="add" data-add="cash">+ Entrée / sortie</button></div>
    <div class="cz-sum" id="czSum"></div>
    <div class="cz-main"><div class="card"><div class="hd"><h3 id="czJT">Journal de caisse</h3><small id="czJN"></small></div><div id="czList"></div></div>
      <div style="display:grid;gap:16px"><div class="card"><div class="hd"><h3>Évolution du solde</h3><small id="czCT"></small></div><div class="cz-ch sv" id="czCh"></div></div><div class="card"><div class="hd"><h3>Où part l'argent</h3><small id="czOT"></small></div><div id="czOut"></div></div><div class="card"><div class="hd"><h3>Ce que rapporte chaque voiture</h3><small id="czIT"></small></div><div id="czIn"></div></div></div></div>`;
    $('czQ').addEventListener('input',e=>{CS.q=e.target.value;CS.n=40;render(true);});
    v.addEventListener('click',e=>{const p=e.target.closest('[data-czp]'),t=e.target.closest('[data-czt]'),m=e.target.closest('[data-czm]'),mo=e.target.closest('[data-czmore]');
      if(p)CS.p=p.dataset.czp;else if(t)CS.type=t.dataset.czt;else if(m)CS.mode=CS.mode===m.dataset.czm?'all':m.dataset.czm;else if(mo)CS.n+=40;else return;if(!mo)CS.n=40;keep();render(true);});}
  const all=[...S.cash].filter(x=>x.date&&x.montant).sort((a,b)=>a.date.localeCompare(b.date)||String(a.id).localeCompare(String(b.id)));
  const s=JSON.stringify([all,CS,today,v.clientWidth,document.documentElement.dataset.theme]);if(!force&&s===sig)return;sig=s;
  const [d0,d1,pl]=range(),bal=m=>all.filter(x=>!m||x.mode===m).reduce((a,x)=>a+sgn(x),0),tot=bal(),cur=today.slice(0,7);
  const mIn=m=>all.filter(x=>x.date.startsWith(cur)&&x.type==='entree'&&(!m||x.mode===m)).reduce((a,x)=>a+x.montant,0),mOut=m=>all.filter(x=>x.date.startsWith(cur)&&x.type==='sortie'&&(!m||x.mode===m)).reduce((a,x)=>a+x.montant,0),net=mIn()-mOut();
  /* solde sur 30 jours */
  const days=[];for(let i=29;i>=0;i--)days.push(addDays(today,-i));let run=all.filter(x=>x.date<days[0]).reduce((a,x)=>a+sgn(x),0);const series=days.map(d=>{run+=all.filter(x=>x.date===d).reduce((a,x)=>a+sgn(x),0);return run;});
  const mn=Math.min(...series,0),mx=Math.max(...series,1),W=600,H=74,pt=series.map((y,i)=>[i*W/29,H-6-(y-mn)/(mx-mn||1)*(H-18)]),pd=pt.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
  const ab=bal('airtel'),eb=bal('especes'),den=Math.max(1,Math.abs(ab)+Math.abs(eb));
  const wal=(k,l,b,col)=>`<button type="button" class="cz-w" data-czm="${k}" aria-pressed="${CS.mode===k}" title="Cliquer pour ne voir que ${l}"><span class="ic" style="background:${col}">${svg(k)}</span><small>${l}</small><b><span data-n="${b}" data-k="w${k}">0</span> FCFA</b><div class="sh"><i style="background:${col}" data-w="${Math.round(100*Math.abs(b)/den)}"></i></div><div class="io"><span style="color:var(--green)">+ ${short(mIn(k))}</span><span style="color:var(--red)">− ${short(mOut(k))}</span><span style="color:var(--mute);font-weight:500">ce mois</span></div></button>`;
  $('czTop').innerHTML=`<div class="cz-hero"><small>Solde total, toutes caisses</small><div class="big"><span data-n="${tot}" data-k="tot">0</span><em>FCFA</em></div><span class="dl ${net>=0?'up':'dn'}">${net>=0?'▲ +':'▼ − '}${fmt(Math.abs(net))} ce mois</span>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="czg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b4e" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b4e" stop-opacity="0"/></linearGradient></defs><path class="sa" d="${pd}L${W} ${H}L0 ${H}Z" fill="url(#czg)"/><path class="sl" pathLength="1" d="${pd}" vector-effect="non-scaling-stroke"/></svg></div>`
    +wal('airtel','Airtel Money',ab,'#e3061b')+wal('especes','Espèces',eb,'#1f9d55');
  $('czP').innerHTML=[['m0','Ce mois'],['m1','Mois dernier'],['m3','3 mois'],['y','Année'],['all','Tout']].map(([k,l])=>`<button data-czp="${k}" aria-pressed="${CS.p===k}">${l}</button>`).join('');
  $('czT').innerHTML=[['all','Tout'],['entree','Entrées'],['sortie','Sorties']].map(([k,l])=>`<button data-czt="${k}" aria-pressed="${CS.type===k}">${l}</button>`).join('');
  /* période */
  const per=all.filter(x=>x.date>=d0&&x.date<=d1&&(CS.mode==='all'||x.mode===CS.mode)),pin=per.filter(x=>x.type==='entree').reduce((a,x)=>a+x.montant,0),pout=per.filter(x=>x.type==='sortie').reduce((a,x)=>a+x.montant,0),res=pin-pout,ml=CS.mode==='all'?'':CS.mode==='airtel'?' · Airtel Money':' · espèces';
  $('czSum').innerHTML=`<div><small>Entrées, ${pl}</small><b style="color:var(--green)">+ <span data-n="${pin}" data-k="pin">0</span></b> <span>FCFA${ml}</span></div><div><small>Sorties, ${pl}</small><b style="color:var(--red)">− <span data-n="${pout}" data-k="pout">0</span></b> <span>FCFA${ml}</span></div><div><small>Résultat${pin?' · marge '+Math.round(100*res/pin)+' %':''}</small><b>${res<0?'− ':''}<span data-n="${Math.abs(res)}" data-k="res">0</span></b> <span>FCFA</span></div><div class="cz-rt"><i style="background:var(--green)" data-w="${pin+pout?100*pin/(pin+pout):0}"></i><i style="background:var(--red)" data-w="${pin+pout?100*pout/(pin+pout):0}"></i></div>`;
  /* journal */
  const after={};let r=0;all.forEach(x=>{r+=sgn(x);after[x.id]=r;});
  const q=CS.q.trim().toLowerCase(),qn=q.replace(/\D/g,'');
  const L=per.filter(x=>(CS.type==='all'||x.type===CS.type)&&(!q||((CAT[x.cat]||x.cat||'')+' '+(x.note||'')+' '+(x.carId?car(x.carId).nom+' '+car(x.carId).annee:'')).toLowerCase().includes(q)||(qn&&String(x.montant).includes(qn)))).reverse();
  $('czJN').textContent=L.length+' opération'+(L.length>1?'s':'');
  let h='',last='',i=0;L.slice(0,CS.n).forEach(x=>{if(x.date!==last){last=x.date;const dn=L.filter(y=>y.date===x.date).reduce((a,y)=>a+sgn(y),0),lab=x.date===today?"Aujourd'hui":x.date===addDays(today,-1)?'Hier':new Date(x.date+'T00:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});h+=`<div class="cz-day">${lab}<span style="color:${dn>=0?'var(--green)':'var(--red)'}">${dn>=0?'+':'−'} ${fmt(Math.abs(dn))}</span></div>`;}
    const inn=x.type==='entree';h+=`<div class="cz-r" data-cedit="${x.id}" style="animation-delay:${Math.min(i++,14)*35}ms"><span class="ic ${inn?'in':'out'}">${svg(x.cat)}</span><span class="tx"><b>${esc(CAT[x.cat]||x.cat||'Autre')}${x.carId?' · '+esc(car(x.carId).nom.replace('Kia ','')+' '+car(x.carId).annee):''}</b><small>${x.note?esc(x.note)+' · ':''}${x.mode==='airtel'?'Airtel Money':'Espèces'}</small></span><span class="am"><b style="color:${inn?'var(--green)':'var(--red)'}">${inn?'+':'−'} ${fmt(x.montant)}</b><small>solde ${fmt(after[x.id])}</small></span></div>`;});
  $('czList').innerHTML=L.length?h+(L.length>CS.n?`<button type="button" class="cz-more" data-czmore>Voir ${Math.min(40,L.length-CS.n)} opérations de plus</button>`:''):`<div class="empty"><b>${all.length?'Aucune opération ne correspond':'La caisse est vide'}</b>${all.length?'Change la période ou efface la recherche.':'Les paiements validés et les dépenses que tu saisis apparaîtront ici.'}</div>`;
  /* évolution du solde sur la période */
  {const el=$('czCh'),a0=d0==='0000'?(all[0]?all[0].date:today):d0,a1=d1>today?today:d1,n=Math.max(1,daysBetween(a0,a1))+1,f=x=>CS.mode==='all'||x.mode===CS.mode;let b0=all.filter(x=>f(x)&&x.date<a0).reduce((a,x)=>a+sgn(x),0);const pts=[];for(let k=0;k<n;k++){const d=addDays(a0,k),mv=all.filter(x=>f(x)&&x.date===d);b0+=mv.reduce((a,x)=>a+sgn(x),0);pts.push({d,b:b0,mv});}
    const w=el.clientWidth||340,Hh=170,Lm=6,T=10,B=20,lo=Math.min(...pts.map(p=>p.b),0),hi=Math.max(...pts.map(p=>p.b),1),X=k=>Lm+(n>1?k*(w-2*Lm)/(n-1):0),Y=v=>T+(Hh-T-B)*(1-(v-lo)/(hi-lo||1)),dd=pts.map((p,k)=>(k?'L':'M')+X(k).toFixed(1)+' '+Y(p.b).toFixed(1)).join('');
    el.innerHTML=`<svg viewBox="0 0 ${w} ${Hh}" height="${Hh}"><defs><linearGradient id="czg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${css('--red')}" stop-opacity=".25"/><stop offset="1" stop-color="${css('--red')}" stop-opacity="0"/></linearGradient></defs><line x1="${Lm}" x2="${w-Lm}" y1="${Y(0)}" y2="${Y(0)}" stroke="${css('--line')}"/><path class="a" d="${dd}L${X(n-1)} ${Y(lo)}L${X(0)} ${Y(lo)}Z" fill="url(#czg2)"/><path class="l" pathLength="1" d="${dd}"/><text x="${Lm}" y="${Hh-4}">${fdate(a0)}</text><text x="${w-Lm}" y="${Hh-4}" text-anchor="end">${fdate(a1)}</text><g class="h" style="display:none"><line y1="${T}" y2="${Hh-B}" stroke="${css('--ink')}" stroke-opacity=".35" stroke-dasharray="3 3"/><circle r="5" fill="${css('--red')}" stroke="${css('--panel')}" stroke-width="2"/></g><rect width="${w}" height="${Hh}" fill="transparent"/></svg>`;
    const g=el.querySelector('.h'),rc=el.querySelector('rect'),mv=ev=>{const bb=el.getBoundingClientRect();let k=Math.round((ev.clientX-bb.left-Lm)/((w-2*Lm)/(n-1||1)));k=Math.max(0,Math.min(n-1,k));const p=pts[k];g.style.display='';g.children[0].setAttribute('x1',X(k));g.children[0].setAttribute('x2',X(k));g.children[1].setAttribute('cx',X(k));g.children[1].setAttribute('cy',Y(p.b));
      tip(`<b>${new Date(p.d+'T00:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</b><span><span>Solde</span><b>${fmt(p.b)}</b></span>`+p.mv.slice(0,4).map(x=>`<span><span>${esc(CAT[x.cat]||x.cat)}</span><span>${x.type==='entree'?'+':'−'} ${fmt(x.montant)}</span></span>`).join(''),ev);};
    rc.addEventListener('pointermove',mv);rc.addEventListener('pointerdown',mv);rc.addEventListener('pointerleave',()=>{g.style.display='none';tipOff();});
    $('czCT').textContent=fmt(pts[pts.length-1].b)+(CS.mode==='all'?'':ml);}
  /* répartitions */
  const bars=(ent,col,empty)=>{const t=ent.reduce((a,e)=>a+e[1],0);return t?'<div class="hbx">'+ent.map(([l,v])=>`<div class="r"><span>${esc(l)}</span><div class="tr"><i style="background:${col}" data-w="${Math.max(2,100*v/ent[0][1])}"></i></div><b>${fmt(v)}<small>${Math.round(100*v/t)} %</small></b></div>`).join('')+'</div>':`<div class="empty" style="padding:18px 8px">${empty}</div>`;};
  const oc={};per.filter(x=>x.type==='sortie').forEach(x=>oc[CAT[x.cat]||x.cat||'Autre']=(oc[CAT[x.cat]||x.cat||'Autre']||0)+x.montant);
  const ic={};per.filter(x=>x.type==='entree').forEach(x=>{const k=x.carId?car(x.carId).nom.replace('Kia ','')+' '+car(x.carId).annee:'Sans voiture';ic[k]=(ic[k]||0)+x.montant;});
  $('czOut').innerHTML=bars(Object.entries(oc).sort((a,b)=>b[1]-a[1]),'var(--red)','Aucune sortie sur '+pl+'.');$('czOT').textContent=pout?fmt(pout):'';
  $('czIn').innerHTML=bars(Object.entries(ic).sort((a,b)=>b[1]-a[1]),'var(--green)','Aucune entrée sur '+pl+'.');$('czIT').textContent=pin?fmt(pin):'';
  v.querySelectorAll('[data-n]').forEach(e=>count(e,+e.dataset.n,e.dataset.k));
  requestAnimationFrame(()=>requestAnimationFrame(()=>v.querySelectorAll('i[data-w]').forEach(e=>e.style.width=e.dataset.w+'%')));
}
window.CAISSE={render:()=>render(false)};
if(typeof view!=='undefined'&&view==='cash')render(true);
})();
