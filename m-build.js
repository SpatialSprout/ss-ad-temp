/* Grade 1 Math: hands-on 3D rounds made of clay pictures.
   mbuild: tap things from the pile to build a set (add, or take away down to n)
   morder: tap the things in the right order (smallest first, first-next-last, lightest first ...)
   msort : drag every thing to the left or right box
   Load after m-games.js. ASCII only. */
(function(){
"use strict";
const P=window.PM;if(!P||!P.R||!P.K2||!P.PKX)return;const R=P.R;
const {THREE,A,tween}=P;const C=P.K2.CUSTOM;const {make,txt3,jump,boom,mat,tag,at,wobble}=P.PKX;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const isPlay=h=>h.isPlay?h.isPlay():false;
const win=(h,set,ms)=>{if(isPlay(h))A.later(()=>h.win(set.ok),ms||800);};
const g=(custom,o)=>Object.assign({custom},o);

/* BUILD: pile on the right; tap to send to the tray (add) or tap on the tray to send back (take) */
C.mbuild=function(g2,st,h,set){
  const ACT=set.act||null,keepTray=!ACT||/basket|box|tray|nest/i.test(set.qtxt||''),neat=!!(ACT&&!keepTray);
  const TK=/tenstick/.test(set.item||'');const BIG=!!set.big;const n=set.n==null?3:set.n,s=BIG?(set.s||.5)*1.7:TK?1.05:neat?Math.min((set.s||.7)*1.5,.7):(set.s||.7)*1.5,mode=set.mode||'add',start=mode==='take'?(set.start||n+2):(set.start||0);
  const cap=mode==='take'?start:n;const cols=Math.min(cap,5);
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff4e6');
  const T=(set.tray&&keepTray)?make(set.tray,set.ts||1.2):null;if(T){at(T,-1.2,0,-3.3);g2.add(T);}
  if(ACT){const ao=make(ACT,neat?1.5:1.25);if(ao){at(ao,neat?(mode==='add'?-1.35:-.8):1.75,0,neat?-2.7:-3.0);g2.add(ao);}}
  const tiny=mode==='add'&&(neat||!!T)&&!TK&&!BIG,TS=.45;
  const slot=k=>BIG?V(-1.9+(k%5)*.95,0,-2.35+Math.floor(k/5)*.8):TK?(mode==='add'?V(.2+(k%3)*1.1,0,-3.0+Math.floor(k/3)*.5):V(-1.0+(k%3)*1.2,0,-2.5+Math.floor(k/3)*.55)):(tiny&&neat)?V(-.4+(k%5)*.27,0,-2.3+Math.floor(k/5)*.27):(tiny&&T)?V(-1.75+(k%5)*.27,.5,-3.05+Math.floor(k/5)*.25):neat?V(-2.15+(k%cols)*.7,0,-1.9+Math.floor(k/cols)*.62):V(-1.9+(k%cols)*.62+(T?.1:0),T?.45:0,-2.55+Math.floor(k/cols)*.6);
  const used=[];let busy=false;
  const note=tag(set.tag||(mode==='take'?('Leave '+n):('Make '+n)),{size:.34,bg:'#ffffff',border:'#ff6b6b'});note.position.set(-1.2,1.9,-3.1);/* captions are discarded in this book */
  const mkc=()=>{const o=make(set.item,s);return o;};const num=(o,k)=>{if(set.nums&&P.numOn)P.numOn(o,k,set.item);return o;};
  if(mode==='add'){
    const extra=set.extra==null?3:set.extra,tot=n+extra;let got=0;
    const pile=[...Array(tot)].map((_,k)=>{const o=mkc();if(BIG){at(o,-.85+(k%6)*.56,0,-3.35+Math.floor(k/6)*.5);o.scale.multiplyScalar(.72);}else if(TK)at(o,-.9+(k%3)*1.2,0,-1.5+Math.floor(k/3)*.55);else if(neat){at(o,-1.6+(k%6)*.65,0,-1.85+Math.floor(k/6)*.5);o.scale.multiplyScalar(.8);}else at(o,.7+(k%3)*.6,0,-3.2+Math.floor(k/3)*.65);g2.add(o);return o;});
    for(let i=0;i<(set.start||0);i++){const o=mkc();const p=slot(got);at(o,p.x,p.y,p.z);if(tiny)o.scale.setScalar(TS);g2.add(o);used.push(o);got++;num(o,got);}
    pile.forEach(o=>A.drag(o,{tap:()=>{if(busy||o.userData.used||got>=n+9)return;o.userData.used=1;busy=true;A.pop&&A.pop();const to=slot(got);got++;used.push(o);num(o,got);const p0=o.position.clone(),b0=o.scale.x;
      tween(.55,k=>{o.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k+Math.sin(k*Math.PI)*.8,p0.z+(to.z-p0.z)*k);if(tiny)o.scale.setScalar(b0+(TS-b0)*k);}).then(()=>{boom(o);busy=false;
        if(got===n){const c=tag(String(n)+'!',{size:.5,bg:'#ffffff',border:'#2f9e44'});c.position.set(-1.2,1.3,-2.3);g2.add(c);win(h,set,900);}
        else if(got>n){h.miss&&h.miss('Too many! We want '+n+'.');}});}}));
  }else{
    let left=start;const objs=[];
    for(let k=0;k<start;k++){const o=mkc();const p=slot(k);at(o,p.x,p.y,p.z);g2.add(o);objs.push(o);num(o,k+1);}
    objs.forEach(o=>A.drag(o,{tap:()=>{if(busy||o.userData.gone)return;if(left<=n){h.miss&&h.miss('Stop! We keep '+n+'.');return;}o.userData.gone=1;busy=true;left--;A.pop&&A.pop();const p0=o.position.clone();
      tween(.6,k=>{o.position.set(p0.x+(1.9-p0.x)*k,p0.y+Math.sin(k*Math.PI)*1.0,p0.z+(-2.9-p0.z)*k);o.scale.setScalar(1-.5*k);}).then(()=>{g2.remove(o);busy=false;
        if(left===n){const c=tag(String(n)+' left!',{size:.45,bg:'#ffffff',border:'#2f9e44'});c.position.set(-1.2,1.3,-2.3);g2.add(c);win(h,set,900);}});}}));
  }
  return {};};
C.mbuild.bare=1;

/* ORDER: things in a row; tap them in the right order. set.items=[[pic,size],...] as shown; set.order=[index,...] */
C.morder=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#eef7ff');
  const items=set.items,n=items.length,order=set.seq;let step=0,busy=false;
  const hw=(set.pick&&n===2)?1.05:(set.pick&&n===3)?1.5:1.95;const big=set.pick?(n===2?3.3:n===3?2.5:1.5):1.5;const xs=i=>-hw+i*(2*hw/Math.max(1,n-1));
  const slotX=i=>-1.95+i*(3.9/Math.max(1,n-1));
  const objs=items.map((it,i)=>{const o=make(it[0],it[1]*big);if(set.pick&&n<=3){const bb=new THREE.Box3().setFromObject(o),w=bb.max.x-bb.min.x,mw=n===2?1.95:1.3;if(w>mw)o.scale.multiplyScalar(mw/w);}at(o,n===1?0:xs(i),0,-1.9);g2.add(o);return o;});
  /* little clay discs mark where each one goes */
  if(!set.pick)for(let i=0;i<n;i++){dish(g2,slotX(i),.0,-3.3,.38,i);}
  const placed=[];
  objs.forEach((o,i)=>A.drag(o,{tap:()=>{if(busy||o.userData.done)return;
    if(order[step]!==i){h.miss&&h.miss(set.hint||'Not that one yet. Try again.');jump(o,.15);return;}
    if(set.pick){busy=true;jump(o,.5);boom(o);win(h,set,900);return;}
    o.userData.done=1;busy=true;A.pop&&A.pop();const to=V(slotX(step),0,-3.3);const p0=o.position.clone();step++;
    tween(.6,k=>{o.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k+Math.sin(k*Math.PI)*.9,p0.z+(to.z-p0.z)*k);}).then(()=>{boom(o);busy=false;if(step>=order.length)win(h,set,700);});}}));
  return {};};
