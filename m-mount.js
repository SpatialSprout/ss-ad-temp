/* Grade 1 Math: each lesson's Learn spread plays its staged 3D theory (clay films); the Practice spread plays P.MP rounds when a lesson has them. ASCII only. */
(function(){
"use strict";
const P=window.PM;if(!P||!P.unit||!P.lessons)return;
const M0=P._m0||{};Object.keys(M0).forEach(k=>{if(M0[k]===undefined)delete P[k];else P[k]=M0[k];});
const MU=P.MU||{};
/* the clay backdrops are the whole picture: no habitat props (city, trees) in this book */
if(P.HAB){const blank=()=>({g:new P.THREE.Group(),tick(){}});P.HAB.make=blank;P.HAB.mini=blank;}
Object.keys(MU).forEach(id=>{const L=P.lessons.find(x=>x.id===id);if(!L)return;
  let D=null;const cap=P.lesson;P.lesson=d=>{D=d;};
  try{P.unit({id,title:L.title,strand:L.strand,codes:L.codes,guide:L.guide,steps:MU[id].map(s=>({say:s.say,speech:s.speech,cues:[],set:{},pause:-1100})),rounds:(P.MP&&P.MP[id])||[]});}catch(e){console.error(e);}
  P.lesson=cap;if(!D)return;
  const mb=L.build,mi=L.init;const np=!!(P.MP&&P.MP[id]);
  L.build=function(S,grp,mode,game){return (mode==='learn'||np)?D.build(S,grp,mode,game):mb.call(L,S,grp,mode,game);};
  L.init=k=>{if(k==='learn'||np){return D.init(k);}return mi?mi(k):{};};
  /* a lesson with new practice rounds also takes the new practice page parts */
  if(np)['rounds','tries','howTo','readout','explore'].forEach(k=>{if(D[k]!==undefined)L[k]=D[k];});
});
})();
