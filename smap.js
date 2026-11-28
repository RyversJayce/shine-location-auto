/* Carte glissante légère (tuiles OpenStreetMap). API : SMap(el,{lat,lng,zoom,pin,onMove,onState}) */
(function(){
const TS=256,PG={lat:-0.7193,lng:8.7815};
const css=`.smap{position:relative;overflow:hidden;background:#e8eaed;border-radius:16px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;min-height:220px}
.smap.drag{cursor:grabbing}
.smap .tl{position:absolute;left:0;top:0;will-change:transform}
.smap .tl img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none;opacity:0;transition:opacity .25s}
.smap .tl img.ok{opacity:1}
.smap svg.ov{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.smap .mk{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}
.smap .mk>*{position:absolute;transform:translate(-50%,-100%)}
.smap .mk .dot{transform:translate(-50%,-50%)}
.smap .pinc{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);pointer-events:none;transition:transform .15s;filter:drop-shadow(0 6px 6px rgba(0,0,0,.35))}
.smap.drag .pinc{transform:translate(-50%,-118%)}
.smap .pinsh{position:absolute;left:50%;top:50%;width:12px;height:5px;margin:-2px 0 0 -6px;border-radius:50%;background:rgba(0,0,0,.35);pointer-events:none}
.smap .zc{position:absolute;right:10px;top:10px;display:grid;gap:6px;z-index:3}
.smap .zc button{width:38px;height:38px;border-radius:11px;border:0;background:#fff;color:#141414;font:700 20px/1 Inter,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer}
.smap .att{position:absolute;right:6px;bottom:4px;font:500 10px Inter,sans-serif;color:#333;background:rgba(255,255,255,.8);padding:2px 6px;border-radius:6px;z-index:3}
.smap .off{position:absolute;left:10px;top:10px;right:58px;display:none;padding:7px 11px;border-radius:10px;background:rgba(255,255,255,.94);color:#4a4d57;font:500 12px/1.35 Inter,sans-serif;z-index:4;box-shadow:0 2px 8px rgba(0,0,0,.14)}
.smap.nomap .off{display:block}
.smap.nomap{background:#dfe9f1 linear-gradient(#cfdbe5 1px,transparent 1px) 0 0/100% 48px}
.smap.nomap .att{display:none}
.smap .sc{position:absolute;left:10px;bottom:8px;font:600 10px Inter,sans-serif;color:#333;z-index:3;border:2px solid #333;border-top:0;padding:0 4px 1px;background:rgba(255,255,255,.7);text-align:center;white-space:nowrap}
.spin{display:inline-block;width:30px;height:38px}
.cardot{width:34px;height:34px;border-radius:50%;background:#e3061b;border:3px solid #fff;box-shadow:0 0 0 0 rgba(227,6,27,.5),0 4px 10px rgba(0,0,0,.35);display:grid;place-items:center;animation:cardot 1.6s infinite}
.cardot svg{width:18px;height:18px;stroke:#fff;fill:none;stroke-width:2}
@keyframes cardot{0%{box-shadow:0 0 0 0 rgba(227,6,27,.5),0 4px 10px rgba(0,0,0,.35)}100%{box-shadow:0 0 0 16px rgba(227,6,27,0),0 4px 10px rgba(0,0,0,.35)}}`;
const COAST=[[[-0.9771,8.8687],[-1.0008,8.8939],[-1.0092,8.9083],[-1.0041,8.9227],[-0.9974,8.9083],[-0.9839,8.9155],[-0.9721,8.9227],[-0.9653,8.9299],[-0.9636,8.9371],[-0.9586,8.9227],[-0.9788,8.8939],[-0.9738,8.8759],[-0.9569,8.8723],[-0.9332,8.8651],[-0.9163,8.8579],[-0.9231,8.8471],[-0.9231,8.8399],[-0.8876,8.8327],[-0.8741,8.8255],[-0.8488,8.8111],[-0.7897,8.7859],[-0.7525,8.7643],[-0.7002,8.7499],[-0.6597,8.7175],[-0.5871,8.6959],[-0.5651,8.7103],[-0.5736,8.7175],[-0.5921,8.7067],[-0.6006,8.7175],[-0.6073,8.7499],[-0.6158,8.7463],[-0.6225,8.7463],[-0.6276,8.7463],[-0.6343,8.7499],[-0.6327,8.7715],[-0.658,8.7859],[-0.6918,8.7967],[-0.734,8.8003],[-0.7475,8.8075],[-0.7593,8.8147],[-0.7644,8.8291],[-0.7711,8.8363],[-0.7863,8.8399],[-0.7998,8.8435],[-0.8049,8.8615],[-0.788,8.8507],[-0.7711,8.8543],[-0.7542,8.8579],[-0.734,8.8615],[-0.7188,8.8651],[-0.7188,8.8795],[-0.7222,8.8975],[-0.7238,8.9155],[-0.7171,8.9155],[-0.712,8.9047],[-0.7036,8.8939],[-0.6934,8.8867],[-0.6816,8.8867],[-0.6749,8.8939],[-0.6766,8.9047],[-0.6867,8.9299],[-0.7019,8.9407],[-0.7188,8.9479],[-0.734,8.9479],[-0.7542,8.9587],[-0.788,8.9947],[-0.8049,9.0055],[-0.8252,9.0055],[-0.8606,8.9983],[-0.8741,9.0055],[-0.8741,9.0127],[-0.8556,9.0163],[-0.7948,9.0199],[-0.7762,9.0235],[-0.7509,9.0487],[-0.734,9.0523],[-0.7205,9.0523],[-0.7137,9.0523],[-0.7103,9.0523],[-0.7019,9.0595],[-0.6985,9.0667],[-0.6934,9.0811],[-0.6901,9.0883],[-0.6799,9.0883],[-0.6681,9.0883],[-0.6597,9.0883],[-0.6546,9.0991],[-0.6816,9.1135],[-0.658,9.1135],[-0.6428,9.0991],[-0.6259,9.0919],[-0.5989,9.0991]],[[-0.6276,8.9983],[-0.636,9.0343],[-0.6698,9.0415],[-0.712,9.0379],[-0.7441,9.0379],[-0.7559,9.0199],[-0.7627,9.0055],[-0.761,8.9947],[-0.7509,8.9767],[-0.7374,8.9695],[-0.7255,8.9695],[-0.712,8.9695],[-0.6951,8.9695],[-0.6867,8.9659],[-0.6732,8.9515],[-0.6614,8.9479],[-0.6512,8.9479],[-0.6428,8.9515],[-0.6276,8.9623],[-0.6175,8.9731],[-0.604,8.9947],[-0.5921,9.0055],[-0.6023,9.0091],[-0.6107,9.0091],[-0.6175,9.0055],[-0.6208,8.9983],[-0.6276,8.9983]]];
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const PIN=c=>`<svg class="spin" viewBox="0 0 30 38"><path d="M15 37C15 37 2 22.5 2 14A13 13 0 0128 14C28 22.5 15 37 15 37z" fill="${c||'#e3061b'}" stroke="#fff" stroke-width="2"/><circle cx="15" cy="14" r="5" fill="#fff"/></svg>`;
const CAR='<span class="cardot dot"><svg viewBox="0 0 24 24"><path d="M5 16l1.5-5.5A2 2 0 018.4 9h7.2a2 2 0 011.9 1.5L19 16M5 16h14v3H5z"/></svg></span>';
const px=(lat,lng,z)=>{const s=TS*Math.pow(2,z),sl=Math.sin(lat*Math.PI/180);return[(lng+180)/360*s,(0.5-Math.log((1+sl)/(1-sl))/(4*Math.PI))*s];};
const ll=(x,y,z)=>{const s=TS*Math.pow(2,z),n=Math.PI-2*Math.PI*y/s;return{lat:180/Math.PI*Math.atan(0.5*(Math.exp(n)-Math.exp(-n))),lng:x/s*360-180};};
function dist(a,b){const R=6371000,t=Math.PI/180,dLa=(b[0]-a[0])*t,dLo=(b[1]-a[1])*t,h=Math.sin(dLa/2)**2+Math.cos(a[0]*t)*Math.cos(b[0]*t)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
function SMap(el,o){o=o||{};el.classList.add('smap');el.innerHTML='<div class="tl"></div><svg class="ov"></svg><div class="mk"></div>'+(o.pin?'<span class="pinsh"></span><span class="pinc">'+PIN()+'</span>':'')+'<div class="zc"><button type="button" data-z="1" aria-label="Zoomer">+</button><button type="button" data-z="-1" aria-label="Dézoomer">−</button></div><div class="att">© OpenStreetMap</div><div class="sc"></div><div class="off">Le fond de carte ne se charge pas sur cette page. Les points et le trajet restent exacts.</div>';
  const tl=el.querySelector('.tl'),ov=el.querySelector('.ov'),mk=el.querySelector('.mk'),sc=el.querySelector('.sc');
  let z=o.zoom||14,c=px(o.lat??PG.lat,o.lng??PG.lng,z),markers=[],line=null,okN=0,errN=0,tiles=new Map(),raf=0;
  const size=()=>[el.clientWidth||320,el.clientHeight||260];
  function draw(){raf=0;const [w,h]=size(),x0=c[0]-w/2,y0=c[1]-h/2,n=Math.pow(2,z),keep=new Set();
    const R=(window.devicePixelRatio||1)>=1.5&&z<19?1:0,tz=z+R,D=TS>>R,nt=Math.pow(2,tz);
    for(let tx=Math.floor(x0/D);tx<=Math.floor((x0+w)/D);tx++)for(let ty=Math.floor(y0/D);ty<=Math.floor((y0+h)/D);ty++){if(ty<0||ty>=nt)continue;const k=tz+'/'+((tx%nt)+nt)%nt+'/'+ty+'@'+tx;keep.add(k);
      if(!tiles.has(k)){const im=new Image();im.draggable=false;im.onload=()=>{okN++;im.classList.add('ok');el.classList.remove('nomap');};im.onerror=()=>{errN++;if(!okN&&errN>=3&&!el.classList.contains('nomap')){el.classList.add('nomap');ask();}};im.src='https://tile.openstreetmap.org/'+tz+'/'+((tx%nt)+nt)%nt+'/'+ty+'.png';im.style.left=tx*D+'px';im.style.top=ty*D+'px';im.style.width=im.style.height=D+'px';tl.appendChild(im);tiles.set(k,im);}}
    for(const [k,im] of tiles)if(!keep.has(k)){im.remove();tiles.delete(k);}
    tl.style.transform=`translate(${-x0}px,${-y0}px)`;
    mk.innerHTML=markers.map(m=>{const p=px(m.lat,m.lng,z);return`<div style="position:absolute;left:${p[0]-x0}px;top:${p[1]-y0}px">${m.html}</div>`;}).join('');
    {const mpp=156543.03392*Math.cos(center().lat*Math.PI/180)/Math.pow(2,z);let m=[20,50,100,200,500,1000,2000,5000,10000,20000,50000].find(v=>v/mpp>=56)||100000;sc.style.width=Math.round(m/mpp)+'px';sc.textContent=m>=1000?m/1000+' km':m+' m';}
    const poly=(pts,a)=>`<polyline points="${pts.map(q=>{const p=px(q[0],q[1],z);return(p[0]-x0).toFixed(1)+','+(p[1]-y0).toFixed(1);}).join(' ')}" fill="none" ${a}/>`;
    const bg=el.classList.contains('nomap')?COAST.map(s=>poly(s,'stroke="#8fa6b8" stroke-width="2" stroke-linejoin="round"')).join('')+(()=>{const p=px(PG.lat,PG.lng,z);return`<text x="${p[0]-x0}" y="${p[1]-y0}" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#6b7f90" text-anchor="middle">Port-Gentil</text>`;})():'';
    ov.innerHTML=bg+(line&&line.pts.length>1?`<polyline points="${line.pts.map(q=>{const p=px(q[0],q[1],z);return(p[0]-x0).toFixed(1)+','+(p[1]-y0).toFixed(1);}).join(' ')}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${line.pts.map(q=>{const p=px(q[0],q[1],z);return(p[0]-x0).toFixed(1)+','+(p[1]-y0).toFixed(1);}).join(' ')}" fill="none" stroke="${line.color||'#e3061b'}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" ${line.dash?'stroke-dasharray="2 9"':''}/>`:'');}
  const ask=()=>{if(!raf)raf=requestAnimationFrame(draw);};
  const center=()=>ll(c[0],c[1],z);
  function setZoom(nz,ax,ay){nz=Math.max(3,Math.min(19,nz));if(nz===z)return;const [w,h]=size();ax=ax??w/2;ay=ay??h/2;const f=Math.pow(2,nz-z),wx=c[0]-w/2+ax,wy=c[1]-h/2+ay;c=[wx*f-ax+w/2,wy*f-ay+h/2];z=nz;for(const im of tiles.values())im.remove();tiles.clear();ask();o.onMove&&o.onMove(center(),true);}
  const pts=new Map();let last=null,pd=0,moved=0;
  el.addEventListener('pointerdown',e=>{if(e.target.closest('.zc'))return;el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);last=[e.clientX,e.clientY];moved=0;el.classList.add('drag');if(pts.size===2){const a=[...pts.values()];pd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);}});
  el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const a=[...pts.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(pd&&d/pd>1.35){setZoom(z+1);pd=d;}else if(pd&&d/pd<.72){setZoom(z-1);pd=d;}return;}
    c=[c[0]-(e.clientX-last[0]),c[1]-(e.clientY-last[1])];moved+=Math.abs(e.clientX-last[0])+Math.abs(e.clientY-last[1]);last=[e.clientX,e.clientY];ask();o.onMove&&o.onMove(center(),false);});
  const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(!pts.size){el.classList.remove('drag');o.onMove&&o.onMove(center(),true);if(moved<6&&o.onTap){const r=el.getBoundingClientRect(),[w,h]=size();o.onTap(ll(c[0]-w/2+e.clientX-r.left,c[1]-h/2+e.clientY-r.top,z));}}};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{e.preventDefault();const r=el.getBoundingClientRect();setZoom(z+(e.deltaY<0?1:-1),e.clientX-r.left,e.clientY-r.top);},{passive:false});
  el.querySelector('.zc').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b)setZoom(z+ +b.dataset.z);});
  if(window.ResizeObserver)new ResizeObserver(ask).observe(el);
  ask();
  return{center,zoom:()=>z,setView(lat,lng,nz){if(nz&&nz!==z){z=nz;for(const im of tiles.values())im.remove();tiles.clear();}c=px(lat,lng,z);ask();},
    setMarkers(a){markers=a||[];ask();},setLine(pts,opt){line=pts?{pts,...(opt||{})}:null;ask();},
    fit(points,pad){if(!points||!points.length)return;const [w,h]=size();pad=pad??50;let nz=17;for(;nz>3;nz--){const P=points.map(q=>px(q[0],q[1],nz)),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);if(Math.max(...xs)-Math.min(...xs)<=w-2*pad&&Math.max(...ys)-Math.min(...ys)<=h-2*pad)break;}
      const la=points.map(q=>q[0]),lo=points.map(q=>q[1]);this.setView((Math.max(...la)+Math.min(...la))/2,(Math.max(...lo)+Math.min(...lo))/2,nz);},
    available:()=>!el.classList.contains('nomap'),redraw:ask};}
SMap.PIN=PIN;SMap.CAR=CAR;SMap.dist=dist;SMap.PG=PG;
SMap.len=pts=>{let d=0;for(let i=1;i<pts.length;i++)d+=dist(pts[i-1],pts[i]);return d;};
SMap.locate=()=>new Promise((res,rej)=>{if(!navigator.geolocation)return rej(new Error('nogeo'));navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),e=>rej(e),{enableHighAccuracy:true,timeout:12000,maximumAge:5000});});
window.SMap=SMap;
})();
