/* Graphiques du tableau de bord (SVG, animés, survol détaillé) */
(function(){
const st=document.createElement('style');st.textContent=`
.sv{position:relative;touch-action:pan-y}
.sv svg{display:block;width:100%;overflow:visible}
.sv text{font:500 11.5px Inter,sans-serif;fill:var(--mute)}
.sv .gl{stroke:var(--line);stroke-width:1}
.sv .ax{stroke:var(--mute);stroke-opacity:.5;stroke-width:1}
.sv .ln{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}
.sv .ln.dep{stroke-width:2}
.sv .pj{fill:none;stroke-width:2;stroke-dasharray:3 6;stroke-linecap:round;opacity:0}
.sv .ar{opacity:0}
.sv .lab{font-weight:700;fill:var(--ink);opacity:0}
.sv .pulse{transform-box:fill-box;transform-origin:center;opacity:0}
.sv .bar{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0)}
.sv .bar.dn{transform-origin:50% 0}
.sv .dot{opacity:0}
.sv .col{fill:var(--ink);opacity:0;transition:opacity .15s;cursor:pointer}
.sv .col:hover,.sv .col.on{opacity:.06}
.sv .col.cur{opacity:.045}
.sv .xh{stroke:var(--ink);stroke-opacity:.35;stroke-width:1;stroke-dasharray:3 3;pointer-events:none}
.sv.in .ln{animation:svdraw 1.3s cubic-bezier(.3,.7,.2,1) forwards}
.sv.in .ln.dep{animation-delay:.2s}
.sv.in .ar{animation:svfade .9s .5s forwards}
.sv.in .pj{animation:svfade .6s 1.2s forwards}
.sv.in .lab{animation:svfade .5s 1.1s forwards}
.sv.in .dot{animation:svfade .4s .9s forwards}
.sv.in .pulse{animation:svfade .3s 1.2s forwards,svpulse 1.8s 1.3s infinite}
.sv.in .bar{animation:svgrow .7s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes svdraw{to{stroke-dashoffset:0}}
@keyframes svfade{to{opacity:1}}
@keyframes svgrow{to{transform:scaleY(1)}}
@keyframes svpulse{0%{transform:scale(1);opacity:.55}100%{transform:scale(3.2);opacity:0}}
.seg.sm{padding:3px}.seg.sm button{padding:6px 12px;font-size:12.5px}
.hbx{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:4px 0}
.sv{min-width:0}
.hbx .r{display:grid;grid-template-columns:104px minmax(0,1fr) auto;gap:10px;align-items:center;font-size:13px;cursor:default}
.hbx .r>span:first-child{font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hbx .tr{height:12px;border-radius:6px;background:var(--panel2);overflow:hidden}
.hbx .tr i{display:block;height:100%;border-radius:0 6px 6px 0;background:var(--blue);width:0;transition:width .9s cubic-bezier(.2,.8,.2,1)}
.hbx .r:hover .tr i{filter:brightness(1.12)}
.hbx .r b{font-variant-numeric:tabular-nums;white-space:nowrap}
.hbx .r b small{font-weight:500;color:var(--mute);margin-left:6px}
.pc{display:grid;grid-template-columns:minmax(0,1fr);gap:4px}
.pc .r{display:grid;grid-template-columns:58px minmax(0,1fr);gap:14px;align-items:center;padding:10px 8px;border-radius:14px;cursor:pointer;transition:background .2s}
.pc .r:hover{background:var(--panel2)}
.pc .r.off{opacity:.45}
.pc .ring{position:relative;width:58px;height:58px}
.pc .ring svg{transform:rotate(-90deg)}
.pc .ring circle{fill:none;stroke-width:6}
.pc .ring .bg{stroke:var(--line)}
.pc .ring .fg{stroke-linecap:round;transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)}
.pc .ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:13px;font-weight:800;color:var(--ink)}
.pc .nm{display:flex;justify-content:space-between;gap:10px;align-items:baseline;font-size:13.5px}
.pc .nm b{color:var(--ink)}.pc .nm span{font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.pc .tr{height:8px;border-radius:4px;background:var(--panel2);margin:6px 0 5px;overflow:hidden}
.pc .tr i{display:block;height:100%;border-radius:0 4px 4px 0;width:0;transition:width 1s cubic-bezier(.2,.8,.2,1)}
.pc small{color:var(--mute);font-size:12px}
@media(max-width:560px){.hbx .r{grid-template-columns:78px minmax(0,1fr) auto;gap:8px}.hbx .r b small{display:none}.pc .nm{flex-wrap:wrap}}
`;document.head.appendChild(st);

let MODE='cumul';try{MODE=localStorage.getItem('shine_chm')||'cumul';}catch(e){}
const tipEl=()=>$('tip');
function tipAt(html,ev){const t=tipEl();if(!t)return;t.innerHTML=html;t.classList.add('on');const w=t.offsetWidth,h=t.offsetHeight;let x=ev.clientX+14,y=ev.clientY-h-12;if(x+w>innerWidth-8)x=ev.clientX-w-14;if(x<8)x=8;if(y<8)y=ev.clientY+16;t.style.left=x+'px';t.style.top=y+'px';}
const tipOff=()=>{const t=tipEl();t&&t.classList.remove('on');};
const nice=m=>{if(m<=0)return 100000;const p=Math.pow(10,Math.floor(Math.log10(m))),r=m/p;return(r<=1?1:r<=2?2:r<=2.5?2.5:r<=5?5:10)*p;};
const mName=m=>MOIS_L[+m.slice(5,7)-1]+' '+m.slice(0,4);
const row=(c,l,v)=>`<span><span>${c?`<i style="background:${c}"></i>`:''}${l}</span><span>${v}</span></span>`;
const clickMonth=m=>{const now=new Date(),e=(now.getFullYear()-+m.slice(0,4))*12+now.getMonth()-(+m.slice(5,7)-1);setP({n:1,e});};
const sig={};
function fresh(id,data){const el=$(id);if(!el)return null;const s=JSON.stringify(data)+'|'+el.clientWidth+'|'+document.documentElement.dataset.theme;if(sig[id]===s)return null;sig[id]=s;return el;}
function arm(el){el.classList.remove('in');void el.offsetWidth;if(el._vis!==false)el.classList.add('in');}
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target._vis=e.isIntersecting;e.target.classList.toggle('in',e.isIntersecting);}),{threshold:.2});

