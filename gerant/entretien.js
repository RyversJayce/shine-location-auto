/* Vue Entretien : santé de la flotte, cartes par voiture, échéances */
(function(){
const st=document.createElement('style');st.textContent=`
.mx-hero{position:relative;overflow:hidden;border-radius:22px;padding:24px;color:#fff;background:radial-gradient(120% 160% at 100% 0%,#3a0a10 0%,#16171c 55%,#0e0f13 100%);box-shadow:var(--shadow);display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:24px;align-items:center}
.mx-big{position:relative;width:132px;height:132px;flex:none}
.mx-big svg{width:100%;height:100%;transform:rotate(-90deg)}
.mx-big circle{fill:none;stroke-width:10;stroke-linecap:round}
.mx-big .bg{stroke:rgba(255,255,255,.12)}
.mx-big .fg{transition:stroke-dashoffset 1.3s cubic-bezier(.2,.8,.2,1)}
.mx-big b{position:absolute;inset:0;display:flex;align-items:baseline;justify-content:center;padding-top:44px;font:italic 800 40px/1 "Saira Condensed",sans-serif}
.mx-big b small{font-size:16px;margin-left:2px;color:#c9ccd6}
.mx-hero h2{margin:0 0 6px;font-size:30px;line-height:1.05}
.mx-hero p{margin:0;color:#c9ccd6;font-size:14.5px;line-height:1.5;max-width:520px}
.mx-hero p b{color:#fff}
.mx-pills{display:grid;grid-template-columns:repeat(2,minmax(110px,1fr));gap:10px}
.mx-pills div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:10px 14px;font-size:12px;color:#c9ccd6}
.mx-pills b{display:block;font-size:22px;color:#fff;font-variant-numeric:tabular-nums}
.mx-pills i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}
.mx-next{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none;margin-top:16px}
.mx-next::-webkit-scrollbar{display:none}
.mx-nx{flex:none;min-width:210px;background:var(--panel);border:1px solid var(--line);border-left:4px solid var(--green);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow);cursor:pointer;text-align:left;color:var(--ink);font:inherit;opacity:0;animation:mxin .5s cubic-bezier(.2,.8,.2,1) forwards}
.mx-nx.b{border-left-color:var(--red)}.mx-nx.w{border-left-color:var(--amber)}
.mx-nx small{display:block;color:var(--mute);font-size:12px}.mx-nx b{display:block;font-size:14px;margin:1px 0}
.mx-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:8px}
.mx-cards.one{grid-template-columns:minmax(0,1fr)}
.mx-car{background:var(--panel);border:1px solid var(--line);border-radius:22px;overflow:hidden;box-shadow:var(--shadow);opacity:0;animation:mxin .55s cubic-bezier(.2,.8,.2,1) forwards}
.mx-ph{position:relative;height:150px;background:#111 center/cover;display:flex;align-items:flex-end;padding:16px;color:#fff}
.mx-ph::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,12,.05) 20%,rgba(10,10,12,.9) 100%)}
.mx-ph>*{position:relative}
.mx-ph h3{margin:0;font:italic 800 28px/1 "Saira Condensed",sans-serif;text-transform:uppercase}
.mx-ph small{display:block;color:#d5d7de;font-size:12.5px;margin-top:3px}
.mx-ph .tg{position:absolute;top:14px;left:14px;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;background:#fff;color:#141414}
.mx-ph .tg.b{background:var(--red);color:#fff}.mx-ph .tg.w{background:var(--amber);color:#141414}.mx-ph .tg.o{background:#1f9d55;color:#fff}
.mx-ph .kmb{position:absolute;top:12px;right:12px;font-size:12px;font-weight:700;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.16);backdrop-filter:blur(6px);color:#fff;border:1px solid rgba(255,255,255,.3)}
.mx-sc{position:absolute;right:16px;bottom:-30px;width:76px;height:76px;border-radius:50%;background:var(--panel);box-shadow:0 6px 18px rgba(0,0,0,.25);z-index:2}
.mx-sc svg{width:100%;height:100%;transform:rotate(-90deg)}
.mx-sc circle{fill:none;stroke-width:8;stroke-linecap:round}.mx-sc .bg{stroke:var(--line)}.mx-sc .fg{transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)}
.mx-sc b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;color:var(--ink)}
.mx-sc b small{font-size:10px;color:var(--mute)}
.mx-in{padding:40px 16px 16px}
.mx-it{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}
.mx-it:first-child{border-top:0}
.mx-it .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:rgba(31,157,85,.13);color:var(--green)}
.mx-it.w .ic{background:rgba(224,148,11,.15);color:var(--amber)}.mx-it.b .ic{background:var(--red-soft);color:var(--red)}
.mx-it .ic svg,.mx-ch svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mx-it b{display:block;font-size:14px}.mx-it small{display:block;color:var(--mute);font-size:12px}
.mx-it .g{height:6px;border-radius:3px;background:var(--panel2);overflow:hidden;margin-top:6px}
.mx-it .g i{display:block;height:100%;width:0;border-radius:3px;background:var(--green);transition:width 1s cubic-bezier(.2,.8,.2,1)}
.mx-it.w .g i{background:var(--amber)}.mx-it.b .g i{background:var(--red)}
.mx-it button{min-height:36px;padding:0 13px;border-radius:10px;border:1px solid var(--line);font-size:12.5px;font-weight:700;background:var(--panel)}
.mx-it.b button,.mx-it.w button{background:var(--red);color:#fff;border-color:var(--red)}
.mx-un{margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)}
.mx-un>small{display:block;color:var(--mute);font-size:12px;font-weight:700;margin-bottom:8px}
.mx-chs{display:flex;flex-wrap:wrap;gap:6px}
.mx-ch{display:inline-flex;align-items:center;gap:6px;padding:6px 10px 6px 8px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);font-size:12.5px;font-weight:600;color:var(--ink);transition:border-color .2s,transform .2s}
.mx-ch:hover{border-color:var(--red);transform:translateY(-2px)}
.mx-ch svg{width:15px;height:15px;color:var(--mute)}
.mx-none{font-size:13px;color:var(--mute);padding:4px 0 2px}
@keyframes mxin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media(max-width:1100px){.mx-cards{grid-template-columns:minmax(0,1fr)}.mx-hero{grid-template-columns:auto minmax(0,1fr)}.mx-pills{grid-column:1/-1;grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:560px){.mx-hero{grid-template-columns:minmax(0,1fr);padding:18px;gap:14px}.mx-big{width:104px;height:104px}.mx-big b{padding-top:32px}.mx-pills{grid-template-columns:1fr 1fr}.mx-hero h2{font-size:24px}}
`;document.head.appendChild(st);
const IC={'Vidange':'<path d="M12 3s6 6.400 6 11a6 6 0 01-12 0c0-4.600 6-11 6-11z"/>','Filtre à air':'<path d="M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7"/>','Freins':'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3"/>','Pneus':'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 3.500v4.500M12 16v4.500M3.500 12H8M16 12h4.500"/>','Parallélisme':'<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>','Bougies':'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>','Batterie':'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5M17 7V5M7 13h3M15 11.500v3M13.500 13h3"/>','Liquide de frein':'<path d="M12 3s6 6.400 6 11a6 6 0 01-12 0c0-4.600 6-11 6-11z"/><path d="M9.500 14a2.500 2.500 0 002.500 2.500"/>','Climatisation':'<path d="M12 2v20M4 6l16 12M20 6L4 18"/>','Essuie-glaces':'<path d="M3 17a12 12 0 0118 0M12 20L7 7"/>','Courroie':'<circle cx="7" cy="12" r="4"/><circle cx="18" cy="12" r="2.500"/><path d="M7 8l11 1.500M7 16l11-1.500"/>'};
const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]||'<path d="M14.500 6.500a4 4 0 00-5.200 5.200L3 18l3 3 6.300-6.300a4 4 0 005.200-5.200l-2.600 2.600-2.400-.6-.6-2.400z"/>'}</svg>`;
let sig='';
function render(D){const v=$('v-maint');if(!v||view!=='maint')return;
  let top=$('mxTop');if(!top){$('mtKpis').style.display='none';$('mtCards').style.display='none';$('mtKpis').insertAdjacentHTML('beforebegin','<div id="mxTop"></div><div class="mx-next" id="mxNext"></div>');$('mtCards').insertAdjacentHTML('beforebegin','<div class="mx-cards" id="mxCards"></div>');top=$('mxTop');}
  const cars=D.C,data=cars.map(c=>({c,pl:mplan(c)}));
  const s=JSON.stringify([data.map(d=>[d.c.id,d.c.km,d.pl.map(x=>[x.k,x.st,x.txt,Math.round(x.pct*100)])]),mtCar,S.maint.length,document.documentElement.dataset.theme]);if(s===sig)return;sig=s;
  const all=data.flatMap(d=>d.pl.map(x=>({...x,c:d.c}))),tr=all.filter(x=>x.st!=='u'),late=tr.filter(x=>x.st==='b'),soon=tr.filter(x=>x.st==='w'),ok=tr.filter(x=>x.st==='o');
  const score=tr.length?Math.round(100*ok.length/tr.length):null,col=score==null?'#9a9fad':score>=80?'#3fc478':score>=50?'#f2b23a':'#ff3b4e',C=2*Math.PI*56;
  const y=today.slice(0,4),cy=S.maint.filter(x=>x.date.startsWith(y)).reduce((a,x)=>a+(x.cout||0),0);
  const msg=score==null?'Aucun entretien n\'est encore enregistré. Note la dernière vidange de chaque voiture et le suivi démarre tout seul.':late.length?`<b>${late.length} point${late.length>1?'s':''} en retard</b> : ${late.slice(0,3).map(x=>esc(x.l.toLowerCase()+' de la '+x.c.nom.replace('Kia ','')+' '+x.c.annee)).join(', ')}. À faire avant la prochaine location.`:soon.length?`Rien en retard. <b>${soon.length} point${soon.length>1?'s':''} à prévoir bientôt</b> : ${soon.slice(0,3).map(x=>esc(x.l.toLowerCase()+' de la '+x.c.nom.replace('Kia ','')+' '+x.c.annee)).join(', ')}.`:'<b>Tout ce qui est suivi est à jour.</b> Les voitures peuvent sortir tranquilles.';
  const un=all.length-tr.length;
  top.innerHTML=`<div class="mx-hero"><div class="mx-big"><svg viewBox="0 0 132 132"><circle class="bg" cx="66" cy="66" r="56"/><circle class="fg" cx="66" cy="66" r="56" style="stroke:${col}" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-o="${score==null?C:C*(1-score/100)}"/></svg><b>${score==null?'?':score+'<small>%</small>'}</b></div>
    <div><h2 class="d">Santé de la <span style="color:#ff3b4e">flotte</span></h2><p>${msg}${un&&score!=null?` ${un} point${un>1?'s ne sont':' n\'est'} pas encore suivi${un>1?'s':''}.`:''}</p></div>
    <div class="mx-pills"><div><b>${late.length}</b><i style="background:#ff3b4e"></i>en retard</div><div><b>${soon.length}</b><i style="background:#f2b23a"></i>bientôt</div><div><b>${ok.length}</b><i style="background:#3fc478"></i>à jour</div><div><b>${short(cy)}</b>FCFA cette année</div></div></div>`;
  const nx=[...tr].sort((a,b)=>b.pct-a.pct).slice(0,8);
  $('mxNext').innerHTML=nx.map((x,i)=>`<button type="button" class="mx-nx ${x.st}" data-mdo="${x.c.id}|${x.k}" style="animation-delay:${i*60}ms" title="Enregistrer cette intervention"><small>${esc(x.c.nom.replace('Kia ',''))} ${x.c.annee}</small><b>${esc(x.l)}</b><small>${esc(x.txt)}</small></button>`).join('');
  $('mxNext').style.display=nx.length?'':'none';
  const CSel=data.filter(d=>mtCar==='all'||d.c.id===mtCar),ord={b:0,w:1,o:2};
  $('mxCards').className='mx-cards'+(CSel.length===1?' one':'');
  $('mxCards').innerHTML=CSel.map(({c,pl},ci)=>{const t=pl.filter(x=>x.st!=='u').sort((a,b)=>ord[a.st]-ord[b.st]||b.pct-a.pct),u=pl.filter(x=>x.st==='u'),okn=t.filter(x=>x.st==='o').length,sc=t.length?Math.round(100*okn/t.length):null,nb=t.filter(x=>x.st==='b').length,nw=t.filter(x=>x.st==='w').length;
    const cl=sc==null?'var(--mute)':sc>=80?'var(--green)':sc>=50?'var(--amber)':'var(--red)',K=2*Math.PI*32;
    return`<div class="mx-car" style="animation-delay:${ci*90}ms"><div class="mx-ph" style="background-image:url(${c.photo})"><span class="tg ${nb?'b':nw?'w':sc==null?'':'o'}">${nb?nb+' en retard':nw?nw+' à prévoir':sc==null?'Suivi à démarrer':'Tout est à jour'}</span><button type="button" class="kmb" data-car="${c.id}">${c.km?c.km.toLocaleString('fr-FR')+' km':'Saisir le km'} ✎</button>
      <div><h3>${esc(c.nom)} <span style="color:#ff5a6a">${c.annee}</span></h3><small>${t.length?okn+' point'+(okn>1?'s':'')+' à jour sur '+t.length+' suivi'+(t.length>1?'s':''):'aucun entretien enregistré'}</small></div>
      <div class="mx-sc"><svg viewBox="0 0 76 76"><circle class="bg" cx="38" cy="38" r="32"/><circle class="fg" cx="38" cy="38" r="32" style="stroke:${cl}" stroke-dasharray="${K}" stroke-dashoffset="${K}" data-o="${sc==null?K:K*(1-sc/100)}"/></svg><b>${sc==null?'?':sc+'<small>%</small>'}</b></div></div>
      <div class="mx-in">${t.length?t.map(x=>`<div class="mx-it ${x.st}"><span class="ic">${svg(x.k)}</span><span><b>${esc(x.l)}</b><small>${esc(x.txt)} · dernier : ${x.lastDate?fdate(x.lastDate):'date inconnue'}${x.lastKm?' à '+x.lastKm.toLocaleString('fr-FR')+' km':''}</small><div class="g"><i data-w="${Math.max(3,Math.min(100,Math.round(x.pct*100)))}"></i></div></span><button type="button" data-mdo="${c.id}|${x.k}">Fait</button></div>`).join(''):'<div class="mx-none">Enregistre une première intervention pour voir les jauges de cette voiture.</div>'}
      ${u.length?`<div class="mx-un"><small>Pas encore suivis, touche pour noter la dernière fois</small><div class="mx-chs">${u.map(x=>`<button type="button" class="mx-ch" data-mdo="${c.id}|${x.k}">${svg(x.k)}${esc(x.k)}</button>`).join('')}</div></div>`:''}</div></div>`;}).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{v.querySelectorAll('.fg[data-o]').forEach(e=>e.style.strokeDashoffset=e.dataset.o);v.querySelectorAll('.g i[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');}));
}
window.ENT={render};
if(typeof lastD!=='undefined'&&lastD)render(lastD);
})();