C.morder.bare=1;

/* clay look for drop spots: a rimmed dish and a rimmed tray (no flat pastel slabs) */
const TCOL=[['#f4a261','#ffd8a8'],['#74c69d','#b2f2bb'],['#74b9ff','#d0ebff'],['#b197fc','#e5dbff'],['#ff8787','#ffe3e3']];
const dish=(g2,x,y,z,r,ci)=>{const c=TCOL[(ci||0)%5],G=new THREE.Group();
  const b=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.04,.05,32),new THREE.MeshLambertMaterial({color:c[0]}));b.position.y=.03;G.add(b);
  const t=new THREE.Mesh(new THREE.TorusGeometry(r,.035,10,32),new THREE.MeshLambertMaterial({color:c[1]}));t.rotation.x=Math.PI/2;t.position.y=.07;G.add(t);
  G.position.set(x,y,z);g2.add(G);return G;};
const tray=(g2,x,z,tw,td,ci,rh)=>{const c=TCOL[(ci||0)%5],rim=.06;rh=rh||.12;
  const fl=new THREE.Mesh(new THREE.BoxGeometry(tw,.05,td),new THREE.MeshLambertMaterial({color:c[0],transparent:true,opacity:.88}));fl.position.set(x,.03,z);g2.add(fl);
  const rm=new THREE.MeshLambertMaterial({color:c[1]});
  [[0,td/2-rim/2,tw,rim],[0,-td/2+rim/2,tw,rim],[-tw/2+rim/2,0,rim,td],[tw/2-rim/2,0,rim,td]].forEach(r=>{const m=new THREE.Mesh(new THREE.BoxGeometry(r[2],rh,r[3]),rm);m.position.set(x+r[0],rh/2,z+r[1]);g2.add(m);});return fl;};