/* ---- recettes et dépenses, cumul jour par jour ---- */
function cumul(D){
  const d0=D.pM[0]+'-01',lastM=D.pM[D.pM.length-1],d1=lastM+'-'+String(new Date(+lastM.slice(0,4),+lastM.slice(5,7),0).getDate()).padStart(2,'0');
  const n=daysBetween(d0,d1)+1,ti=Math.max(0,Math.min(n-1,daysBetween(d0,today)));
  const rin=new Array(n).fill(0),rout=new Array(n).fill(0);
  D.BP.forEach(b=>{const i=daysBetween(d0,b.start);if(i>=0&&i<n)rin[i]+=b.total||0;});
  D.cashOut.forEach(x=>{const i=daysBetween(d0,x.date);if(i>=0&&i<n)rout[i]+=x.montant||0;});
  const cin=[],cout=[];let a=0,b=0;for(let i=0;i<n;i++){a+=rin[i];b+=rout[i];cin.push(a);cout.push(b);}
  const el=fresh('cRev',['c',d0,n,ti,rin,rout]);if(!el)return;
  const w=el.clientWidth||600,H=w<520?230:280,L=46,R=w<520?16:92,T=16,B=28,iw=w-L-R,ih=H-T-B;
  const mx=nice(Math.max(cin[n-1],cout[n-1],1)),X=i=>L+(n>1?i*iw/(n-1):iw/2),Y=v=>T+ih-ih*v/mx;
  const path=(arr,to)=>arr.slice(0,to+1).map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
  let g='';for(let i=0;i<=4;i++){const y=T+ih-ih*i/4;g+=`<line class="${i?'gl':'ax'}" x1="${L}" x2="${w-R}" y1="${y}" y2="${y}"/><text x="${L-8}" y="${y+4}" text-anchor="end">${short(mx*i/4)}</text>`;}
  let xt='';if(n<=31){for(let i=0;i<n;i++){const day=i+1;if(day===1||day%5===0)xt+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle">${day}${day===1?' '+MOIS[+d0.slice(5,7)-1]:''}</text>`;}}
  else{D.pM.forEach(m=>{const i=daysBetween(d0,m+'-01');xt+=`<line class="gl" x1="${X(i)}" x2="${X(i)}" y1="${T}" y2="${T+ih}" stroke-dasharray="2 4"/><text x="${X(i)+4}" y="${H-8}">${MOIS[+m.slice(5,7)-1]}</text>`;});}
  const red=css('--red'),mu=css('--mute'),future=ti<n-1&&today>=d0&&today<=d1;
  const yIn=Y(cin[ti]),yOut=Y(cout[ti]);let l1=yIn,l2=yOut;if(Math.abs(l1-l2)<16){if(l1<=l2){l1-=8;l2+=8;}else{l1+=8;l2-=8;}}
  const labs=w<520?'':`<text class="lab" x="${X(ti)+12}" y="${l1+4}">${short(cin[ti])}</text><text class="lab" x="${X(ti)+12}" y="${l2+4}" style="fill:var(--mute)">${short(cout[ti])}</text>`;
  el.innerHTML=`<svg viewBox="0 0 ${w} ${H}" height="${H}" role="img" aria-label="Recettes et dépenses cumulées, ${esc(D.pl)}">
    <defs><linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${red}" stop-opacity=".28"/><stop offset="1" stop-color="${red}" stop-opacity="0"/></linearGradient></defs>
    ${g}${xt}
    <path class="ar" d="${path(cin,ti)}L${X(ti)} ${T+ih}L${X(0)} ${T+ih}Z" fill="url(#gRev)"/>
    ${future?`<path class="pj" d="${cin.slice(ti).map((v,i)=>(i?'L':'M')+X(ti+i).toFixed(1)+' '+Y(v).toFixed(1)).join('')}" stroke="${red}"/><line class="gl" x1="${X(ti)}" x2="${X(ti)}" y1="${T}" y2="${T+ih}" stroke-dasharray="2 4"/><text x="${X(ti)}" y="${T-4}" text-anchor="middle" style="font-weight:700;fill:var(--ink)">Aujourd'hui</text>`:''}
    <path class="ln dep" pathLength="1" d="${path(cout,ti)}" stroke="${mu}"/>
    <path class="ln" pathLength="1" d="${path(cin,ti)}" stroke="${red}"/>
    <circle class="pulse" cx="${X(ti)}" cy="${yIn}" r="5" fill="${red}"/>
    <circle class="dot" cx="${X(ti)}" cy="${yOut}" r="4" fill="${mu}" stroke="${css('--panel')}" stroke-width="2"/>
    <circle class="dot" cx="${X(ti)}" cy="${yIn}" r="5" fill="${red}" stroke="${css('--panel')}" stroke-width="2"/>
    ${labs}
    <g class="hv" style="display:none"><line class="xh" y1="${T}" y2="${T+ih}"/><circle r="5" fill="${mu}" stroke="${css('--panel')}" stroke-width="2"/><circle r="5.5" fill="${red}" stroke="${css('--panel')}" stroke-width="2"/></g>
    <rect x="${L}" y="${T}" width="${iw}" height="${ih+B}" fill="transparent" class="hit"/></svg>`;
  const hv=el.querySelector('.hv'),ln=hv.children[0],c1=hv.children[1],c2=hv.children[2],hit=el.querySelector('.hit');
  const mv=ev=>{const r=el.getBoundingClientRect(),px=(ev.clientX-r.left)*(w/r.width);let i=Math.round((px-L)/(iw/(n-1||1)));i=Math.max(0,Math.min(n-1,i));const x=X(i);
    hv.style.display='';ln.setAttribute('x1',x);ln.setAttribute('x2',x);c1.setAttribute('cx',x);c1.setAttribute('cy',Y(cout[Math.min(i,ti)]));c1.style.display=i>ti?'none':'';c2.setAttribute('cx',x);c2.setAttribute('cy',Y(cin[i]));
    const d=addDays(d0,i),fut=i>ti;
    tipAt(`<b>${new Date(d+'T00:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</b>`+row(red,fut?'Recettes prévues':'Recettes cumulées',fmt(cin[i]))+(fut?'':row(mu,'Dépenses cumulées',fmt(cout[i]))+`<span><span>Bénéfice</span><b>${fmt(cin[i]-cout[i])}</b></span>`)+(rin[i]||rout[i]?`<em>Ce jour : ${rin[i]?'+ '+fmt(rin[i]):''}${rin[i]&&rout[i]?' · ':''}${rout[i]?'− '+fmt(rout[i]):''}</em>`:''),ev);};
  hit.addEventListener('pointermove',mv);hit.addEventListener('pointerdown',mv);hit.addEventListener('pointerleave',()=>{hv.style.display='none';tipOff();});
  $('lRev').innerHTML=`<span><i style="background:${red}"></i>Recettes cumulées</span><span><i style="background:${mu}"></i>Dépenses cumulées</span>${future?`<span><i style="background:repeating-linear-gradient(90deg,${red} 0 3px,transparent 3px 6px)"></i>Réservations à venir</span>`:''}`;
  $('hRev').textContent='Recettes et dépenses, '+D.pl;arm(el);
}
/* ---- chiffre d'affaires par mois et par voiture ---- */
function months(D){
  const data=D.months.map(m=>D.CF.map(c=>D.rev[m][c.id]||0));
  const el=fresh('cRev',['m',D.months,data,D.pM]);if(!el)return;
  const w=el.clientWidth||600,H=w<520?230:280,L=46,R=10,T=22,B=28,iw=w-L-R,ih=H-T-B;
  const tot=data.map(a=>a.reduce((x,y)=>x+y,0)),mx=nice(Math.max(...tot,1)),gw=iw/D.months.length,bw=Math.min(48,gw*.5);
  let g='';for(let i=0;i<=4;i++){const y=T+ih-ih*i/4;g+=`<line class="${i?'gl':'ax'}" x1="${L}" x2="${w-R}" y1="${y}" y2="${y}"/><text x="${L-8}" y="${y+4}" text-anchor="end">${short(mx*i/4)}</text>`;}
  let b='';D.months.forEach((m,i)=>{const x0=L+gw*i+(gw-bw)/2;let y=T+ih;const cur=D.pM.includes(m);
    b+=`<rect class="col${cur?' cur':''}" data-i="${i}" x="${L+gw*i+3}" y="${T-10}" width="${gw-6}" height="${ih+B+6}" rx="8"/>`;
    b+=`<g class="bar" style="animation-delay:${i*60}ms">`;D.CF.forEach((c,j)=>{const h=ih*data[i][j]/mx;if(h<.5)return;const last=data[i].slice(j+1).every(v=>!v);b+=`<path d="${rr(x0,y-h+(last?0:2),bw,h-(last?0:2),last?4:0)}" fill="${c.color}" pointer-events="none"/>`;y-=h;});b+='</g>';
    b+=`<text x="${L+gw*i+gw/2}" y="${H-8}" text-anchor="middle" ${cur?'style="font-weight:700;fill:var(--ink)"':''}>${MOIS[+m.slice(5,7)-1]}</text>`;
    if(tot[i])b+=`<text class="lab" x="${L+gw*i+gw/2}" y="${T+ih-ih*tot[i]/mx-7}" text-anchor="middle">${short(tot[i])}</text>`;});
  el.innerHTML=`<svg viewBox="0 0 ${w} ${H}" height="${H}" role="img" aria-label="Chiffre d'affaires par mois">${g}${b}</svg>`;
  el.querySelectorAll('.col').forEach(r=>{const i=+r.dataset.i,m=D.months[i];const mv=ev=>tipAt(`<b>${mName(m)}</b>`+D.CF.map((c,j)=>row(c.color,esc(c.nom.replace('Kia ',''))+' '+c.annee,fmt(data[i][j]))).join('')+`<span><span>Total</span><b>${fmt(tot[i])}</b></span><em>Cliquer pour voir ce mois</em>`,ev);
    r.addEventListener('pointermove',mv);r.addEventListener('pointerleave',tipOff);r.addEventListener('click',()=>{tipOff();clickMonth(m);});});
  $('lRev').innerHTML=D.CF.map(c=>`<span><i style="background:${c.color}"></i>${esc(c.nom+' '+c.annee)}</span>`).join('');
  $('hRev').textContent="Chiffre d'affaires par mois";arm(el);
}
const rr=(x,y,w,h,r)=>{r=Math.min(r,h,w/2);return`M${x} ${y+h}V${y+r}Q${x} ${y} ${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h}Z`;};
const rd=(x,y,w,h,r)=>{r=Math.min(r,h,w/2);return`M${x} ${y}V${y+h-r}Q${x} ${y+h} ${x+r} ${y+h}H${x+w-r}Q${x+w} ${y+h} ${x+w} ${y+h-r}V${y}Z`;};
/* ---- trésorerie : entrées au-dessus, sorties en dessous, solde ---- */
function cash(D){
  const el=fresh('cCash',[D.flow,D.pM]);if(!el)return;
  const w=el.clientWidth||600,H=250,L=46,R=10,T=14,B=26,iw=w-L-R,ih=H-T-B;
  const mi=nice(Math.max(...D.flow.map(f=>f.in),1)),mo=nice(Math.max(...D.flow.map(f=>f.out),1)),m=Math.max(mi,mo);
  const up=ih*.62,dn=ih-up,y0=T+up,sU=up/mi,sD=Math.min(sU,dn/ (Math.max(...D.flow.map(f=>f.out),1)));
  const gw=iw/D.flow.length,bw=Math.min(34,gw*.42),gr=css('--green'),rd_=css('--red'),ink=css('--ink');
  let g=`<line class="gl" x1="${L}" x2="${w-R}" y1="${T}" y2="${T}"/><text x="${L-8}" y="${T+4}" text-anchor="end">${short(mi)}</text><line class="gl" x1="${L}" x2="${w-R}" y1="${T+up/2}" y2="${T+up/2}"/><text x="${L-8}" y="${T+up/2+4}" text-anchor="end">${short(mi/2)}</text><text x="${L-8}" y="${y0+4}" text-anchor="end">0</text>`;
  let b='',pts=[];D.flow.forEach((f,i)=>{const cx=L+gw*i+gw/2,x0=cx-bw/2,hi=f.in*sU,ho=f.out*sD,cur=D.pM.includes(f.m);
    b+=`<rect class="col${cur?' cur':''}" data-i="${i}" x="${L+gw*i+3}" y="${T-8}" width="${gw-6}" height="${ih+B+4}" rx="8"/>`;
    if(hi>=.5)b+=`<path class="bar" style="animation-delay:${i*60}ms" d="${rr(x0,y0-hi-1,bw,hi,4)}" fill="${gr}" pointer-events="none"/>`;
    if(ho>=.5)b+=`<path class="bar dn" style="animation-delay:${i*60+120}ms" d="${rd(x0,y0+1,bw,ho,4)}" fill="${rd_}" pointer-events="none"/>`;
    const net=f.in-f.out,ny=net>=0?y0-net*sU:y0-net*sD;pts.push([cx,ny,net]);
    b+=`<text x="${cx}" y="${H-6}" text-anchor="middle" ${cur?'style="font-weight:700;fill:var(--ink)"':''}>${MOIS[+f.m.slice(5,7)-1]}</text>`;});
  const any=D.flow.some(f=>f.in||f.out);
  const net=any?`<path class="ln" pathLength="1" style="stroke-width:1.5" d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" stroke="${ink}" pointer-events="none"/>`+pts.map(p=>`<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="4" fill="${ink}" stroke="${css('--panel')}" stroke-width="2" pointer-events="none"/>`).join(''):`<text x="${L+iw/2}" y="${T+up/2}" text-anchor="middle">Aucun mouvement de caisse pour le moment</text>`;
  el.innerHTML=`<svg viewBox="0 0 ${w} ${H}" height="${H}" role="img" aria-label="Entrées et sorties de caisse par mois">${g}${b}<line class="ax" x1="${L}" x2="${w-R}" y1="${y0}" y2="${y0}"/>${net}</svg>`;
  el.querySelectorAll('.col').forEach(r=>{const f=D.flow[+r.dataset.i];const mv=ev=>tipAt(`<b>${mName(f.m)}</b>`+row(gr,'Entrées',fmt(f.in))+row(rd_,'Sorties',fmt(f.out))+`<span><span>Solde du mois</span><b>${fmt(f.in-f.out)}</b></span><em>Cliquer pour voir ce mois</em>`,ev);
    r.addEventListener('pointermove',mv);r.addEventListener('pointerleave',tipOff);r.addEventListener('click',()=>{tipOff();clickMonth(f.m);});});
  arm(el);
}
/* ---- dépenses par poste ---- */
function exp(D){
  const ent=Object.entries(D.exp).sort((a,b)=>b[1]-a[1]),tot=ent.reduce((a,e)=>a+e[1],0);
  const el=fresh('cExp',[ent,D.pl]);if(!el)return;
  $('expTot').textContent=tot?fmt(tot):'';
  if(!tot){el.innerHTML=`<div class="empty" style="padding:26px 10px"><b>Aucune dépense sur ${esc(D.pl)}</b>Ajoute le carburant, l'entretien ou l'assurance pour voir où part l'argent.</div>`;return;}
  el.innerHTML='<div class="hbx">'+ent.map(([k,v])=>`<div class="r" data-w="${100*v/ent[0][1]}" data-t="${esc(CAT[k]||k)} : ${fmt(v)}, ${Math.round(100*v/tot)} % des dépenses"><span>${esc(CAT[k]||k)}</span><div class="tr"><i></i></div><b>${fmt(v)}<small>${Math.round(100*v/tot)} %</small></b></div>`).join('')+'</div>';
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll('.r').forEach((r,i)=>{const b=r.querySelector('i');b.style.transitionDelay=i*80+'ms';b.style.width=Math.max(2,+r.dataset.w)+'%';})));
}
/* ---- performance par voiture ---- */
function perf(D){
  const rows=D.C.map(c=>{const bs=D.B.filter(b=>b.carId===c.id);let days=0;bs.forEach(b=>{for(let i=0;i<(b.days||0);i++)if(D.inP(addDays(b.start,i)))days++;});const inp=bs.filter(b=>D.inP(b.start));return{c,days,ca:inp.reduce((a,b)=>a+(b.total||0),0),n:inp.length,occ:Math.min(100,Math.round(100*days/D.dimP))};});
  const el=fresh('cCars',[rows.map(r=>[r.c.id,r.days,r.ca,r.n]),D.CF.map(c=>c.id),D.pl]);if(!el)return;
  const mx=Math.max(...rows.map(r=>r.ca),1),one=D.CF.length===1,C=2*Math.PI*24;
  el.innerHTML='<div class="pc">'+rows.map(r=>`<div class="r${one&&D.CF[0].id!==r.c.id?' off':''}" data-pc="${one&&D.CF[0].id===r.c.id?'all':r.c.id}" title="Taux d'occupation : ${r.days} jour${r.days>1?'s':''} loué${r.days>1?'s':''} sur ${D.dimP}">
    <div class="ring"><svg viewBox="0 0 58 58" width="58" height="58"><circle class="bg" cx="29" cy="29" r="24"/><circle class="fg" cx="29" cy="29" r="24" style="stroke:${r.c.color}" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-o="${C*(1-r.occ/100)}"/></svg><b>${r.occ}%</b></div>
    <div><div class="nm"><b>${esc(r.c.nom)} ${r.c.annee}</b><span>${fmt(r.ca)}</span></div><div class="tr"><i style="background:${r.c.color}" data-w="${100*r.ca/mx}"></i></div><small>${r.n} location${r.n>1?'s':''} · ${r.days} jour${r.days>1?'s':''} loué${r.days>1?'s':''}${r.days?' · '+fmt(r.ca/Math.max(1,r.days))+' par jour loué':''}</small></div></div>`).join('')+'</div>';
  $('hCars').textContent='Performance par voiture, '+D.pl;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{el.querySelectorAll('.fg').forEach(c=>c.style.strokeDashoffset=c.dataset.o);el.querySelectorAll('.tr i').forEach(b=>b.style.width=b.dataset.w+'%');}));
}
function draw(D){
  const m=$('chMode');if(m&&m.dataset.m!==MODE){m.dataset.m=MODE;m.innerHTML=[['cumul','Jour par jour'],['mois','Par mois']].map(([k,l])=>`<button data-chm="${k}" aria-pressed="${MODE===k}">${l}</button>`).join('');}
  (MODE==='mois'?months:cumul)(D);cash(D);exp(D);perf(D);
  ['cRev','cCash'].forEach(id=>{const e=$(id);if(e&&!e._io){e._io=1;io.observe(e);}});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-chm]');if(!b)return;MODE=b.dataset.chm;try{localStorage.setItem('shine_chm',MODE);}catch(x){}delete sig.cRev;if(lastD)draw(lastD);});
document.addEventListener('scroll',tipOff,true);
window.CH={draw};
if(typeof lastD!=='undefined'&&lastD)draw(lastD);
})();
