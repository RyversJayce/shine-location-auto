/* Boîte de réception : ouvrir une demande comme un message */
(function(){
const st=document.createElement('style');st.textContent=`
.req[data-ropen]{cursor:pointer;transition:transform .15s,box-shadow .15s,border-color .15s}
.req[data-ropen]:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,.10)}
.req[data-ropen]:focus-visible{outline:3px solid rgba(227,6,27,.35);outline-offset:2px}
.req.unread h4::before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--red);margin-right:8px;vertical-align:middle}
.req:not(.unread).new h4{font-weight:600}
.req .ropen{display:inline-block;margin-top:6px;font-size:12.5px;font-weight:700;color:var(--red)}
.rq-map{height:170px;border-radius:12px;overflow:hidden;border:1px solid var(--line);margin:10px 0 0}
.rq-warn{margin:10px 0 0;padding:9px 12px;border-radius:10px;font-size:13px;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.4)}
.rq-acts{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}
.rq-acts a,.rq-acts button{font-size:13px;font-weight:600;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--panel);text-decoration:none;color:var(--ink)}
.rq-acts a.wa{background:#25d366;border-color:#25d366;color:#fff}
`;document.head.appendChild(st);
let cur=null;
const waUrl=(r,c)=>{const num=String(r.tel||'').replace(/\D/g,'');if(!num)return'';return'https://wa.me/'+(num.length<=9?'241'+num.replace(/^0/,''):num)+'?text='+encodeURIComponent(`Bonjour ${r.client}, ici SHINE LOCATION AUTO. Votre réservation ${r.ref} de la ${c.nom} ${c.annee} du ${fdate(r.start)} au ${fdate(r.end)} (${fmt(r.total)}) est bien reçue. À quelle heure souhaitez-vous la livraison ?`);};
const bookingOf=r=>S.bookings.find(b=>(r.bookingId&&b.id===r.bookingId)||(r.ref&&b.ref===r.ref));
function clash(r){const e=addDays(r.start,r.days);return S.bookings.filter(b=>b.carId===r.carId&&b.status!=='annulee'&&b.ref!==r.ref&&b.start<e&&addDays(b.start,b.days)>r.start);}
function show(r){const c=car(r.carId),steps=fsteps({status:'attente'}),wa=waUrl(r,c),cl=clash(r);
  $('fBody').innerHTML=`<div class="kc"><dl class="recap"><dt>Demande</dt><dd>N° ${esc(r.ref||r.id)}${r.created?' · reçue le '+fdt(r.created):''}</dd><dt>Client</dt><dd>${esc(r.client||'')}</dd><dt>Téléphone</dt><dd>${esc(r.tel||'non renseigné')}</dd>${r.email?`<dt>E-mail</dt><dd>${esc(r.email)}</dd>`:''}<dt>Voiture</dt><dd>${esc(c.nom)} ${c.annee}</dd><dt>Période</dt><dd>${fdate(r.start)} → ${fdate(r.end||addDays(r.start,r.days))}, ${r.days} jour${r.days>1?'s':''}</dd><dt>Livraison</dt><dd>${esc(r.adresse||'non précisée')}</dd><dt>Total</dt><dd>${fmt(r.total)}</dd></dl>${r.lat&&window.SMap?'<div class="rq-map" id="rqMap"></div>':''}${cl.length?`<div class="rq-warn"><b>Attention :</b> cette voiture est déjà réservée sur ces dates par ${cl.map(b=>esc(b.client)).join(', ')}.</div>`:''}</div>
  <div class="rq-acts">${wa?`<a class="wa" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>`:''}${r.tel?`<a href="tel:${esc(r.tel)}">Appeler</a>`:''}${r.email?`<a href="mailto:${esc(r.email)}">Écrire un e-mail</a>`:''}</div>`
  +(r.status==='refusee'?`<div class="empty"><b>Demande refusée</b>Tu peux la reprendre si le client revient vers toi.<br><button type="button" class="btn" style="margin-top:12px" data-rq="reopen">Reprendre cette demande</button></div>`
   :steps.map((x,i)=>`<div class="fs ${i?'wait':'cur'}"><i>${i+1}</i><h4>${x.t}</h4>${i?'<p>En attente de l\'étape précédente.</p>':`<div class="box"><p>Appelle le client pour vérifier, puis confirme. La réservation sera créée et tu passeras à l'encaissement.</p><button type="button" class="go" data-rq="acc">Valider : ${x.t.toLowerCase()}</button><button type="button" class="undo" data-rq="ref">Refuser cette demande</button></div>`}</div>`).join(''));
  if(r.lat&&window.SMap){try{const m=SMap($('rqMap'),{lat:+r.lat,lng:+r.lng,zoom:15});m.setMarkers([{lat:+r.lat,lng:+r.lng,html:SMap.PIN('#e3061b')}]);setTimeout(()=>{const el=$('rqMap');if(el&&m.available&&!m.available())el.remove();},3000);}catch(e){$('rqMap').remove();}}
}
async function accept(id,after){const r=S.requests.find(x=>x.id===id);if(!r)return;let b=bookingOf(r);
  if(!b){const bid=uid();await write('bookings',bid,{client:r.client,tel:r.tel,...(r.email?{email:r.email}:{}),carId:r.carId,start:r.start,days:r.days,adresse:r.adresse,...(r.lat?{lat:r.lat,lng:r.lng}:{}),status:'confirmee',paid:false,total:r.total,created:today,ref:r.ref,val:{conf:{at:nowIso()}}});
    await write('requests',r.id,{...r,status:'acceptee',lu:true,bookingId:bid});toast('Demande acceptée, réservation créée');
    for(let i=0;i<30&&!S.bookings.some(x=>x.id===bid);i++)await new Promise(z=>setTimeout(z,100));b=S.bookings.find(x=>x.id===bid);}
  if(b&&after!==false){cur=null;openFiche(b.id);}}
async function openReq(id){const r=S.requests.find(x=>x.id===id);if(!r)return;
  if(!r.lu)write('requests',r.id,{...r,lu:true});
  if(r.status==='acceptee'){const b=bookingOf(r);if(b)return openFiche(b.id);return toast('La réservation liée à cette demande a été supprimée');}
  cur=id;fId=null;show(r);open('mFiche');}
$('reqList').addEventListener('click',e=>{if(e.target.closest('button,a'))return;const c=e.target.closest('[data-ropen]');if(c)openReq(c.dataset.ropen);});
$('reqList').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-ropen]'))openReq(e.target.dataset.ropen);});
$('fBody').addEventListener('click',async e=>{const t=e.target.closest('[data-rq]');if(!t||!cur)return;e.preventDefault();if(t._busy)return;t._busy=true;const r=S.requests.find(x=>x.id===cur);if(!r)return;const a=t.dataset.rq;
  if(a==='acc')return accept(r.id);
  if(a==='ref'){await write('requests',r.id,{...r,status:'refusee',lu:true});toast('Demande refusée');show({...r,status:'refusee'});}
  if(a==='reopen'){await write('requests',r.id,{...r,status:'nouvelle'});show({...r,status:'nouvelle'});}});
window.RQ={open:openReq,accept};
})();