/* the animal a question names must be on the scene */
const showAct=(g2,set,x,z,k)=>{const a=set.act;if(!a)return;const pic=Array.isArray(a)?a[0]:a;const sc=(Array.isArray(a)?a[1]:1)*(k||1);const o=make(pic,sc*1.6);if(o){at(o,x,0,z);g2.add(o);}};
/* SORT: drag each thing to the left or the right box. set.items=[[pic,box 0|1],...]; set.boxes=[label,label] */
/* Gemini clay art for the sorting game: a stitched play mat and scalloped clay trays, lying flat on the page */
const TXL=new THREE.TextureLoader(),TXC={};
const ctex=n=>TXC[n]||(TXC[n]=TXL.load('art/'+n+'.webp',t=>{t.anisotropy=4;}));
const flat=(g2,n,x,z,w,d,y,ro)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:ctex(n),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.renderOrder=ro||1;g2.add(m);return m;};
const SORTST=[['mat_stars',['tray_orange','tray_green','tray_blue','tray_purple']],['mat_clouds',['tray_blue','tray_pink','tray_yellow','tray_green']],['mat_stars',['tray_basket','tray_crate','tray_basket','tray_crate']],['mat_lilac',['tray_pink','tray_yellow','tray_blue','tray_orange']],['mat_dots',['tray_green','tray_purple','tray_orange','tray_pink']],['mat_clouds',['tray_orange','tray_purple','tray_pink','tray_green']]];
/* a box named after a colour gets a tray of that colour (red: the pink tray tinted red) */
const TRAYOF={green:'tray_green',blue:'tray_blue',purple:'tray_purple',pink:'tray_pink',yellow:'tray_yellow',orange:'tray_orange',red:'tray_pink'};
const styleOf=s=>{let h=7;(String(s)).split('').forEach(c=>{h=(h*31+c.charCodeAt(0))>>>0;});return SORTST[h%SORTST.length];};
C.msort=function(g2,st,h,set){
  const SS=styleOf((set.boxes||[]).join('|'));flat(g2,SS[0],0,-2.0,4.5,3.4,.004,1);
  const items=set.items,n=items.length,nb=set.boxes.length;let done=0;
  const bx=nb===2?[-1.18,1.18]:[...Array(nb)].map((_,i)=>-2.1+(i+.5)*(4.2/nb)),bw=nb===2?2.1:4.2/nb-.12;
  const cols=['#ffd8a8','#b2f2bb','#d0ebff','#e5dbff'];
  for(let b=0;b<nb;b++){const tw=nb===2?2.15:bw+.08,td=Math.min(1.75,tw/1.26);const lab=String(set.boxes[b]).toLowerCase().trim();const tray=TRAYOF[lab]||SS[1][b%4];const tm=flat(g2,tray,bx[b],-2.72,tw,td,.012,2);if(lab==='red'&&tm&&tm.material)tm.material.color.set('#ff7070');
    const t=tag(set.boxes[b],{size:nb>2?.2:.26,bg:"#ffffff",border:"#1b2236"});t.position.set(bx[b],.17,-2.72+td/2-.06);g2.add(t);}
  showAct(g2,set,0,-3.3,.9);
  const cnt=Array(nb).fill(0);
  /* big things to sort: up to four in one row, more than four in two rows */
  const KS=n<=4?1.95:1.75,cols2=n<=4?n:Math.ceil(n/2);
  const rowX=i=>{if(n<=4)return n===1?0:-1.7+i*(3.4/(n-1));const r=i<cols2?0:1,j=r?i-cols2:i,m=r?n-cols2:cols2;return m===1?0:-1.55+j*(3.1/(m-1))+(m<cols2?(cols2-m)*.0:0);};
  const rowZ=i=>n<=4?-.95:(i<cols2?-1.25:-.52);
  const nearest=wx=>{let b=0,bd=9;for(let j=0;j<nb;j++){const d=Math.abs(bx[j]-wx);if(d<bd){bd=d;b=j;}}return b;};
  items.forEach((it,i)=>{const o=make(it[0],(it[2]||.7)*KS);const hx=rowX(i),hz=rowZ(i);at(o,hx,0,hz);g2.add(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done)return;const wx=o.position.x;const b=nearest(wx);
      if(wx<-2.4||wx>2.4||o.position.z>-2.0){tween(.3,k=>{o.position.set(o.position.x+(hx-o.position.x)*k,0,o.position.z+(hz-o.position.z)*k);});return;}
      if(b!==it[1]){h.miss&&h.miss(set.hint||'Look again. Which box?');tween(.4,k=>{o.position.set(o.position.x+(hx-o.position.x)*k,0,o.position.z+(hz-o.position.z)*k);});return;}
      o.userData.done=1;const c=cnt[b]++;const cw=nb===2?.7:Math.min(.7,bw/3.2);const to=V(bx[b]-cw+(c%3)*cw,.06,-2.85+Math.floor(c/3)*.45);const p0=o.position.clone();A.pop&&A.pop();
      tween(.4,k=>{o.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k,p0.z+(to.z-p0.z)*k);o.scale.setScalar(1-(1-.75*1.45/KS)*k);}).then(()=>{boom(o);done++;if(done>=n)win(h,set,700);});}});});
  return {};};
C.msort.bare=1;


/* shared helpers for the drag games */
const sizeTo=(o,w)=>{const bb=new THREE.Box3().setFromObject(o);const cw=bb.max.x-bb.min.x;if(cw>0)o.scale.multiplyScalar(w/cw);return o;};
const back=(o,hx,hz)=>tween(.4,k=>{o.position.set(o.position.x+(hx-o.position.x)*k,0,o.position.z+(hz-o.position.z)*k);});
const swap=(g2,old,txtv,o2,x,y,z)=>{if(old)g2.remove(old);/* captions are discarded in this book */return new THREE.Object3D();};

/* POUR: drag coins (or cups) up into the bank (or jug). The meter climbs. set.items=[[pic,value,size],...] set.goal set.bank set.unit */
C.mpour=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff4e6');
  const goal=set.goal,items=set.items,n=items.length,unit=set.unit||'',pre=set.pre||'';
  const bx=set.bx==null?-.2:set.bx;let total=0,busy=false;
  const B=make(set.bank,set.bs||1.7);at(B,bx,0,-3.15);g2.add(B);showAct(g2,set,-1.75,-3.0,.9);
  const goalT=swap(g2,null,'Fill to '+pre+goal+unit,{size:.3,bg:'#ffffff',border:'#ff6b6b'},-1.45,1.15,-3.0);
  let totT=swap(g2,null,pre+'0'+unit,{size:.4,bg:'#fff3bf',border:'#e8890c'},bx+1.35,1.45,-2.9);
  /* meter: little lights, one per step of the goal (up to 10) */
  const steps=Math.min(goal,10),lights=[];
  for(let i=0;i<steps;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.22,.1,.22),new THREE.MeshLambertMaterial({color:'#e9ecef'}));m.position.set(bx+1.95,.08+i*.15,-3.3);g2.add(m);lights.push(m);}
  const light=()=>{const k=Math.round(total/goal*steps);lights.forEach((m,i)=>m.material.color.set(i<k?'#ffd43b':'#e9ecef'));};
  items.forEach((it,i)=>{const o=make(it[0],(it[2]||.6)*2.1);const hx=n===1?0:-2.0+i*(4.0/Math.max(1,n-1)),hz=-1.15;at(o,hx,0,hz);g2.add(o);
    if(set.vl){const t=tag(pre+it[1]+unit,{size:.22,bg:'#ffffff',border:'#868e96'});t.position.set(hx,1.1,hz+.35);g2.add(t);}
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done||busy)return;const wx=o.position.x,wz=o.position.z;
      if(wz>-2.3||Math.abs(wx-bx)>1.3){back(o,hx,hz);return;}
      if(total+it[1]>goal){h.miss&&h.miss(set.hint||('Too much! We want '+pre+goal+unit+'.'));back(o,hx,hz);return;}
      o.userData.done=1;busy=true;A.pop&&A.pop();const p0=o.position.clone(),to=V(bx,.5,-3.15);
      tween(.5,k=>{o.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k+Math.sin(k*Math.PI)*.7,p0.z+(to.z-p0.z)*k);o.scale.setScalar(Math.max(.05,1-.7*k));}).then(()=>{
        g2.remove(o);total+=it[1];busy=false;wobble&&wobble(B);totT=swap(g2,totT,pre+total+unit,{size:.4,bg:'#fff3bf',border:'#e8890c'},bx+1.35,1.45,-2.9);light();
        if(total===goal){boom(B);win(h,set,900);}});}});});
  return {};};
