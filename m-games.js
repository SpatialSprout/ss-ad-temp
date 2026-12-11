/* Grade 1 Math: practice shorthands and math games.
   - the Kindergarten games' shorthands (frog, dots, path, spots, line, rocket, bowl, train, join, cake candles, plate groups)
   - three new 3D math games: build a cube tower (mtower), ribbons to compare or put in order (mbars), fill a ten frame (tframe)
   Load after subject-kit.js, pk-kit.js, kk-kit.js, pk.js and g1-games.js. ASCII only. */
(function(){
"use strict";
const P=window.PM;if(!P||!P.R||!P.K2||!P.PKX)return;const R=P.R;
const {THREE,G,mk,lam,A,tween}=P;const C=P.K2.CUSTOM;const {make,txt3,jump,wobble,boom,mat,tag,at}=P.PKX;
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const g=(custom,o)=>Object.assign({custom},o);
const isPlay=h=>h.isPlay?h.isPlay():false;
const win=(h,set,ms)=>{if(isPlay(h))A.later(()=>h.win(set.ok),ms||700);};
const miss=(h,msg)=>{if(isPlay(h))h.miss(msg);};
/* Kindergarten shorthands */
R.frog=(q,to,o)=>({q,set:g('frog',Object.assign({to,max:Math.max(5,Math.min(10,to+2))},o||{}))});
R.dots=(q,seq,item,o)=>({q,set:g('dots',Object.assign({seq,item},o||{}))});
R.path=(q,seq,extra,o)=>({q,set:g('path',Object.assign({seq,extra},o||{}))});
R.spots=(q,n,o)=>({q,set:g('spots',Object.assign({n},o||{}))});
R.line=(q,items,o)=>({q,set:g('line',Object.assign({items},o||{}))});
R.rocket=(q,items,o)=>({q,set:g('rocket',Object.assign({items:shuffle(items)},o||{}))});
R.bowl=(q,items,o)=>({q,set:g('bowl',Object.assign({items:shuffle(items)},o||{}))});
R.train=(q,items,o)=>({q,set:g('train',Object.assign({items:shuffle(items)},o||{}))});
R.join=(q,pairs,o)=>({q,set:g('join',Object.assign({pairs},o||{}))});
R.cake=(q,n,o)=>({q,set:g('putn',Object.assign({n,on:'cake',item:'candle',s:1.5,extra:2},o||{}))});
R.plates=(q,n,item,o)=>({q,set:g('groups',Object.assign({n,item,counts:shuffle([n,n+1,Math.max(1,n-2)])},o||{}))});
/* new math games */
R.tower=(q,n,o)=>({q,set:g('mtower',Object.assign({n},o||{}))});
R.bars=(q,lens,o)=>({q,set:g('mbars',Object.assign({lens},o||{}))});
R.tframe=(q,n,o)=>({q,set:g('tframe',Object.assign({n},o||{}))});

const COLS=['#ff6b6b','#4dabf7','#69db7c','#ffa94d','#b197fc','#f783ac','#ffd43b','#38d9a9'];
const cubeGeo=s=>G('m_cube'+s,()=>new THREE.BoxGeometry(s,s,s));
const cube=(s,col)=>{const c=mk(cubeGeo(s),lam(col),20);const dot=mk(G('m_dot'+s,()=>new THREE.CylinderGeometry(s*.16,s*.16,s*.06,16)),lam('#ffffff'),0);dot.rotation.x=Math.PI/2;dot.position.z=s/2+.01;dot.material.transparent=true;dot.material.opacity=.45;c.add(dot);return c;};
const fall=(o,y,d)=>{o.position.y=y+1.1;tween(d||.32,k=>{o.position.y=y+1.1*(1-k*k);if(k>=1)o.position.y=y;});};

/* ---------- TOWER: tap the cube pile to add a cube, tap the tower to take the top one off.
   set.n = cubes wanted; set.ref = a friend's tower to compare with; set.rule = 'same' | 'taller' | 'shorter' | 'exact' ---------- */
C.mtower=function(g2,st,h,set){mat(g2,4.4,2.3,-2.3,'#fff8e8');let done=false;const S=.3,rule=set.rule||'exact',ref=set.ref||0;
  const want=rule==='taller'?ref+1:rule==='shorter'?Math.max(1,ref-1):rule==='same'?ref:set.n;
  /* the friend's tower */
  if(ref){const rt=new THREE.Group();at(rt,-1.35,0,-2.45);g2.add(rt);for(let i=0;i<ref;i++){const c=cube(S,'#4dabf7');c.position.y=S/2+i*S;rt.add(c);}
    const T=tag(String(ref),{size:.3,bg:'#ffffff',border:'#4dabf7'});T.position.set(-1.35,ref*S+.35,-2.45);g2.add(T);
    if(set.who){const f=make(set.who,2.4);at(f,-1.95,0,-1.95);g2.add(f);}}
  else{const T=txt3(String(set.n),'#e8590c',{size:.9,depth:.3});at(T,-1.35,0,-2.45);g2.add(T);}
  /* the pile and the build spot */
  const base=mk(G('m_base',()=>new THREE.CylinderGeometry(.34,.36,.06,32)),lam('#ffe066'),0);at(base,.1,.03,-2.45);g2.add(base);
  const pile=new THREE.Group();at(pile,1.45,0,-2.25);g2.add(pile);
  for(let i=0;i<9;i++){const c=cube(.26,COLS[i%8]);c.position.set((i%3-1)*.3,.13+Math.floor(i/3)*.27,(i%2)*.06);c.rotation.y=(i*.7)%1-.5;pile.add(c);}
  const tw=new THREE.Group();at(tw,.1,.06,-2.45);g2.add(tw);const cnt=tag('0',{size:.3,bg:'#ffffff',border:'#e8590c'});cnt.position.set(.1,.55,-2.45);g2.add(cnt);
  let label=cnt;const relabel=()=>{g2.remove(label);const n=tw.children.length;label=tag(String(n),{size:.3,bg:'#ffffff',border:'#e8590c'});label.position.set(.1,.06+n*S+.4,-2.45);g2.add(label);};
  const check=()=>{const n=tw.children.length;if(n===want){done=true;boom(tw);tw.children.forEach((c,i)=>A.later(()=>jump(c,.25),i*70));win(h,set,900);}
    else if(n>want&&!done){wobble(tw);miss(h,rule==='taller'?'Just one more than '+ref+' is enough!':rule==='shorter'?'Shorter means fewer cubes than '+ref+'.':'Too many! Tap the tower to take one off.');}};
  A.drag(pile,{tap:()=>{if(done)return;A.pop&&A.pop();const n=tw.children.length;if(n>=10)return;const c=cube(S,COLS[n%8]);tw.add(c);c.position.y=S/2+n*S;fall(c,S/2+n*S);relabel();A.later(check,360);}});
  A.drag(tw,{tap:()=>{if(done||!tw.children.length)return;const c=tw.children[tw.children.length-1];tw.remove(c);relabel();}});
  const hint=tag(set.hintTag||'tap the cubes',{size:.22,bg:'#fff3bf',border:'#f59f00'});hint.position.set(1.45,1.15,-2.25);g2.add(hint);
  return {};};
C.mtower.bare=1;

/* ---------- BARS: clay ribbons (or snakes) of different lengths.
   set.mode = 'pick' (tap the one set.want: 'longest'|'shortest'|'same') or 'order' (tap shortest to longest; each slides into a lined-up stack) ---------- */
C.mbars=function(g2,st,h,set){mat(g2,4.4,2.3,-2.3,'#f3f0ff');let done=false;const lens=set.lens||[1.2,2,.8];const n=lens.length;const mode=set.mode||'pick';
  const zs=n===4?[-3.15,-2.65,-2.15,-1.65]:[-3.05,-2.4,-1.75];const order=lens.map((l,i)=>i).sort((a,b)=>lens[a]-lens[b]);
  const bars=lens.map((L,i)=>{const col=COLS[(i*2+1)%8];const b=mk(G('m_bar'+L.toFixed(2),()=>new THREE.BoxGeometry(L,.2,.3)),lam(col),20);const grp=new THREE.Group();grp.add(b);
    const off=set.messy===false?0:((i*37)%5-2)*.18;const x0=-1.6+L/2+off;at(grp,x0,.1,zs[i]);g2.add(grp);grp.userData={i,L,x0};
    const hit=mk(G('m_barhit'+L.toFixed(2),()=>new THREE.BoxGeometry(L+.1,.5,.45)),new THREE.MeshBasicMaterial({visible:false}),0);hit.userData.noLux=1;grp.add(hit);return grp;});
  /* the start line */
  const line=mk(G('m_line',()=>new THREE.BoxGeometry(.05,.03,2.2)),lam('#e03131'),0);at(line,-1.6,.03,-2.4);g2.add(line);
  const slideTo=(grp,x,z,d)=>{const x1=grp.position.x,z1=grp.position.z;tween(d||.6,k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;grp.position.x=x1+(x-x1)*e;grp.position.z=z1+(z-z1)*e;grp.position.y=.1+Math.sin(k*Math.PI)*.25;});};
  /* first, the ribbons line up at the start line so they are fair to compare */
  if(set.messy!==false)A.later(()=>bars.forEach((b,i)=>A.later(()=>slideTo(b,-1.6+b.userData.L/2,b.position.z,.7),i*180)),900);
  let step=0;
  bars.forEach(b=>A.drag(b,{tap:()=>{if(done)return;A.pop&&A.pop();const i=b.userData.i;
    if(mode==='order'){if(i===order[step]){const z=-3.2+step*(2.0/(n-1));slideTo(b,-1.6+b.userData.L/2+.0,z,.5);A.later(()=>boom(b),450);step++;if(step===n){done=true;win(h,set,900);}}
      else{wobble(b);miss(h,'Find the shortest one that is left.');}return;}
    const ok=set.want==='longest'?i===order[n-1]:set.want==='shortest'?i===order[0]:(set.answer!=null?i===set.answer:false);
    if(ok){done=true;boom(b);jump(b,.4);win(h,set,800);}else{wobble(b);miss(h,set.hint||'Look at the right ends. Which one goes farthest?');}}}));
  return {};};
C.mbars.bare=1;

/* ---------- TEN FRAME: tap a box to put a counter in it, tap a counter to take it out. Fill exactly set.n ---------- */
C.tframe=function(g2,st,h,set){mat(g2,4.4,2.3,-2.3,'#e7f5ff');let done=false;const n=set.n||5,cs=.46;
  const fr=new THREE.Group();at(fr,.25,0,-2.45);g2.add(fr);
  const board=mk(G('m_tfb',()=>new THREE.BoxGeometry(cs*5+.14,.08,cs*2+.14)),lam('#1c7ed6'),20);board.position.y=.04;fr.add(board);
  const N=txt3(String(n),'#e8590c',{size:.85,depth:.3});at(N,-1.75,0,-2.45);g2.add(N);
  let count=0;
  for(let i=0;i<10;i++){const cx=(i%5-2)*cs,cz=(i<5?-.5:.5)*cs;const cell=mk(G('m_tfc',()=>new THREE.BoxGeometry(cs-.06,.06,cs-.06)),lam('#ffffff'),0);cell.position.set(cx,.09,cz);fr.add(cell);
    let chip=null;
    A.drag(cell,{tap:()=>{if(done)return;A.pop&&A.pop();
      if(chip){fr.remove(chip);chip=null;count--;return;}
      chip=mk(G('m_chip',()=>new THREE.CylinderGeometry(.17,.17,.08,28)),lam(set.col||'#ff6b6b'),20);chip.position.set(cx,.16,cz);fr.add(chip);const c0=chip;fall(c0,.16,.28);count++;
      A.drag(c0,{tap:()=>{if(done)return;fr.remove(c0);if(chip===c0)chip=null;count--;}});
      if(count===n){done=true;A.later(()=>{boom(fr);jump(N,.4);},300);win(h,set,1000);}
      else if(count>n){wobble(fr);miss(h,'Too many! We need '+n+'. Tap a counter to take it away.');}}});}
  return {};};
C.tframe.bare=1;
})();
/* nicer spoken names for the new math pictures */
(function(){const P=window.PM;if(!P||!P.G1LAB)return;const lab=P.G1LAB;
const NM={shortpencil:'short pencil',longpencil:'long pencil',blocks3:'block tower',cat2:'cat',apple2:'apple',rock2:'rock',feather2:'feather',bowl2:'bowl',window2:'window',chair2:'chair',heart2:'heart',puppy2:'puppy',teddy2:'teddy bear',toycar:'toy car',redbead:'red bead',bluebead:'blue bead'};
P.G1LAB=k=>{const n=String(k).replace(/^pa-/,'');return NM[n]||lab(k);};})();
