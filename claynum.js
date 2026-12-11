/* Clay numerals: every number label in the 3D models (tiles, answer cards, clock numbers) uses the clay digits
   made in Gemini instead of a font in a box. Longer text and cue labels keep the normal look. */
(function(){
"use strict";
const P=window.PM;if(!P||!P.label||P.failed)return;
const orig=P.label;const IM={};
const F={'0':'n_d0','1':'n_d1','2':'n_d2','3':'n_d3','4':'n_d4','5':'n_d5','6':'n_d6','7':'n_d7','8':'n_d8','9':'n_d9','?':'n_dq'};
const img=k=>IM[k]||(IM[k]=(()=>{const i=new Image();i.src='art/'+F[k]+'.webp';return i;})());
const ok=t=>/^[0-9?]{1,3}$/.test(String(t));
P.label=function(text,opt){
  const s=orig(text,opt);
  if(opt&&opt.bg==='#ffe066')return s;
  const os=s.userData.set,c=s.material.map.image,tex=s.material.map,size=(opt&&opt.size)||.3,boxed=!!(opt&&opt.bg);
  const H=134,dh=boxed?112:88,gap=-10;
  const draw=t=>{t=String(t);if(!ok(t)){os(t);return;}
    s.userData.text=t;const ims=[...t].map(ch=>img(ch));
    if(ims.some(i=>!i.complete||!i.naturalWidth)){{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);tex.needsUpdate=true;}ims.forEach(i=>{if(!i.complete)i.addEventListener('load',()=>{if(s.userData.text===t)draw(t);},{once:true});});return;}
    const ws=ims.map(i=>i.naturalWidth*dh/i.naturalHeight);const tot=Math.ceil(ws.reduce((a,b)=>a+b,0)+gap*(ims.length-1)+16);
    c.width=Math.max(tot,8);c.height=H;const g=c.getContext('2d');g.clearRect(0,0,c.width,H);g.imageSmoothingQuality='high';
    let x=8;ims.forEach((i,k)=>{g.drawImage(i,x,(H-dh)/2,ws[k],dh);x+=ws[k]+gap;});
    tex.needsUpdate=true;s.scale.set(size*c.width/H,size,1);};
  s.userData.set=draw;
  if(ok(text)){s.userData.set(text);}
  return s;};
})();