C.mpour.bare=1;

/* FILL: stones in a row with gaps; drag number blocks onto the empty stones. set.seq=[numbers] set.known=[indexes shown] set.extra=[distractors] */
C.mfill=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#e7f5ff');
  const seq=set.seq,n=seq.length,known=set.known||[0,1];let left=0;
  const sx=i=>-1.0+i*(2.95/Math.max(1,n-1)),SZ=-2.55;
  const stones=[],blank=[],marks=[];
  showAct(g2,set,-1.95,-2.95,.95);
  const mark=(i,txt,bg,bd)=>{const sp=tag(txt,{size:.38,bg,border:bd});sp.position.set(sx(i),.85,SZ);g2.add(sp);return sp;};
  seq.forEach((v,i)=>{const o=make(set.stone,(set.ss||.5)*1.4);at(o,sx(i),0,SZ);g2.add(o);stones.push(o);
    if(known.includes(i)){mark(i,String(v),'#ffffff','#1b2236');}
    else{blank.push(i);left++;marks[i]=mark(i,'?','#fff3bf','#e8890c');}});
  const need=blank.map(i=>seq[i]),chips=shuffle(need.concat(set.extra||[]));
  const place=(o,best,hx,hz,v)=>{if(o.userData.done||stones[best].userData.fil)return;
    o.userData.done=1;stones[best].userData.fil=1;A.pop&&A.pop();const p0=o.position.clone(),to=V(sx(best),.1,SZ+.35);
    tween(.4,k=>{o.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k,p0.z+(to.z-p0.z)*k);}).then(()=>{boom(o);if(marks[best]){g2.remove(marks[best]);}left--;if(left<=0)win(h,set,800);});};
  chips.forEach((v,j)=>{const o=new THREE.Group();{const sp=tag(String(v),{size:set.cs||.5,bg:'#fff3bf',border:'#e8890c'});sp.position.y=.42;o.add(sp);}const hx=-1.9+j*(3.8/Math.max(1,chips.length-1)),hz=-1.2;o.userData.chip=1;at(o,hx,0,hz);g2.add(o);
    const next=()=>blank.find(i=>!stones[i].userData.fil);
    A.drag(o,{tap:()=>{if(o.userData.done)return;const nx=next();if(nx==null)return;
        if(seq[nx]===v)place(o,nx,hx,hz,v);else{jump(o,.15);h.miss&&h.miss(set.hint||'Not that one. Look at the jumps.');}},
      drop:p=>{if(o.userData.done)return;const wx=o.position.x,wz=o.position.z;
      if(wz>-1.95){back(o,hx,hz);return;}
      let best=-1,bd=9;blank.forEach(i=>{if(stones[i].userData.fil)return;const d=Math.abs(sx(i)-wx);if(d<bd){bd=d;best=i;}});
      if(best<0||bd>.7){back(o,hx,hz);return;}
      if(seq[best]!==v){h.miss&&h.miss(set.hint||'Not that one. Look at the jumps.');back(o,hx,hz);return;}
      place(o,best,hx,hz,v);}});});
  return {};};
C.mfill.bare=1;

/* MEASURE: lay units end to end along the thing. set.obj set.unit set.n set.us (unit width) */
C.mmeasure=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff9db');
  const n=set.n,uw=set.uw||.52,W=n*uw;let placed=0,busy=false;
  const O=make(set.obj,1.2);sizeTo(O,W);at(O,0,0,-3.25);g2.add(O);
  const x0=-W/2+uw/2;
  const cnt=swap(g2,null,'0 '+(set.name||'units'),{size:.34,bg:'#ffffff',border:'#1b2236'},0,1.75,-3.1);let cT=cnt;
  const extra=set.extra==null?2:set.extra,tot=n+extra,units=[];
  for(let i=0;i<tot;i++){const u=make(set.unit,1.2);sizeTo(u,uw*.96);const hx=-2.0+i*(4.0/Math.max(1,tot-1)),hz=-1.2;at(u,hx,0,hz);g2.add(u);units.push(u);
    A.drag(u,{tap:()=>jump(u,.15),drop:p=>{if(u.userData.done||busy)return;if(u.position.z>-2.2){back(u,hx,hz);return;}
      if(placed>=n){h.miss&&h.miss(set.hint||'It is covered already! Count the '+(set.name||'units')+'.');back(u,hx,hz);return;}
      u.userData.done=1;busy=true;A.pop&&A.pop();const p0=u.position.clone(),to=V(x0+placed*uw,.02,-2.55);placed++;
      tween(.35,k=>{u.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k,p0.z+(to.z-p0.z)*k);}).then(()=>{busy=false;cT=swap(g2,cT,placed+' '+(set.name||'units'),{size:.34,bg:'#ffffff',border:'#1b2236'},0,1.75,-3.1);
        if(placed===n){boom(O);win(h,set,900);}});}});}
  return {};};
C.mmeasure.bare=1;

/* MATCH: drag each thing onto its label. set.pairs=[[pic,label,size],...] */
C.mmatch=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#f8f0fc');
  const pr=set.pairs,n=pr.length;let done=0;
  const tx=i=>-1.9+i*(3.8/Math.max(1,n-1));
  const order=shuffle(pr.map((_,i)=>i));
  pr.forEach((p,i)=>{dish(g2,tx(i),.0,-3.3,Math.min(.52,3.8/Math.max(1,pr.length-1)/2-.05),i+4);
    if(set.sil){const sh=make(p[0],(p[2]||.6)*1.4);at(sh,tx(i),0,-3.3);sh.traverse(x=>{if(x.material){x.material=x.material.clone();x.material.color.set('#2b2b3b');x.material.transparent=true;x.material.opacity=.5;}});g2.add(sh);}
    if(p[1]){const t=tag(p[1],{size:.3,bg:'#ffffff',border:'#1b2236'});t.position.set(tx(i),1.0,-3.3);g2.add(t);}});
  order.forEach((idx,j)=>{const p=pr[idx];const o=make(p[0],(p[2]||.6)*1.4);const hx=-1.9+j*(3.8/Math.max(1,n-1)),hz=-1.15;at(o,hx,0,hz);g2.add(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:q=>{if(o.userData.done)return;const wx=o.position.x,wz=o.position.z;if(wz>-2.3){back(o,hx,hz);return;}
      let best=0,bd=9;pr.forEach((_,i)=>{const d=Math.abs(tx(i)-wx);if(d<bd){bd=d;best=i;}});
      if(bd>.7){back(o,hx,hz);return;}
      if(best!==idx){h.miss&&h.miss(set.hint||'Look again. Which one matches?');back(o,hx,hz);return;}
      o.userData.done=1;A.pop&&A.pop();const p0=o.position.clone(),to=V(tx(idx),.06,-3.3);
      tween(.4,k=>{o.position.set(p0.x+(to.x-p0.x)*k,p0.y+(to.y-p0.y)*k,p0.z+(to.z-p0.z)*k);}).then(()=>{boom(o);done++;if(done>=n)win(h,set,700);});}});});
  return {};};
C.mmatch.bare=1;


/* SEESAW: balance. set.plank set.fulc set.left=[[pic,w,size]] set.items=[[pic,w,size]] set.mode 'balance'|'right' (right side must go down) */
C.mseesaw=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#e8f7e4');
  const py=.6,zc=-2.9,L=1.3;
  const F=make(set.fulc,1.3);at(F,0,0,zc+.05);g2.add(F);
  const Pk=make(set.plank,1.2);sizeTo(Pk,3.5);const pg=new THREE.Group();pg.position.set(0,py,zc);Pk.position.set(0,0,0);pg.add(Pk);g2.add(pg);
  const items=set.items,n=items.length,mode=set.mode||'balance';
  const side={'-1':[],'1':[]};let wL=0,wR=0,ang=0,busy=false;
  const place=(o,sd,k)=>{const x=sd*(L-.5*(k%3)),hh=Math.floor(k/3)*.42;return {x,hh};};
  const posAll=()=>{[-1,1].forEach(sd=>side[sd].forEach((o,k)=>{const p=place(o,sd,k);o.position.set(p.x*Math.cos(ang),py+.2+p.x*Math.sin(ang)+p.hh,zc+.15);}));};
  const target=()=>Math.max(-.3,Math.min(.3,(wL-wR)*.1));
  const go=(cb)=>{const a0=ang,a1=target();busy=true;tween(.7,k=>{ang=a0+(a1-a0)*k;pg.rotation.z=ang;posAll();}).then(()=>{busy=false;cb&&cb();});};
  (set.left||[]).forEach((it,k)=>{const o=make(it[0],(it[2]||.6)*1.5);g2.add(o);side['-1'].push(o);wL+=it[1];});
  ang=target();pg.rotation.z=ang;posAll();
  const hint=swap(g2,null,mode==='balance'?'Make it level':'Make the right go down',{size:.3,bg:'#ffffff',border:'#ff6b6b'},0,1.9,-3.2);
  items.forEach((it,i)=>{const o=make(it[0],(it[2]||.5)*1.6);const hx=n===1?0:-2.0+i*(4.0/Math.max(1,n-1)),hz=-1.15;at(o,hx,0,hz);g2.add(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done||busy)return;const wx=o.position.x,wz=o.position.z;
      if(wz>-2.2||Math.abs(wx)>2.4||wx<.25){back(o,hx,hz);return;}
      o.userData.done=1;A.pop&&A.pop();const k=side['1'].length;side['1'].push(o);wR+=it[1];
      go(()=>{boom(o);const ok=mode==='balance'?wL===wR:wR>wL;if(ok)win(h,set,700);else if(side['1'].length>=n){h.miss&&h.miss(set.hint||'Not yet. Try again.');}
        else if(mode==='balance'&&wR>wL){h.miss&&h.miss(set.hint||'Too heavy! The right side is down.');}});}});});
  return {};};
C.mseesaw.bare=1;

/* DIAL: drag the marker along a line to the right value. set.min set.max set.step set.target set.marker set.lab (every n steps) */
C.mdial=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff4e6');
  const a=set.min,b=set.max,step=set.step||1,cnt=Math.round((b-a)/step)+1,x0=-1.9,x1=1.9,z=-2.7;
  const xs=i=>x0+i*(x1-x0)/(cnt-1);
  const bar=new THREE.Mesh(new THREE.BoxGeometry(x1-x0+.5,.08,.22),new THREE.MeshLambertMaterial({color:set.barc||'#74c0fc'}));bar.position.set(0,.04,z);g2.add(bar);
  const every=set.lab||1;for(let i=0;i<cnt;i++){if(i%every===0){const t=tag(String(a+i*step)+(set.unit||''),{size:.26,bg:'#ffffff',border:'#868e96'});t.position.set(xs(i),.6,z);g2.add(t);}}
  swap(g2,null,set.tagt||('Go to '+set.target+(set.unit||'')),{size:.34,bg:'#fff3bf',border:'#e8890c'},0,1.8,-3.2);
  const o=make(set.marker,(set.ms||.7)*1.5);const hx=xs(Math.round(((set.start==null?a:set.start)-a)/step)),hz=-1.4;at(o,hx,0,hz);g2.add(o);let busy=false;
  A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(busy)return;const wx=o.position.x;let best=0,bd=9;for(let i=0;i<cnt;i++){const d=Math.abs(xs(i)-wx);if(d<bd){bd=d;best=i;}}
    const val=a+best*step;const p0=o.position.clone();busy=true;tween(.3,k=>{o.position.set(p0.x+(xs(best)-p0.x)*k,0,p0.z+(z+.35-p0.z)*k);}).then(()=>{busy=false;
      if(val===set.target){boom(o);win(h,set,700);}else h.miss&&h.miss(set.hint||('That is '+val+'. Try again.'));});}});
  return {};};
C.mdial.bare=1;

/* CLOCK: set the hand. set.face set.hand (long clay hand pic) set.hour set.half (true: half past) set.drag 'h'|'m' */
C.mclock=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff9db');
  const cx=0,cy=1.35,cz=-2.6,R=1.12;
  const Fc=make(set.face,2.0);sizeTo(Fc,2.0);Fc.position.set(cx,.12,cz);g2.add(Fc);
  const mid=1.2,cr=.98;
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;const t=tag(String(i),{size:.28,bg:null,color:'#5f3dc4'});t.position.set(cx+Math.sin(a)*cr*.7,mid+Math.cos(a)*cr*.7,cz+.12);t.renderOrder=20;if(t.material)t.material.depthTest=false;g2.add(t);}
  /* hands are real flat clay pieces (not camera-facing stickers) so they turn round the hub */
  const TLd=new THREE.TextureLoader(),AS={'pa-m18hh':104/306,'pa-m18mh':93/361,'pa-m18knobo':281/285,'pa-m18knobb':281/285};
  const flat=(pic,H,y0)=>{const W=H*AS[pic],geo=new THREE.PlaneGeometry(W,H);geo.translate(0,y0==null?H/2:y0,0);const tx=TLd.load('art/'+pic+'.webp');tx.anisotropy=8;
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.renderOrder=9;return m;};
  const mkHand=(pic,len)=>{const gp=new THREE.Group(),yw=new THREE.Group(),rz=new THREE.Group();gp.position.set(cx,mid,cz+.12);gp.add(yw);yw.add(rz);
    const m=flat(pic,len);rz.add(m);const wp=new THREE.Vector3();
    m.onBeforeRender=(r,sc,cam)=>{gp.getWorldPosition(wp);yw.rotation.y=Math.atan2(cam.position.x-wp.x,cam.position.z-wp.z)*.0;};
    gp.rotG=rz;return gp;};
  const hh=mkHand('pa-m18hh',cr*.5),mm=mkHand('pa-m18mh',cr*.82);g2.add(hh);g2.add(mm);
  const half=!!set.half,hour=set.hour;const ang=(k)=>-k*Math.PI/6;
  hh.rotG.rotation.z=ang(half?hour+.5:hour);mm.rotG.rotation.z=half?ang(6):0;
  const startH=set.startH==null?12:set.startH;
  if(set.drag==='h'){hh.rotG.rotation.z=ang(startH);} else {mm.rotG.rotation.z=0;}
  swap(g2,null,set.tagt||(half?('Half past '+hour):(hour+" o'clock")),{size:.34,bg:'#fff3bf',border:'#e8890c'},0,2.45,-3.0);
  const grab=(set.drag==='h'?hh:mm).rotG;const glen=set.drag==='h'?cr*.5:cr*.82;
  /* a round clay knob at the tip of the hand: grab it (or the hand) and turn it round the clock */
  const kn=flat(set.drag==='h'?'pa-m18knobo':'pa-m18knobb',.3,0);kn.position.set(0,glen*.84,.03);kn.renderOrder=10;grab.add(kn);
  let busy=false,lastK=-1;
  const centreW=()=>g2.localToWorld(new THREE.Vector3(cx,mid,cz+.12));
  const plane=new THREE.Plane();
  const kOf=pt=>{const c=centreW();let a=Math.atan2(pt.x-c.x,pt.y-c.y);if(a<0)a+=Math.PI*2;return Math.round(a/(Math.PI/6))%12;};
  A.drag(grab,{get plane(){return plane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),centreW());},
    start:()=>{lastK=-1;},
    move:(pt)=>{if(busy)return;const k=kOf(pt);grab.rotation.z=-k*Math.PI/6;lastK=k;},
    tap:()=>jump(grab,.1),
    drop:()=>{if(busy||lastK<0)return;busy=true;const k=lastK;
      const okk=set.drag==='h'?((k%12)===(hour%12)):(k===6);
      setTimeout(()=>{busy=false;if(okk){boom(grab);win(h,set,700);}else h.miss&&h.miss(set.hint||'Look at the hands again.');},250);}});
  return {};};
C.mclock.bare=1;

/* SHARE: drag items onto plates until every plate has the same. set.plate set.item set.k (items) set.plates */
C.mshare=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff0f6');
  const np=set.plates,k=set.k;const px=i=>np===1?0:-1.5+i*(3.0/(np-1));const cnt=Array(np).fill(0);let placed=0,busy=false;
  const cT=[];for(let i=0;i<np;i++){const P1=make(set.plate,1.2);sizeTo(P1,1.15);at(P1,px(i),0,-3.0);g2.add(P1);cT.push(swap(g2,null,'0',{size:.3,bg:'#ffffff',border:'#868e96'},px(i),.6,-2.3));}
  const objs=[];
  for(let i=0;i<k;i++){const o=make(set.item,(set.s||.4)*1.5);const hx=-2.0+i*(4.0/Math.max(1,k-1)),hz=-1.15;at(o,hx,0,hz);g2.add(o);objs.push(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done||busy)return;const wx=o.position.x,wz=o.position.z;if(wz>-2.1){back(o,hx,hz);return;}
      let b=0,bd=9;for(let j=0;j<np;j++){const d=Math.abs(px(j)-wx);if(d<bd){bd=d;b=j;}}if(bd>.9){back(o,hx,hz);return;}
      o.userData.done=1;o.userData.pl=b;A.pop&&A.pop();const c=cnt[b]++;placed++;const p0=o.position.clone(),to=V(px(b)-.3+(c%3)*.3,.18+Math.floor(c/3)*.2,-3.0+Math.floor(c/3)*.12);
      tween(.4,q=>{o.position.set(p0.x+(to.x-p0.x)*q,p0.y+(to.y-p0.y)*q,p0.z+(to.z-p0.z)*q);}).then(()=>{cT[b]=swap(g2,cT[b],String(cnt[b]),{size:.3,bg:'#ffffff',border:'#868e96'},px(b),.6,-2.3);
        if(placed===k){const eq=cnt.every(v=>v===cnt[0]);if(eq){boom(o);win(h,set,800);}else{h.miss&&h.miss(set.hint||'Not fair! Each plate needs the same.');objs.forEach((q2,i2)=>{q2.userData.done=0;});cnt.fill(0);placed=0;objs.forEach((q2,i2)=>{const hx2=-2.0+i2*(4.0/Math.max(1,k-1));back(q2,hx2,-1.15);});cT.forEach((t,j)=>{cT[j]=swap(g2,cT[j],'0',{size:.3,bg:'#ffffff',border:'#868e96'},px(j),.6,-2.3);});}}});}});}
  return {};};
C.mshare.bare=1;

/* ZONE: put the pet in the right place. set.land set.pet set.zones=[[name,x,z,w,d,y]] set.target */
C.mzone=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#e9fac8');
  const Ld=make(set.land,(set.ls||1.2)*1.5);at(Ld,0,0,-2.65);g2.add(Ld);
  const zs=set.zones;const cols=['#ffe3e3','#d0ebff','#d3f9d8','#fff3bf','#e5dbff'];
  zs.forEach((z,i)=>{tray(g2,z[1],z[2],z[3],z[4],i,.06);
    const t=tag(z[0],{size:.2,bg:'#ffffff',border:'#868e96'});t.position.set(z[1],.35+(z[5]||0),z[2]);g2.add(t);});
  swap(g2,null,set.tagt||('Put it '+set.target),{size:.32,bg:'#fff3bf',border:'#e8890c'},0,2.2,-3.2);
  const o=make(set.pet,(set.ps||.55)*1.5);const hx=1.8,hz=-1.15;at(o,hx,0,hz);g2.add(o);let busy=false;
  A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(busy)return;const wx=o.position.x,wz=o.position.z;let hit=null;
    zs.forEach(z=>{if(Math.abs(wx-z[1])<=z[3]/2+.1&&Math.abs(wz-z[2])<=z[4]/2+.1)hit=z;});
    if(!hit){back(o,hx,hz);return;}busy=true;const p0=o.position.clone();
    tween(.35,q=>{o.position.set(p0.x+(hit[1]-p0.x)*q,(hit[5]||0)*q,p0.z+(hit[2]-p0.z)*q);}).then(()=>{busy=false;
      if(hit[0]===set.target){boom(o);win(h,set,700);}else{h.miss&&h.miss(set.hint||('That is '+hit[0]+'. Try again.'));back(o,hx,hz);}});}});
  return {};};
C.mzone.bare=1;

/* PATTERN: complete the row. set.pics=[picA,picB,..] set.seq=[index..] set.known=[slot..] set.extra=[index..] */
C.mpat=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#f3f0ff');
  const seq=set.seq,n=seq.length,known=set.known||[];let left=0;const sx=i=>-1.95+i*(3.9/Math.max(1,n-1));
  const slots=[];
  seq.forEach((v,i)=>{const d=dish(g2,sx(i),.0,-3.0,.32,0);
    if(known.includes(i)){const o=make(set.pics[v],(set.s||.5)*1.4);at(o,sx(i),0,-3.0);g2.add(o);}else{left++;slots.push(i);const q=swap(g2,null,'?',{size:.26,bg:'#fff3bf',border:'#e8890c'},sx(i),.65,-3.0);d.userData.q=q;d.userData.i=i;}});
  const need=slots.map(i=>seq[i]),chips=shuffle(need.concat(set.extra||[]));const filled={};
  chips.forEach((v,j)=>{const o=make(set.pics[v],(set.s||.5)*1.4);const hx=-1.8+j*(3.6/Math.max(1,chips.length-1)),hz=-1.15;at(o,hx,0,hz);g2.add(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done)return;const wx=o.position.x,wz=o.position.z;if(wz>-2.2){back(o,hx,hz);return;}
      let best=-1,bd=9;slots.forEach(i=>{if(filled[i])return;const d=Math.abs(sx(i)-wx);if(d<bd){bd=d;best=i;}});
      if(best<0||bd>.5){back(o,hx,hz);return;}
      if(seq[best]!==v){h.miss&&h.miss(set.hint||'That does not fit the pattern. Look again.');back(o,hx,hz);return;}
      o.userData.done=1;filled[best]=1;A.pop&&A.pop();const p0=o.position.clone(),to=V(sx(best),0,-3.0);
      tween(.4,q=>{o.position.set(p0.x+(to.x-p0.x)*q,p0.y+(to.y-p0.y)*q,p0.z+(to.z-p0.z)*q);}).then(()=>{boom(o);left--;if(left<=0)win(h,set,800);});}});});
  return {};};
C.mpat.bare=1;

/* TALLY: count the things, then lay tally sticks. set.item set.n set.stick */
C.mtally=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#fff9db');
  const n=set.n,perRow=5;
  for(let i=0;i<n;i++){const o=make(set.item,(set.s||.4)*1.5);at(o,-1.95+(i%perRow)*.5,0,-3.2+Math.floor(i/perRow)*.6);g2.add(o);}
  tray(g2,1.15,-2.6,2.0,1.7,0,.1);
  swap(g2,null,'Tally marks',{size:.26,bg:'#ffffff',border:'#868e96'},1.15,1.5,-3.2);
  let placed=0,busy=false;const tot=n;
  const spot=k=>{const gi=Math.floor(k/5),r=k%5;const gx=.4+(gi%2)*.95,gz=-3.1+Math.floor(gi/2)*.75;return r<4?V(gx+r*.26,.05,gz):V(gx+.3,.08,gz);};
  for(let i=0;i<tot;i++){const o=make(set.stick,1.1);const hx=-1.9+i*(3.8/Math.max(1,tot-1)),hz=-1.15;at(o,hx,0,hz);g2.add(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done||busy)return;const wx=o.position.x,wz=o.position.z;if(wz>-2.0||wx<-.2){back(o,hx,hz);return;}
      if(placed>=n){h.miss&&h.miss(set.hint||'That is enough sticks. Count the things.');back(o,hx,hz);return;}
      o.userData.done=1;busy=true;A.pop&&A.pop();const k=placed++;const to=spot(k),p0=o.position.clone();const vert=(k%5)<4;
      tween(.35,q=>{o.position.set(p0.x+(to.x-p0.x)*q,p0.y+(to.y-p0.y)*q,p0.z+(to.z-p0.z)*q);}).then(()=>{busy=false;if(placed===n){boom(o);win(h,set,800);}});}});}
  return {};};
C.mtally.bare=1;

/* GRAPH: build a graph. rows are categories; drag each thing onto its row. set.cats=[label..] set.items=[[pic,cat,size]] */
C.mgraph=function(g2,st,h,set){
  mat(g2,4.4,2.3,-2.3,set.matc||'#e7f5ff');
  const cats=set.cats,nc=cats.length,items=set.items,n=items.length;let done=0;const cnt=Array(nc).fill(0);
  const rz=i=>-3.3+i*.62;
  cats.forEach((c,i)=>{tray(g2,.25,rz(i),3.6,.5,i,.06);
    const t=tag(c,{size:.24,bg:'#ffffff',border:'#868e96'});t.position.set(-1.95,.3,rz(i));g2.add(t);});
  items.forEach((it,i)=>{const o=make(it[0],(it[2]||.4)*1.5);const hx=-2.0+i*(4.0/Math.max(1,n-1)),hz=-1.0;at(o,hx,0,hz);g2.add(o);
    A.drag(o,{tap:()=>jump(o,.15),drop:p=>{if(o.userData.done)return;const wx=o.position.x,wz=o.position.z;if(wz>-1.75){back(o,hx,hz);return;}
      let b=0,bd=9;cats.forEach((c,j)=>{const d=Math.abs(rz(j)-wz);if(d<bd){bd=d;b=j;}});
      if(b!==it[1]){h.miss&&h.miss(set.hint||'Look at it again. Which row?');back(o,hx,hz);return;}
      o.userData.done=1;A.pop&&A.pop();const c=cnt[b]++;const p0=o.position.clone(),to=V(-1.3+c*.5,.02,rz(b));
      tween(.4,q=>{o.position.set(p0.x+(to.x-p0.x)*q,p0.y+(to.y-p0.y)*q,p0.z+(to.z-p0.z)*q);o.scale.multiplyScalar(1);}).then(()=>{boom(o);done++;if(done>=n)win(h,set,800);});}});});
  return {};};
C.mgraph.bare=1;

const rd=(q,kind,o)=>{o=o||{};return {q,bg:o.bg,ok:o.ok,hint:o.hint,set:g(kind,Object.assign({},o))};};
const ACTS={'Octopus':'pa-m6octopus','Walrus':'pa-m6walrus','Seahorse':'pa-m6seahorse','Clownfish':'pa-m6clownfish','Owl':'pa-m7owl','Moose':'pa-m7moose','Chipmunk':'pa-m7chipmunk','Badger':'pa-m7badger','Gorilla':'pa-m8gorilla','Tapir':'pa-m8tapir','Sloth':'pa-m8sloth','Capybara':'pa-m8capybara','Stegosaurus':'pa-m9stego','Raptor':'pa-m9raptor','Baby dino':'pa-m9babystego','Robin':'pa-m10robin','Swan':'pa-m10swan','Ant':'pa-m11ant','Beetle':'pa-m11beetle','Snail':'pa-m11snail','Hamster':'pa-m5hamster','Puppy':'pa-m14puppy','Hen':'pa-m2hen','Donkey':'pa-m2donkey','Squirrel':'pa-m5squirrel'};
/* a question that names an animal shows that animal, not just a basket */
R.build=(q,item,n,o)=>{o=Object.assign({item,n},o||{});const m=/^([A-Z][a-z]+(?: dino)?) (?:has|needs|wants)\b/.exec(q);if(m&&ACTS[m[1]]&&!o.act)o.act=ACTS[m[1]];o.qtxt=q;return rd(q,'mbuild',o);};
R.order=(q,items,seq,o)=>rd(q,'morder',Object.assign({items,seq},o||{}));
R.sort=(q,items,boxes,o)=>rd(q,'msort',Object.assign({items,boxes},o||{}));
R.pour=(q,items,goal,o)=>rd(q,'mpour',Object.assign({items,goal},o||{}));
R.fill=(q,seq,o)=>rd(q,'mfill',Object.assign({seq},o||{}));
R.measure=(q,obj,unit,n,o)=>rd(q,'mmeasure',Object.assign({obj,unit,n},o||{}));
R.match=(q,pairs,o)=>rd(q,'mmatch',Object.assign({pairs},o||{}));
R.seesaw=(q,o)=>rd(q,'mseesaw',o||{});
R.dial=(q,o)=>rd(q,'mdial',o||{});
R.clock=(q,o)=>rd(q,'mclock',o||{});
R.share=(q,o)=>rd(q,'mshare',o||{});
R.zone=(q,o)=>rd(q,'mzone',o||{});
R.pat=(q,o)=>rd(q,'mpat',o||{});
R.tally=(q,o)=>rd(q,'mtally',o||{});
R.graph=(q,o)=>rd(q,'mgraph',o||{});
})();
